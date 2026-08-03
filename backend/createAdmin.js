require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");

// =========================
// MongoDB Connection
// =========================

console.log("Mongo URI:", process.env.MONGO_URI);

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB Connected");

    const email = "ounassse@gmail.com";

    // Vérifier si l'admin existe déjà
    const exists = await User.findOne({ email });

    if (exists) {
      console.log("⚠️ Admin already exists");
      process.exit();
    }

    // Chiffrer le mot de passe
    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    // Créer l'utilisateur admin
    const admin = new User({
      name: "Mohammed",
      email: email,
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();

    console.log("=================================");
    console.log("✅ Admin créé avec succès");
    console.log("Nom      :", admin.name);
    console.log("Email    :", admin.email);
    console.log("Password : Admin@123");
    console.log("Role     :", admin.role);
    console.log("=================================");

    process.exit();
  })
  .catch((err) => {
    console.log("❌ MongoDB Error");
    console.log(err);
    process.exit();
  });