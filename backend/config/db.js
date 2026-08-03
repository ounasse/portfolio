const mongoose = require("mongoose");

const connectDB = async () => {
    try {

        const conn = await mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 30000,
})
.then(() => {
  console.log("✅ MongoDB connecté");

  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
  });
})
.catch((error) => {
  console.error(error);
});;

        console.log(`MongoDB Connected : ${conn.connection.host}`);

    } catch (error) {

        console.log(error);

        process.exit(1);

    }
};

module.exports = connectDB;