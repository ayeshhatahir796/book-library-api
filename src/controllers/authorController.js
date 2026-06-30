const authorService = require('../services/authorService');

const createAuthor = async (req, res, next) => {
  try {
    const author = await authorService.createAuthor(req.body);
    res.status(201).json({ data: author });
  } catch (err) { next(err); }
};

const getAllAuthors = async (req, res, next) => {
  try {
    const authors = await authorService.getAllAuthors();
    res.json({ data: authors, count: authors.length });
  } catch (err) { next(err); }
};

const getAuthor = async (req, res, next) => {
  try {
    const author = await authorService.getAuthorById(req.params.id);
    res.json({ data: author });
  } catch (err) { next(err); }
};

const updateAuthor = async (req, res, next) => {
  try {
    const author = await authorService.updateAuthor(req.params.id, req.body);
    res.json({ data: author });
  } catch (err) { next(err); }
};

const deleteAuthor = async (req, res, next) => {
  try {
    await authorService.deleteAuthor(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { createAuthor, getAllAuthors, getAuthor, updateAuthor, deleteAuthor };
