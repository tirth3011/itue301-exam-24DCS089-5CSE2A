const mongoose = require('mongoose');
const Customer = require('../models/Customer');
const Hub = require('../models/Hub');
const Parcel = require('../models/Parcel');
const parcelEvents = require('../events/parcelEvents');

const STATUS_FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

function generateTrackingId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SP${Date.now()}${randomDigits}`;
}

function findParcelByIdOrTracking(idParam) {
  if (typeof idParam === 'string' && idParam.startsWith('SP')) {
    return Parcel.findOne({ trackingId: idParam });
  }
  return Parcel.findById(idParam);
}

async function bookParcel(req, res, next) {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    if (!originHubId || !mongoose.Types.ObjectId.isValid(originHubId)) {
      return res.status(400).json({
        success: false,
        message: 'Origin hub does not exist or is not operational.',
      });
    }

    const hub = await Hub.findById(originHubId);
    if (!hub || !hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: 'Origin hub does not exist or is not operational.',
      });
    }

    const effectiveServiceType = serviceType || 'standard';
    const baseCharge = 50 + 20 * weightKg;
    const charge = Math.round(
      effectiveServiceType === 'express' ? baseCharge * 1.5 : baseCharge
    );

    const parcel = await Parcel.create({
      trackingId: generateTrackingId(),
      customerId: req.user.id,
      originHubId: hub._id,
      destinationCity: destinationCity.trim(),
      weightKg,
      serviceType: effectiveServiceType,
      charge,
      status: 'booked',
    });

    const customer = await Customer.findById(req.user.id).select('email').lean();

    // Emit event asynchronously without blocking the HTTP 201 response
    parcelEvents.emit('parcel-booked', {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      customerEmail: customer?.email || 'unknown',
    });

    return res.status(201).json({
      success: true,
      parcel,
    });
  } catch (err) {
    return next(err);
  }
}

async function getMyParcels(req, res, next) {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('originHubId', 'name city');

    return res.status(200).json({
      success: true,
      parcels,
    });
  } catch (err) {
    return next(err);
  }
}

async function cancelParcel(req, res, next) {
  try {
    const parcel = await findParcelByIdOrTracking(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found.',
      });
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: you can only cancel your own parcel.',
      });
    }

    if (parcel.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: 'Only parcels with status "booked" can be cancelled.',
      });
    }

    const updatedParcel = await Parcel.findOneAndUpdate(
      { _id: parcel._id, customerId: req.user.id, status: 'booked' },
      { $set: { status: 'cancelled' } },
      { new: true }
    );

    if (!updatedParcel) {
      return res.status(409).json({
        success: false,
        message: 'Parcel could not be cancelled because its status changed concurrently.',
      });
    }

    return res.status(200).json({
      success: true,
      parcel: updatedParcel,
    });
  } catch (err) {
    return next(err);
  }
}

async function updateParcelStatus(req, res, next) {
  try {
    const { status: nextStatus } = req.body;

    if (!nextStatus || !STATUS_FLOW.includes(nextStatus)) {
      return res.status(400).json({
        success: false,
        message:
          'Invalid status. Allowed values: booked, in-transit, out-for-delivery, delivered.',
      });
    }

    const parcel = await findParcelByIdOrTracking(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found.',
      });
    }

    if (parcel.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Cancelled parcels cannot be updated.',
      });
    }

    const currentIndex = STATUS_FLOW.indexOf(parcel.status);
    const newIndex = STATUS_FLOW.indexOf(nextStatus);

    if (newIndex !== currentIndex + 1) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from "${parcel.status}" to "${nextStatus}". Forward-only step required.`,
      });
    }

    const updatedParcel = await Parcel.findOneAndUpdate(
      { _id: parcel._id, status: parcel.status },
      { $set: { status: nextStatus } },
      { new: true, runValidators: true }
    );

    if (!updatedParcel) {
      return res.status(409).json({
        success: false,
        message: 'Parcel status was updated concurrently. Please refresh and try again.',
      });
    }

    return res.status(200).json({
      success: true,
      parcel: updatedParcel,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  bookParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus,
};
