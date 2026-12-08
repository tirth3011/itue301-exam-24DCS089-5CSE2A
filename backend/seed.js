require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Hub = require('./models/Hub');

const SEED_HUBS = [
  {
    name: 'Ahmedabad Central Hub',
    city: 'Ahmedabad',
    pincode: '380001',
    isOperational: true,
  },
  {
    name: 'Anand Regional Hub',
    city: 'Anand',
    pincode: '388001',
    isOperational: true,
  },
  {
    name: 'Vadodara Express Hub',
    city: 'Vadodara',
    pincode: '390001',
    isOperational: true,
  },
  {
    name: 'Surat South Hub',
    city: 'Surat',
    pincode: '395001',
    isOperational: false,
  },
];

async function seedHubs() {
  try {
    await connectDB();

    for (const hubData of SEED_HUBS) {
      await Hub.findOneAndUpdate(
        { name: hubData.name },
        { $setOnInsert: hubData },
        { upsert: true, new: true, runValidators: true }
      );
    }

    const allHubs = await Hub.find().sort({ name: 1 });
    console.log(`Seeded/verified ${allHubs.length} hubs in MongoDB collection "Hub":`);
    allHubs.forEach((h) => {
      console.log(` - ${h._id} | ${h.name} (${h.city}, ${h.pincode}) | operational=${h.isOperational}`);
    });
  } catch (err) {
    console.error('Error seeding hubs:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedHubs();
