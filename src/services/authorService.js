const Author = require('../models/author');

const createAuthor = async (data) => {
  return new Author(data).save();
};

const getAllAuthors = async () => {
  return Author.find().sort({ createdAt: -1 });
};

const getAuthorById = async (id) => {
  const author = await Author.findById(id);
  if (!author) {
    const err = new Error('Author not found');
    err.status = 404;
    throw err;
  }
  return author;
};

const updateAuthor = async (id, data) => {
  const author = await Author.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!author) {
    const err = new Error('Author not found');
    err.status = 404;
    throw err;
  }
  return author;
};

const deleteAuthor = async (id) => {
  const Book = require('../models/book');
  const bookCount = await Book.countDocuments({ author: id });
  if (bookCount > 0) {
    const err = new Error('Cannot delete author with existing books');
    err.status = 409;
    throw err;
  }

  const author = await Author.findByIdAndDelete(id);
  if (!author) {
    const err = new Error('Author not found');
    err.status = 404;
    throw err;
  }
};

module.exports = { createAuthor, getAllAuthors, getAuthorById, updateAuthor, deleteAuthor };
