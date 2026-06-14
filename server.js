require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bookingRoutes = require("./routes/bookingRoutes")

const app = express();
app.use (cors());
app.use (express.json());
app.use ("/",bookingRoutes);

let PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
