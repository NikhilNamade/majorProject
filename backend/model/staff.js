const mongoose = require("mongoose");
const {Schema} = mongoose;

const staffSchema = new Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        uniunique: true,
    },
    department:{
        type:String,
        required:true,
    },
    designation:{
        type:String,
        required:true,
    },
    employeeId:{
        type:String,
        required:true,
    },
    contactNo:{
        type:String,
        required:true,
    },
    gender:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    Profile:{
        type:String
    }
},{timestamps:true});

module.exports = mongoose.model("Staff",staffSchema);