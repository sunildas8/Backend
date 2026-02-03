const express = require("express")
const noteModel = require('./model/note.model')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static("./public"))

app.post('/api/notes', async (req, res)=>{
    const {title, description} = req.body

    const note = await noteModel.create({
        title, description
    })

    res.status(201).json({
        message: "note created successfull",
        note
    })
})

app.get('/api/notes', async (req, res)=>{
    const notes = await noteModel.find()

    res.status(200).json({
        message: "notes fetched successfull",
        notes
    })
})

app.delete('/api/notes/:id', async (req, res)=>{
    const id = req.params.id

    await noteModel.findByIdAndDelete(id)
    

    res.status(200).json({
        message: "Notes deleted successfull"
    })
})
 
app.patch('/api/notes/:id', async (req, res)=>{
    const id = req.params.id
    const {description} = req.body

    await noteModel.findByIdAndUpdate(id, {description})

    res.status(200).json({
        message: "Notes updated successfull"
    })
})

module.exports = app