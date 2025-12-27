import { bookModel } from "../Models/bookModel.js";

export const addBook = async (req, res) => {
  try {
    const result = await bookModel.create(req.body);
    res.json({ message: "Book added successfully", result });
  } catch (err) {
    res.json({ message: "Error in adding book", err: err.message });
  }
};

export const readBooks = async (req, res) => {
  try {
    const data = await bookModel.find();
    res.json(data);
  } catch (err) {
    res.json({ message: "Error in fetching books", err: err.message });
  }
};
