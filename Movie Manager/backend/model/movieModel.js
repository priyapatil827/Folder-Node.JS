import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    director: { type: String, required: true },
    releaseYear: { type: Number, required: true },
    genre: { type: String, required: true },
    poster: { type: String, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

export const Movie = mongoose.model("movies", movieSchema);
