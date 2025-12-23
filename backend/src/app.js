const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const imageRoutes = require("./routes/image.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/images", imageRoutes);

module.exports = app;
