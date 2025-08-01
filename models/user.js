const mongoose = require("mongoose")
const joi = require("joi")

const UserSchema = new mongoose.Schema({
    userName: String,
    password: String
})

const UserValidation = joi.object({
    userName: joi.string().min(4).max(16).required(),
    password: joi.string().required()
})
const User = mongoose.model("user", UserSchema)

module.exports = {User, UserValidation}