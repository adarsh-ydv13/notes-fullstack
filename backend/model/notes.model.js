const mongoose=require("mongoose")

const noteschema=new mongoose.Schema({
    title:String,
    description:String,
    age:Number,
})


const noteModel=mongoose.model("notes",noteschema)

module.exports=noteModel