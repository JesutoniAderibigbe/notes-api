const express = require('express')
const router = express.Router() // it is used to create a mini express route

const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const User = require('../model/user')

const {authSchema} = require('../validators/schema')

router.post('/register', async (req, res) => {
    try{
        const { username, password } = authSchema.parse(req.body)

        //check if the user already exists
        const existingUser = await User.findOne({ username })
        if(existingUser){
            return res.status(400).json({ message: 'Username already exists' })
        }

        //hash the password
        const hashedPassword = await bcrypt.hash(password, 10)

        //create a new user
        const newUser = new User({
            username,
            password: hashedPassword
        })

        await newUser.save()

        res.status(201).json({ message: 'User registered successfully' })

    }catch (error){
        res.status(500).json({ message: `Server error: ${error.message}`})
    }
})

router.post('/login', async (req, res) => {
    const { username, password } = authSchema.parse(req.body)

    try{
        const user = await User.findOne({ username })
       

        if(!user){
            return res.status(400).json({ message: 'Invalid username or password' })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if(!isPasswordValid){
            return res.status(400).json({ message: 'Invalid username or password' })
        }

        const token =  jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' })

        res.json({ message: 'Login successful', token })

 

    }
    catch(error){

        res.status(500).json({ message: `Server error: ${error.message}` })

    }


})


module.exports = router