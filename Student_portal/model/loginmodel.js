const mongoose = require('mongoose')
const bycrypt = require("bcrypt")
const loginm = new mongoose.Schema(
    {
        login: String,
        name: String,
        password: String,
        rollno: String, 
        mobile: String,
        address: String
    })
loginm.pre('save', function (next) {
    const user = this
    if (!user.isModified("password")) {
        return next();
    }
    bycrypt.hash(user.password, 10, (err, hash) => {
        if (err) {
            return next(err)
        }
        user.password = hash;
        next();
    })
})
const model = mongoose.model('login', loginm)
module.exports = model