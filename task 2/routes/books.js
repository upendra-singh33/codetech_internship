const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// GET all books
router.get('/', async (req,res)=>{
  const books = await Book.find();
  res.json(books);
});

// GET single book
router.get('/:id', async (req,res)=>{
  const book = await Book.findById(req.params.id);
  if(!book) return res.status(404).json({message:"Book not found"});
  res.json(book);
});

// CREATE book
router.post('/', async (req,res)=>{
  const book = new Book(req.body);
  await book.save();
  res.status(201).json(book);
});

// UPDATE book
router.put('/:id', async (req,res)=>{
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {new:true});
  if(!book) return res.status(404).json({message:"Book not found"});
  res.json(book);
});

// DELETE book
router.delete('/:id', async (req,res)=>{
  const book = await Book.findByIdAndDelete(req.params.id);
  if(!book) return res.status(404).json({message:"Book not found"});
  res.json({message:"Book deleted"});
});

module.exports = router;