const express=require("express")
const mongoose=require("mongoose")
const router=require("./routers/productRouter")

//moddleware
const app=express()
app.use(express.json())
app.use("/uploads",express.static("uploads"))
app.use("/api/product",router)





//data connection
mongoose.connect("mongodb://localhost:27017/Backend")
.then(()=>
{
    app.listen(4000,()=>
    {
        console.log("Server Started Port Number "+4000)
    })
})
.catch(err=>console.log(err)) 