/**
 * Seed script - Create pre-defined admin user
 * Run: node scripts/seedAdmin.js (from backend folder)
 * Or: npm run seed
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const User = require('../models/User');

const adminUser = {
  name: 'Admin',
  email: 'admin@admission.com',
  password: 'admin123',
  role: 'admin',
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const exists = await User.findOne({ email: adminUser.email });
    if (exists) {
      console.log('Admin user already exists.');
      process.exit(0);
      return;
    }
    await User.create(adminUser);
    console.log('Admin user created: admin@admission.com / admin123');
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seed();
