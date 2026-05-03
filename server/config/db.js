// ============================================
// config/db.js - MongoDB Connection
// ============================================
// Connects to MongoDB using Mongoose.
// Called once at startup in index.js.
//
// How it works:
//   - Reads the MONGODB_URI from your .env file
//   - Attempts to connect
//   - Logs success or exits on failure
// ============================================

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: 'ai-doubt-solver',
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;