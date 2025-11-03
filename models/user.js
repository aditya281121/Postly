const mongoose = require("mongoose");



const userSchema = mongoose.Schema({
    username: String,
    name: String,
    profileImage: {
        type: String,
        default : "default.jpeg"
    },
    age: Number,
    email: String,
    password: String,
    posts: [
        { type: mongoose.Schema.Types.ObjectId, ref: "blogPost" }
    ],
});


module.exports = mongoose.model('user', userSchema);