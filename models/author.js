
const mongoose = require('mongoose');

const authorSchema = mongoose.Schema({
    authorName:String,
    bio:String,
});

const authorModel = mongoose.model('author', authorSchema);

module.exports = authorModel

