require("dotenv").config();


const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");



// ================= ROUTES =================

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const projectRoutes = require("./routes/projectRoutes");
const homeRoutes = require("./routes/homeRoutes");
const aboutRoutes = require("./routes/aboutRoutes");
const experienceRoutes = require("./routes/experienceRoutes");
const certificateRoutes = require("./routes/certificateRoutes");
const contactRoutes = require("./routes/contactRoutes");
const articleRoutes = require("./routes/articleRoutes");
const statRoutes = require("./routes/statRoutes");


// ================= APP =================

const app = express();




// ================= MIDDLEWARE =================

app.use(cors());

app.use(express.json());




// ================= STATIC FILES =================

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")
    )
);




// ================= API ROUTES =================

app.use("/api/auth", authRoutes);

app.use("/api/profile", profileRoutes);

app.use("/api/projects", projectRoutes);

app.use("/api/home", homeRoutes);

app.use("/api/about", aboutRoutes);

app.use("/api/experiences", experienceRoutes);

app.use("/api/certificates", certificateRoutes);

app.use("/api/contact", contactRoutes);

app.use("/api/articles", articleRoutes);

app.use("/api/statistics",statRoutes);

// ================= TEST =================

app.get("/", (req,res)=>{

    res.json({
        message:"Portfolio API is running..."
    });

});




// ================= SERVER =================

const PORT = process.env.PORT || 5000;



mongoose
.connect(process.env.MONGO_URI)
.then(()=>{

    console.log("✅ MongoDB connecté");


    app.listen(PORT, ()=>{

        console.log(
            `✅ Server running on port ${PORT}`
        );

    });


})
.catch((error)=>{

    console.error(error);

});