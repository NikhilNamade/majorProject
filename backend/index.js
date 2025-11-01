const express = require("express");
const app = express();
const cors = require("cors");
const connectToMongoose = require("./db");
const PORT = 5000;
connectToMongoose();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ user: "Hii" });
});

app.use("/api/upload",require("./routes/uploadRoutes"));
app.use("/api/student",require("./routes/student"));
app.use("/api/user",require("./routes/user"));
app.use("/api/staff",require("./routes/staff"));
app.use("/api/alumni",require("./routes/alumni"));
app.listen(PORT, () => console.log("✅ Server running on http://localhost:5000"));