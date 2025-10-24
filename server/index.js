const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Upload route
const uploadRoute = require("./routes/upload"); // adjust path if needed
app.use("/api", uploadRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
