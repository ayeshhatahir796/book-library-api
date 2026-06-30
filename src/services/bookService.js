const Book = require('../models/book');
const Author = require('../models/author');

const getAllBooks = async ({ genre, page = 1, limit = 20 }) => {
  const filter = genre ? { genre } : {};
  return Book.find(filter)
    .populate('author', 'name')
    .sort({ createdAt: -1 })
    .skip((page - 1) * Number(limit))
    .limit(Number(limit));
};

const getBookById = async (id) => {
  const book = await Book.findById(id).populate('author', 'name');
  if (!book) {
    const err = new Error('Book not found');
    err.status = 404;
    throw err;
  }
  return book;
};

const createBook = async (data) => {
  const authorExists = await Author.exists({ _id: data.author });
  if (!authorExists) {
    const err = new Error('Author not found');
    err.status = 400;
    throw err;
  }
  return new Book(data).save();
};

const updateBook = async (id, data) => {
  const book = await Book.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).populate('author', 'name');
  if (!book) {
    const err = new Error('Book not found');
    err.status = 404;
    throw err;
  }
  return book;
};

const deleteBook = async (id) => {
  const book = await Book.findByIdAndDelete(id);
  if (!book) {
    const err = new Error('Book not found');
    err.status = 404;
    throw err;
  }
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };
