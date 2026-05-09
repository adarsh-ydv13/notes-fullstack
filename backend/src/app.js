const express=require("express")
const cors=require("cors")
const app=express()
const path=require("path")
app.use(express.static("public"));
const noteModel=require("../model/notes.model")
app.use(express.json())
app.use(cors())
// app.post("/notes",async (req,res)=>{
//     const{title,description}=req.body

//     const notes= await noteModel.create({
//         title,description
//     })

//     res.status(201).json({
//         message:"note created succesfully",notes
//     })
// })

app.post('/api/notes',async(req,res)=>{
    const {title,description}=req.body

    const notes=await noteModel.create({
        title,description
    })
     
    res.status(201).json({
        message:"note successfully create",notes
    })
})

app.get('/api/notes',async (req,res)=>{
    const notes= await noteModel.find()

    res.status(200).json({
        message:"data fetched succesfully",notes
    })
})

app.delete('/api/notes/:id',async(req,res)=>{

       await noteModel.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message:"note deleted succesfully"
        })
})

app.patch('/api/notes/:id',async (req,res)=>{
const {description}=req.body

    await noteModel.findByIdAndUpdate(req.params.id,{description})

    res.status(201).json({
        message:"note updated succesfully"
    })
})


app.use("*name",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/index.html"))
})

module.exports=app