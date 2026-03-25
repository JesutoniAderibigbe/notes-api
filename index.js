require('dotenv').config()
console.log('JWT_SECRET:', process.env.JWT_SECRET) 
const express = require('express')
const mongoose = require('mongoose')
const app = express()

//to let express receive json requests

const authRoutes = require('./routes/auth')
const notesRoutes = require('./routes/notes')
const errorHandler = require('./middleware/errorhandler')
app.use(express.json())


//Establish the database connection

mongoose.connect(process.env.MONGO_URI,).then(() => {
    console.log('Connected to MongoDB')
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error)
})

app.use('/api/auth', authRoutes)
app.use('/api/notes', notesRoutes)

app.use(errorHandler)







const PORT = process.env.PORT

//start the HTTP Server and tell it to listen to incoming HTTP requests

app.listen(3000, ()=>{
    console.log(`Server is running on port ${PORT}`)
})