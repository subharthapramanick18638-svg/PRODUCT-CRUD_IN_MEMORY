const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let mongoServer;

const connectDB = async () => {
    try {
        mongoServer = await MongoMemoryServer.create({
            binary: {
                version: '4.2.0', // You can try using a stable version like 4.2.0
            }
        });

        const mongoURI = mongoServer.getUri();

        await mongoose.connect(mongoURI);

        console.log("Mongo Memory Server Connected");
    } catch (error) {
    console.log("Database Error:", error);
  }
};

module.exports = connectDB;