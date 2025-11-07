
const authors = require('../models/author');
const books = require('../models/book');

const createBook = async (req, res) => {
    try {
        const result = req.body;

        if (!result) {
            return res.status(400).json({
                message: "body is empty",
                status: "failed",
                success: false,
            });
        }

        const data = await books.create(result);
        return res.status(200).json({
            message: `Successfully created book with id: ${data._id}`,
            status: "success",
            success: true,
            data: data,
        });
    }
    catch (err) {
        res.status(500).json({
            message: err,
            status: "error",
            success: false,
        })
    }
}

const createAuthor = async (req, res) => {
    try {
        const result = req.body;
        if (!result) {
            return res.staus(400).json({
                message: "no data entered",
                status: "failed",
                success: false,
            });
        }

        const data = await authors.create(result);// or you can use result.save()

        return res.status(200).json({
            message: `Successfully created author with id: ${data._id}`,
            status: "success",
            success: true,
            data: result,
        });
    }
    catch (err) {
        res.status(500).json({
            message: err,
            status: "error",
            success: false,
        });
    }

}
    
const getBookWithAutherName = async (req, res) => {
        try {
            const result = await books.findById(req.params.id).populate("bookAuthor");
            //this .populate("Author"), gives actual data of author, not the id

            if (!result) {
                return res.status(400).json({
                    message: "Book not found with this id",
                    status: "failed",
                    success: true,
                });
            }

            return res.status(201).json({
                message: "Successfully found the book",
                status: "success",
                success: true,
                bookInfo: result,
            });
        }
    // }
    catch (err) {
        res.status(500).json({
            message: err,
            status: "error",
            success: false,
        });
    }
}

module.exports = {
    createAuthor,
    createBook,
    getBookWithAutherName,
}


