const mongoose = require("mongoose");

const{Schema} = mongoose;

const alumniSchema = new Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    branch:{
        type:String,
        required:true,
    },
    yearOfAdmission:{
        type:Number,
        required:true,
    },
    yearOfGraduation:{
        type:Number,
        required:true,
    },
    currentCompany:{
        type:String,
        required:true,
    },
    LCImage:{
        type:String,
        required:true,
    },
    aadhaarImage:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        default:"pending"
    },
    gender:{

    },
    password:{
        type:String,
        required:true,
    },
    Profile:{
        type:String
    }
},{timestamps:true})

module.exports = mongoose.model("alumni",alumniSchema);