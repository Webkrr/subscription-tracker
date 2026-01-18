import moongoose from "mongoose";

const userSchema = new moongoose.Schema({
    name: {
        type: String, 
        required: [true,'username is required'],
        trim: true,
        minLength: 2,
        maxLength: 50,
    },
    email: {
        type: String,
        required: [true,'email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'],
        minLength: 2,
        maxLength: 50,
    },
    password: {
        type: String,
        required: [true,'password is required'], 
        minLength: 6,
    }
    },
    {timestamps: true}
);

const User = moongoose.model('User', userSchema);

export default User;

// {name: 'John Doe', email: 'johnny@email.com', password: 'password'}
