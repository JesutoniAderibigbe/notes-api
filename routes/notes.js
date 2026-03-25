const express = require('express')
const router = express.Router()

const Note = require('../model/note')

const protect = require('../middleware/auth')

const {createNoteSchema, updateNoteSchema }= require('../validators/schema')

router.use(protect)

router.get('/', async (req, res) => {
    try{
        const notes = await Note.find(
            {user: req.user.userId}
        )
        res.json(notes)

    }catch (error){
        res.status(500).json({message: `Server error: ${error.message}`})
    }
})


router.get('/:id', async (req, res) => {
    try{
        const note = await Note.findById(req.params.id)

        if(note){
            res.json(note)
        } else {
            res.status(404).json({ error: 'Note not found' })
        }


        if(note.user.toString() !== req.user.userId.toString()){
            return res.status(403).json({message: 'Forbidden'})
        }
    }
    catch{
        res.status(500).json({message: "Server error!"})
    }
})

router.post('/', async (req, res) => {


    try{
        const { title, content } = createNoteSchema.parse(req.body)

       
            const newNote = new Note({
            title,
            content,
        
            user: req.user.userId})
    
            await newNote.save()
    
            res.status(201).json(newNote)

    } catch(err){
        res.status(500).json({message: `Server error: ${err.message}`})
    }
    
   

}   )


router.put('/:id', async (req, res) => {
    try{

        const { title, content } = updateNoteSchema.parse(req.body)
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            { title, content },
            { new: true }
        )

        if(updatedNote){
            res.json(updatedNote)



        } else {
            res.status(404).json({ error: 'Note not found' })
        }


        if(updatedNote.user.toString() !== req.user.userId.toString()){
            return res.status(403).json({message: 'Forbidden'})
        }


    }catch(err){
        res.status(500).json({message: `Server error: ${err.message}`})
    }

})


router.delete('/:id', async (req, res) => {

    try{
        const deletedNote = await Note.findById(req.params.id)

        if(deletedNote){
            await Note.findByIdAndDelete(req.params.id)
            res.json({ message: 'Note deleted successfully' })

            if(deletedNote.user.toString() !== req.user.userId.toString()){
                return res.status(403).json({message: 'Forbidden'})
            }
        } else {
            res.status(404).json({ error: 'Note not found' })
        }

       

    }catch(err){
        res.status(500).json({message: `Server error: ${err.message}`})
    }

})

module.exports = router