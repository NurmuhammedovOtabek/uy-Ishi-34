const express = require("express")
const auth = require("../middlewar/auth")
const {Category, CategoryValidation} = require("../models/category")

const router = express.Router()

router.get("/", auth, async(req,res)=>{
    let {page=1, take=10, name} = req.query
    page = +page
    take = +take
    let start = (page-1)*take
    let filter = {}
    if(name) filter.name = name
    try{
        let data = await Category.find(filter).skip(start).limit(take)
        res.status(200).json(data)
    }catch(e){
        res.status(404).json({message: e.message})
    }
})

router.post("/",auth, async (req,res)=>{
    try{
        let {value, error} = CategoryValidation.validate(req.body)
        if(error) return res.status(400).json({message: error.details[0].message})
        let newData = new Category(value)
        await newData.save()
        res.status(201).json(newData)
    }catch(e){
        res.status(404).json({message: e.message})
    }
})

router.patch("/:id", auth, async (req,res)=>{
    let id = req.params.id
    try{
        const filter = await Category.findById(id)
        if(!filter) return res.status(404).json({massage: "your require not found"})
        const updateData = await Category.findByIdAndUpdate(id,req.body,{new: true})
        res.status(200).json(updateData)
    } catch(e){
        res.status(400).json({message: e.message})
    }
})

router.delete("/:id",auth, async (req,res)=>{
    try{
        let id = req.params.id
        let filter = await Category.findById(id)
        if(!filter) return res.status(400).json({message: "your require not found"})
        const deleted = await Category.findByIdAndDelete(id)
        res.status(200).json(deleted)
    }catch(e){
        res.status(404).json({message: e.message})
    }
})


module.exports = router