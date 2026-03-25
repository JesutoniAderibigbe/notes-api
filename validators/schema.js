const { z } = require('zod')

// z.object() defines the shape of valid data
// Each field has a type and optional rules chained onto it

// Schema for registering or logging in
 const authSchema = z.object({
  // Must be a string, at least 3 characters long
  username: z.string().min(3, 'Username must be at least 3 characters'),

  // Must be a string, at least 6 characters long
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

// Schema for creating a note
 const createNoteSchema = z.object({
  // Must be a string, at least 1 character (i.e. not empty)
  title: z.string().min(1, 'Title is required'),

  // Must be a string, at least 1 character
  content: z.string().min(1, 'Content is required'),
})

// Schema for updating a note — both fields are optional
// because you might only want to update the title or only the content
 const updateNoteSchema = z.object({
  title: z.string().min(1, 'Title cannot be empty').optional(),
  content: z.string().min(1, 'Content cannot be empty').optional(),
})

module.exports = {
    authSchema,
    createNoteSchema,
    updateNoteSchema
}