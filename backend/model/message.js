const mongoose = require("mongoose")

const {Schema} = mongoose;

const messageSchema = new Schema({
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        refPath:'senderModel'
    },
    receiverId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        refPath:'receiverModel'
    },
    senderModel:{
        type:String,
        required:true,
        enum:["alumni", "Staff", "Student"]
    },
    receiverModel:{
        type:String,
        required:true,
        enum:["alumni", "Staff", "Student"]
    },
    text:{
        type:String,
    },
    media:{
        type:String,
    }
},{timestamps:true}) 

module.exports = mongoose.model("Message",messageSchema);