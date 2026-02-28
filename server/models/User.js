import { Schema, model } from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: true, 
    },
    nickname: {
        type: String,
        default: ""
    },
    email: {
        type: String,
        required: true,
        unqiue: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6, 
    },
    avatar: {
      type: String,
      default: "",
    },
}, {timestamps: true});

const User = model('User', userSchema);
export default User;