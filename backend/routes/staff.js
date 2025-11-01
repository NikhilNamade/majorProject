const express = require("express");
const staff = require("../model/staff");
const route = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const JWT_SCERET = "thisisalumniportal";
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const path = require("path");


cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
  });


  // Save file locally first
const storage = multer.memoryStorage(); // keeps files in memory

const upload = multer({ storage }); // max 10MB



route.post("/registerstaff",upload.fields([{ name: 'Profile', maxCount: 1 }]), async (req, res) => {
    try {
        const {name,email,department,designation,employeeId,contactNo,gender,password} = req.body;
        let user = await staff.findOne({email});
        if(user){
            return res.json({success:false,msg:"User already exists"});
        }
        const salt = bcrypt.genSaltSync(10);
        const hasPass = bcrypt.hashSync(password,salt);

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

          const ProfileFile = req.files?.Profile?.[0];
          if (!ProfileFile) {
            return res.status(400).json({ success: false, error: "Files are required" });
          }
          const ProfileURL = await uploadToCloudinary(ProfileFile);
        user = new staff({
            name,
            email,
            department,
            designation,
            employeeId,
            contactNo,
            gender,
            password:hasPass,
            Profile:ProfileURL
        });

        const data = {
            user : {
                id : user.id
            }
        };

        const token = jwt.sign(data,JWT_SCERET);
        res.json({success:true,token});
    } catch (error) {
        console.log("Register:"+error);
        res.json({success:false,msg:"Some Internal Server Error"});
    }
})

module.exports = route;