const mongoose = require ("mongoose")

const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    }, 

        // This field creates a relationship between Note and User
    // mongoose.Schema.Types.ObjectId tells Mongoose this field holds a MongoDB ID
    // ref: 'User' tells Mongoose which model that ID belongs to
    // required: true means every note must have an owner


  


},

{
    timestamps: true
})

const User = mongoose.model('User', userSchema) 
module.exports = User