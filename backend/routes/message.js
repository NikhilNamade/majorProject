const express = require("express");

const router = express();
const Message = require("../model/message");
const fetchUserId = require("../middelware/fetchUserId");
const multer = require("multer");
const path = require("path");
require("dotenv").config();
const { io, userOnlineMap } = require("../index");
const message = require("../model/message");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

// Save file locally first
const storage = multer.memoryStorage(); // keeps files in memory

const upload = multer({ storage });

//send msg
router.post(
  "/sendMsg",
  upload.fields([{ name: "media", maxCount: 1 }]),
  fetchUserId,
  async (req, res) => {
    console.log(req.body);
    try {
      const senderId = req.user.id;

      if (senderId == null) {
        return res.json({ success: false, msg: "User is not authenticated" });
      }

      const { receiverId, text } = req.body;
      if (receiverId == null) {
        return res.json({ success: false, msg: "User is not authenticated" });
      }

      const uploadToCloudinary = async (
        file,
        folder = process.env.CLOUDINARY_FOLDER
      ) => {
        if (!file) throw new Error("No file provided");

        // Detect file type dynamically
        const mime = file.mimetype;
        let resourceType = "raw";

        if (mime.startsWith("image/")) resourceType = "image";
        else if (mime.startsWith("video/")) resourceType = "video";
        else resourceType = "raw"; // pdf, docs, zip, audio, etc.

        return new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder,
              resource_type: resourceType,
              use_filename: true,
              unique_filename: false,
              access_mode: "public",
            },
            (error, result) => {
              if (error) return reject(error);
              return resolve({
                url: result.secure_url,
                type: resourceType,
                originalName: file.originalname,
              });
            }
          );

          stream.end(file.buffer);
        });
      };

      const mediaFile = req.files?.media?.[0];
      let mediaUrl = null;

      if (mediaFile) {
        mediaUrl = await uploadToCloudinary(mediaFile);
      }
      const msgData = {
        senderId,
        receiverId,
        senderModel: req.body.senderModel,
        receiverModel: req.body.receiverModel,
      };

      if (text) msgData.text = text;
      if (mediaUrl) {
        msgData.media = mediaUrl.url;
      }

      const msg = await Message.create(msgData);

      console.log(msg);
      const receiverSocketId = userOnlineMap[receiverId];
      io.to(receiverSocketId).emit("msg-recieve", msg);

      // socket.on("msg", ({ id, newMsg }) => {
      //   recieverId = userOnlineMap[id];
      //   console.log({ recieverId, newMsg });
      //   io.to(recieverId).emit("msg-recieve", newMsg);
      // });
      res.json({ success: true, msg: "Msg send successfully", msg });
    } catch (error) {
      console.log("Message Error" + error);
      res.json({ success: false, msg: "Unable to send msg" });
    }
  }
);

//fetch msg by senderId and receiverId

router.get("/fetch/:id", fetchUserId, async (req, res) => {
  try {
    const currUserId = req.user.id;
    const chatUserId = req.params.id;
    // console.log(currUserId, chatUserId);
    if (currUserId == null || chatUserId == null) {
      return res.json({ success: false, msg: "User is not authenticated" });
    }

    const msgs1 = await message.find({
      senderId: currUserId,
      receiverId: chatUserId,
    });
    const msgs2 = await message.find({
      senderId: chatUserId,
      receiverId: currUserId,
    });
    const finalmsg = [];

    if (msgs1.length > 0) {
      msgs1.map((e) => finalmsg.push(e));
    }

    if (msgs2.length > 0) {
      msgs2.map((e) => finalmsg.push(e));
    }

    if (finalmsg.length == 0) {
      return res.json({ success: false, msg: "Msg not found" });
    }
    res.json({ success: true, msgs: finalmsg });
  } catch (error) {
    console.log("Fetch msg:" + error);
    res.json({ success: false, msg: "Unable to fetch msgs" });
  }
});

module.exports = router;
