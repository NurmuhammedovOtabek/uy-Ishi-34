const mongoose = require("mongoose")
const joi = require("joi")

const CategorySchema = new mongoose.Schema({
    name: String,
})

const CategoryValidation = joi.object({
    name: joi.string().min(2).max(32).required()
});

const Category = mongoose.model("category", CategorySchema)

module.exports = {Category, CategoryValidation}