const mongoose=require("mongoose")

function connectToDb(){
    mongoose.connect(process.env.MONGO_URI)

    .then(()=>{
        console.log("databse connected")
    })
}

module.exports=connectToDb