const express = require("express")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const {User, UserValidation} = require("../models/user")
const secretKey = "money"

const router = express.Router()

router.post("/register", async (req,res)=>{
    const {userName, password} = req.body
    try{
        const user = await User.findOne({userName})
        if(user) return res.status(400).json("Siz ro'yhatdan otib bolgansiz")
        const {valiu, error} = UserValidation.validate({userName,password})
        if(error) return res.status(400).json({message: error.message})
        const hash = bcrypt.hashSync(password,10)
        const newUser = new User({userName, password: hash})
        await newUser.save()
        res.status(201).json(newUser)
    }catch(e){
        res.status(400).json({message: e.message})
    }
})

router.post("/login", async(req,res)=>{
    const {userName, password} = req.body
    try{
        const user = await User.findOne({userName})
        if(!user) return res.json("siz royhatdan otishingiz kerak")
        oldUser = bcrypt.compareSync(password, user.password)
        if(!oldUser) return res.status(404).json("parol hato")
        const token = jwt.sign({id: user._id, test: user.userName}, secretKey, {expiresIn: "30m"})
        res.status(200).json(token)
    }catch(e){
        res.status(400).json({message: e.message})
    }
})


module.exports = {router, secretKey}