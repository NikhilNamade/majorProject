const express = require("express");
const student = require("../model/student");
const staff = require("../model/staff");
const alumni = require("../model/alumni");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const fetchUserId = require("../middelware/fetchUserId");
const { use } = require("bcrypt/promises");
const JWT_SCERET = "thisisalumniportal";
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    let status = "accepted";
    let user = await student.findOne({ email });
    if (!user) user = await staff.findOne({ email });
    if (!user) {
      user = await alumni.findOne({ email });
      status = user.status;
    }
    if (!user || status != "accepted") {
      return res.json({ success: false, msg: "User not Verifyed" });
    }
    const verifyPass = await bcrypt.compare(password, user.password);
    if (!verifyPass) {
      return res.status(404).json({ success: false, msg: "User not found" });
    }
    const data = {
      user: {
        id: user.id,
      },
    };
    const jwtToken = jwt.sign(data, JWT_SCERET);
    res.json({ success: true, token: jwtToken });
  } catch (error) {
    console.log("Login:" + error);
    res.json({ success: false, msg: "Some Internal server error" });
  }
});

//fetch byt token

router.get("/fetch", fetchUserId, async (req, res) => {
  const id = req.user.id;
  try {
    let user =
      (await student.findById(id).select("-password")) ||
      (await staff.findById(id).select("-password")) ||
      (await alumni.findById(id).select("-password"));
    if (!user) {
      return res.json({ success: false, msg: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    console.log("Fetch token:" + error);
    res.json({ success: false, msg: "Unable to fetch user" });
  }
});

// fetch all users
router.get("/allUsers", async (req, res) => {
  try {
    let students = await student.find().select("-password");
    let staffs = await staff.find().select("-password");
    let alumnis = await alumni.find().select("-password");

    let users  = [];
    if (students.length != 0) {
      students.map((s)=>users.push(s));
    }
    if (alumnis.length != 0) {
      alumnis.map((a)=>users.push(a));
    }
    if (staffs.length != 0) {
     staffs.map((s)=> users.push(s));
    }
    if(users.length == 0){
        return res.json({ success: false, msg: "User not found" });
    }
    res.json({ success: true, users });
  } catch (error) {
    console.log("All users : " + error);
    res.json({ success: false, msg: "Unable to fetch user" });
  }
});

module.exports = router;
