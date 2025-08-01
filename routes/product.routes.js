const express = require("express")
const multer = require("multer")
const path = require("path")
const {Product, ProductValidation} = require("../models/product")
const auth = require("../middlewar/auth")

const router = express.Router()

const store = multer.diskStorage({
    destination:(req, file, cb)=>{
        cb(null, "photo")
    },
    filename:(req, file, cb) =>{
        let ext = path.extname(file.originalname)
        let nom = Date.now() + '-' + Math.round(Math.random() * 1e9) + ext
        cb(null, nom)
    }
})

const upload = multer({storage: store})

router.get("/", auth, async(req,res)=>{
    let {page=1, take=10, name, image, price, category, title} = req.query
    page = +page
    take = +take
    let start = (page-1)*take
    let filter = {}
    if(name) filter.name = name
    if(image) filter.image = image
    if(title) filter.title = title
    if(image) filter.price = price
    if(image) filter.category = category
    try{
        let data = await Product.find(filter).skip(start).limit(take).populate("category")
        res.status(200).json(data)
    }catch(e){
        res.status(404).json({message: e.message})
    }
})

router.post("/", auth, upload.single('photo'), async (req,res)=>{
    try{
        const {value, error} = ProductValidation.validate(req.body)
        if(error) return res.status(400).json({message: error.details[0].message})
        const newData = new Product({
            name: value.name,
            price: value.price,
            title: value.title,
            image: req.file.filename,
            category: value.category,
        })
        await newData.save()
        res.status(201).json(newData)
    }catch(e){
        res.status(404).json({message: e.message})
    }
})


router.patch("/:id", auth, upload.single("photo"), async(req,res)=>{
    const id = req.params.id
    try{
        const filter = Product.findById(id)
        if(!filter) return res.status(404).json({massage: "your require not found"})
        const newData = await Product.findByIdAndUpdate(id,{
            name: req.body.name ?? filter.name,
            title: req.body.title ?? filter.title,
            price: req.body.price ?? filter.price, 
            image: req.file ? req.file.filename : filter.image,
            category: req.body.category ?? filter.category,},{new:true})
            res.status(200).json(newData)
    }catch(e){
        res.status(404).json({message: e.message})
    }
})

router.delete("/:id", auth, async(req,res)=>{
    const id = req.params.id
    try{
        const filter = Product.findById(id)
        if(!filter) return res.status(404).json({massage: "your require not found"})
        const delData = Product.findByIdAndDelete(id)
        res.status(200).json(delData)
    }catch(e){
        res.status(404).json({message: e.message})
    }
})

module.exports = router