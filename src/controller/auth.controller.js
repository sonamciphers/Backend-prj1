const userModel = require('../models/user.model');
const jwt= require('jsonwebtoken');


async function registerUser(req,res) {

    const {username,email,password,phonenumber} = req.body;
    const user= await userModel.create({username,email,password,phonenumber});
    
    const token = jwt.sign({
        id: user._id,
        username: user.username,
        email: user.email
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    const isUseralreadyExists = await userModel.findOne({email,phonenumber});
    if(isUseralreadyExists){{
        return res.status(409)  .json({
            message: 'User already exists'
        })  
    }

    res.status(201).json({
        message: 'User registered successfully',
        user,
    })
}
}

module.exports = {registerUser};