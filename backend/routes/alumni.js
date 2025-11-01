const express = require("express");
const route = express.Router();
require("dotenv").config();
const bcrypt = require("bcrypt");
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const path = require("path");
const alumni = require("../model/alumni");
const jwt = require("jsonwebtoken");
const JWT_SCERET = "thisisalumniportal";
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

// Save file locally first
const storage = multer.memoryStorage(); // keeps files in memory

const upload = multer({ storage }); // max 10MB



route.post("/regsiteralumni", upload.fields([{ name: 'LC', maxCount: 1 }, { name: "adharCard", maxCount: 1 },{ name: "Profile", maxCount: 1 }]), async (req, res) => {
  try {
    const { name, email, branch, yearOfAdmission, yearOfGraduation, currentCompany, collegeIdImage, aadhaarImage, password } = req.body;

    let user = await alumni.findOne({ email });
    if (user) {
      res.json({ success: false, msg: "User Already Exists" });
    }
    const salt = bcrypt.genSaltSync(10);
    const hashPass = bcrypt.hashSync(password, salt);

    const uploadToCloudinary = async (file, folder = process.env.CLODINARY_FOLDER) => {
      if (file.fieldname === "image" && !file.mimetype.startsWith("image/")) {
        throw new Error("Profile image must be an image file.");
      }

      // Set Cloudinary resource type
      const resourceType = "image";

      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: folder,
            resource_type: resourceType,
            use_filename: true,
            unique_filename: false,
            access_mode: "public",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result.secure_url);
          }
        );
        stream.end(file.buffer); // send buffer to Cloudinary
      });
    };


    const LCFile = req.files?.LC?.[0];
    const adharCardFile = req.files?.adharCard?.[0];
    const ProfileFile = req.files?.Profile?.[0];
    if (!LCFile || !adharCardFile || !ProfileFile) {
      return res.status(400).json({ success: false, error: "Both image and resume are required" });
    }

    const LCURL = await uploadToCloudinary(LCFile);
    const adharCardURL = await uploadToCloudinary(adharCardFile);
    const profileURL = await uploadToCloudinary(ProfileFile);

    user = new alumni({
      name,
      email,
      branch,
      yearOfAdmission: parseInt(yearOfAdmission),
      yearOfGraduation: parseInt(yearOfGraduation),
      currentCompany,
      LCImage: LCURL,
      aadhaarImage: adharCardURL,
      password: hashPass,
      Profile:profileURL
    })
    await user.save();

    const data = {
      user: {
        id: user.id
      }
    }
    const token = jwt.sign(data, JWT_SCERET);
    res.json({ success: true, token });
  } catch (error) {
    console.log("AlumniRegister:" + error);
    res.json({ success: false, msg: "Some Internal Server Error" });
  }
});

module.exports = route;