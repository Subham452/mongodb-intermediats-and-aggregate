
const mongoose = require('mongoose');

const bookSchema = mongoose.Schema({
    bookTitle:String,
    bookAuthor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"author",// come from 'author'-model
        // const authorModel = mongoose.model('author', authorSchema);
    },
});

const bookModel = mongoose.model("books", bookSchema);

module.exports = bookModel



