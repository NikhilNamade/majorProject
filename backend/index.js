const express = require("express");
const app = express();
const cors = require("cors");
const connectToMongoose = require("./db");
const { Server } = require("socket.io");
const { createServer } = require("http");
const PORT = 5000;
connectToMongoose();

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  },
});

const userOnlineMap = {}

io.on("connect", (socket) => {

  const userId = socket.handshake.query.userId;
  console.log("User Id:", userId);
  console.log("User Connected:", socket.id);

  if(userId && userId !== "undefined"){
    userOnlineMap[userId] = socket.id;
    io.emit("OnlineUsers",Object.keys(userOnlineMap))
  }else{
    console.log("No online user found");
    return;
  }
  socket.on("disconnect", () => {
    delete userOnlineMap[userId];
    io.emit("OnlineUsers",Object.keys(userOnlineMap))
    console.log(`User Disconnected, ${socket.id}`);
  });
});

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

module.exports = {io,userOnlineMap};
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ user: "Hii" });
});

app.use("/api/upload", require("./routes/uploadRoutes"));
app.use("/api/student", require("./routes/student"));
app.use("/api/user", require("./routes/user"));
app.use("/api/staff", require("./routes/staff"));
app.use("/api/alumni", require("./routes/alumni"));
app.use("/api/msg", require("./routes/message"));
server.listen(PORT, () =>
  console.log("✅ Server running on http://localhost:5000")
);
