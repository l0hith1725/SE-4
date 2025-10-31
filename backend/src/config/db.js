const mongoose = require('mongoose');

const connectDB = async () => {
    const uri = process.env.DATABASE_URL || process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!uri) {
        console.error('No MongoDB connection string (DATABASE_URL / MONGO_URI / MONGODB_URI) found in env');
        process.exit(1);
    }

    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;