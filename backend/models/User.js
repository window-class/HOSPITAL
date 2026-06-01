import mongoose from "mongoose";  
const userSchema = new mongoose.Schema({  
username: {  
type: String,  
required: true,  
    unique: true,  
    trim: true,  
  },  
  email: {  
    type: String,  
    required: true,  
    unique: true,  
    trim: true,  
    lowercase: true,  
    match: [/.+@.+\..+/, 'Please enter a valid email address'], // Email regex validation  
  },  
  password: {  
    type: String,  
    required: true,  
    minlength: 6, // Enforce minimum password length  
  },  
  createdAt: {  
    type: Date,  
    default: Date.now,  
  },  
});  
  
const User = mongoose.model('User', userSchema); 
export default User; 