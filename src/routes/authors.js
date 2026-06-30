const router = require('express').Router();
const { createAuthor, getAllAuthors, getAuthor, updateAuthor, deleteAuthor } = require('../controllers/authorController');
const { validate, authorSchema, updateAuthorSchema } = require('../middleware/validate');

router.get('/',      getAllAuthors);
router.get('/:id',   getAuthor);
router.post('/',     validate(authorSchema), createAuthor);
router.patch('/:id', validate(updateAuthorSchema), updateAuthor);
router.delete('/:id', deleteAuthor);

module.exports = router;
