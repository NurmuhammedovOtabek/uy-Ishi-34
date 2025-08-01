const express = require("express")
const mongoose = require("mongoose")
const {router} = require("./routes/user.routes")
const ProductRouter = require("./routes/product.routes")
const CategoryRouter = require("./routes/category.routes")
const app = express()

mongoose
        .connect("mongodb://localhost:27017/hmn34")
        .then(()=>console.log("connecct db"))
        .catch(()=>console.log({message: e.message}))

app.use(express.json())
app.use("/user", router)
app.use("/product", ProductRouter)
app.use("/category", CategoryRouter)

app.listen(3000,()=>console.log("Working on port 3000"))
