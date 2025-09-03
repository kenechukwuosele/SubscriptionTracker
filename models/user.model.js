import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {
        type: String,
        required: [true, 'User Name is required'],
        trim: true,
        minlength: 3,
        maxlength: 50
        },
    email : {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,    
        validate: {
            validator: function(v) {
                return /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(v);
            },
            message: props => `${props.value} is not a valid email!`
        }
          },
    password : {
        type: String,
        required: [true, 'Password is required'],
        minlength: 6,
        maxlength: 100
    }
}, {timestamps : true});

const User = mongoose.model('User', userSchema);

export default User;

