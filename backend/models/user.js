import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name:{
        type:string,
        minlength: 2,
        maxlength: 30,
        required: false,
        default: "User"

    },
    email:{
        type: String,
        required: true,
        unique: true,

    },
    hashpassword:{
        type: String,
        minlength: 8,
        required: true,
        select: false
    },
    refreshToken:{
        type: String,
        select: false
    }
})