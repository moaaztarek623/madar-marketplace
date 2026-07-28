const mongoose = require("mongoose");
const env = require("./env");

const connectDb = async () => {
    await mongoose.connect(env.MONGO_URI).then(() => {
        console.log("mongoose started");

    }).catch((error) => {
        console.error(error.message);

        process.exit(1);
    });
};

module.exports = connectDb;