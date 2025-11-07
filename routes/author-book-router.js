
const express = require('express');

const {createAuthor, createBook, getBookWithAutherName} = require('../controller/author-controller');

const router = express.Router();

router.post('/author', createAuthor );
router.post('/book', createBook);
router.get('/bookinfo/:id', getBookWithAutherName);

module.exports = router
