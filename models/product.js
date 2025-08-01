const mongoose = require("mongoose")
const joi = require("joi")
const { title } = require("process")

const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number,
    title: String,
    image: String,
    category: {
        type: mongoose.Types.ObjectId,
        ref: "category"
    }
})

const ProductValidation = joi.object({
    name: joi.string().min(2).max(16).required(),
    price: joi.number().min(1).max(10).required(),
    title: joi.string().min(4).max(100).required(),
    image: joi.string(),
    category: joi.string().length(24).hex().required()
})

const Product = mongoose.model("product", ProductSchema)


module.exports = {Product, ProductValidation}