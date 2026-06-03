const mongoose = require("mongoose");

let chatSchema = new mongoose.Schema({
    question:{
        type: String,
    },
    aiResponse:{
        type: String,
    }
});
const chat = mongoose.model("chat", chatSchema);
module.exports = chat;