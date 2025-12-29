import { Movie } from "../model/movieModel.js";

export const addMovie = async (req, res) => {
  const { title, genre, director, releaseYear } = req.body;
  try {
    const movie = await Movie.create({
      title,
      director,
      releaseYear,
      genre,
      poster: "uploads/" + req.file.filename,
      description: req.body.description,
    });
    res.json({ message: "Movie added successfully", movie });
  } catch (err) {
    res.json({ message: "Movie not added"});
  }
};

export const getMovie = async (req, res) => {
  try {
    const movie = await Movie.find({});
    res.json(movie);
  } catch (err) {
    res.json({ message: "Movies not fetched", err });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Movie updated successfully", movie });
  } catch (err) {
    res.json({ message: "Movie not updated", err });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: "Movie deleted successfully", movie });
  } catch (err) {
    res.json({ message: "Movie not deleted", err });
  }
};
