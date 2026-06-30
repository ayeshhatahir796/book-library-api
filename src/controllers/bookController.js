const bookService = require('../services/bookService');

const getBooks = async (req, res, next) => {
  try {
    const books = await bookService.getAllBooks(req.query);
    res.json({ data: books, count: books.length });
  } catch (err) { next(err); }
};

const getBook = async (req, res, next) => {
  try {
    const book = await bookService.getBookById(req.params.id);
    res.json({ data: book });
  } catch (err) { next(err); }
};

const createBook = async (req, res, next) => {
  try {
    const book = await bookService.createBook(req.body);
    res.status(201).json({ data: book });
  } catch (err) { next(err); }
};

const updateBook = async (req, res, next) => {
  try {
    const book = await bookService.updateBook(req.params.id, req.body);
    res.json({ data: book });
  } catch (err) { next(err); }
};

const deleteBook = async (req, res, next) => {
  try {
    await bookService.deleteBook(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getBooks, getBook, createBook, updateBook, deleteBook };
