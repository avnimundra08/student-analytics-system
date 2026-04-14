const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./User");
const Student = require("./Student");
const nodemailer = require("nodemailer");

const app = express();

app.use(express.json());
app.use(cors());

// 🔗 MongoDB Connect
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(()=>console.log("DB Connected"))
.catch(err=>console.log(err));

// 🌐 Home Route
app.get("/", (req,res)=>{
  res.send("Server Running");
});

// 📧 Email Setup (IMPORTANT: CHANGE THIS)
let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "avnimundra58@gmail.com",       // 👉 apna email daal
    pass: "qkcd qszx byiq wara"          // 👉 app password daal (normal password nahi)
  }
});

// 🔐 OTP Store
let otpStore = {};

/* ================= SIGNUP ================= */
app.post("/signup", async (req,res)=>{
  const {name,email,phone,password} = req.body;

  let existing = await User.findOne({email});
  if(existing){
    return res.json({success:false});
  }

  let user = new User({name,email,phone,password});
  await user.save();

  res.json({success:true});
});

/* ================= LOGIN ================= */
app.post("/login", async (req,res)=>{
  const {email,password} = req.body;

  let user = await User.findOne({email,password});

  if(user){
    res.json({success:true});
  } else {
    res.json({success:false});
  }
});

/* ================= ADD STUDENT ================= */
app.post("/add-student", async (req,res)=>{
  try{
    let student = new Student(req.body);
    await student.save();
    res.json({success:true});
  }catch(err){
    res.json({success:false});
  }
});

/* ================= GET STUDENTS ================= */
app.get("/students", async (req,res)=>{
  try {
    let students = await Student.find();
    res.json(students);
  } catch(err){
    res.json([]);
  }
});
/* ================= DELETE STUDENT ================= */
app.delete("/delete-student/:id", async (req,res)=>{
  try {

    console.log("Deleting:", req.params.id);

    let deleted = await Student.findOneAndDelete({
      _id: req.params.id.trim()
    });

    console.log("Deleted:", deleted);

    if(deleted){
      res.json({success:true});
    } else {
      res.json({success:false});
    }

  } catch(err){
    console.log(err);
    res.json({success:false});
  }
});

/* ================= FORGOT PASSWORD ================= */
app.post("/forgot-password", async (req,res)=>{
  const {email} = req.body;

  let user = await User.findOne({email});
  if(!user){
    return res.json({success:false});
  }

  // 🔢 Generate OTP
  let otp = Math.floor(100000 + Math.random() * 900000);

  otpStore[email] = otp;

  // 📧 Send Email
  await transporter.sendMail({
    to: email,
    subject: "Password Reset OTP",
    text: "Your OTP is: " + otp
  });

  res.json({success:true});
});

/* ================= RESET PASSWORD ================= */
app.post("/reset-password", async (req,res)=>{
  const {email, otp, newPassword} = req.body;

  if(otpStore[email] != otp){
    return res.json({success:false, msg:"Invalid OTP"});
  }

  await User.updateOne(
    {email},
    {password: newPassword}
  );

  delete otpStore[email];

  res.json({success:true});
});

// 🚀 Start Server
app.listen(5000, ()=>{
  console.log("Server running on port 5000");
});