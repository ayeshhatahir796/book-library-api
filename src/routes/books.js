const router = require('express').Router();
const { getBooks, getBook, createBook, updateBook, deleteBook } = require('../controllers/bookController');
const { validate, bookSchema, updateBookSchema } = require('../middleware/validate');

router.get('/',      getBooks);
router.get('/:id',   getBook);
router.post('/',     validate(bookSchema), createBook);
router.patch('/:id', validate(updateBookSchema), updateBook);
router.delete('/:id', deleteBook);

module.exports = router;
