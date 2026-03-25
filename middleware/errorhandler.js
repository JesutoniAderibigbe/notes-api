const errorhandler = (err, req, res, next) => {
    console.error(err.stack)
    res.status(500).json({ message: 'Something went wrong!' })

    if(err === 'ZodError'){
        return res.status(400).json({ message: 'Validation error', error: err.errors.map(
            (e) => ({ path: e.path, message: e.message })
        ) })
    }

    if(err === 'CastError'){
        return res.status(400).json({ message: 'Invalid ID format' })
    }

// Handle Mongoose duplicate key error — e.g. registering an existing username
  // MongoDB error code 11000 specifically means a unique constraint was violated

  if(err.code === 11000){
    return res.status(400).json({ message: 'That username is already taken' })
  }


  const status = err.status || 500
    const message = err.message || 'Internal Server Error'
    res.status(status).json({ message })
}

module.exports = errorhandler