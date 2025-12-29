import { useState } from "react";
import axios from "axios";
import "./Addmovie.css";

export default function AddMovie() {
  const API = "http://localhost:1818/api";

  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState(""); // Added description
  const [poster, setPoster] = useState(null);
  const [previewImg, setPreviewImg] = useState(
    "https://i.ibb.co/7yzf0Xf/poster-placeholder.jpg"
  );

  const resetForm = () => {
    setTitle("");
    setDirector("");
    setReleaseYear("");
    setGenre("");
    setDescription(""); // Reset description
    setPoster(null);
    setPreviewImg("https://i.ibb.co/7yzf0Xf/poster-placeholder.jpg");
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!title || !director || !releaseYear || !genre || !description) {
      alert("Please fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("director", director);
    formData.append("releaseYear", releaseYear);
    formData.append("genre", genre);
    formData.append("description", description); // Append description
    if (poster) formData.append("poster", poster);

    await axios.post(API, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    alert("Movie Added ✔");
    resetForm();
  };

  return (
    <div className="addmovie-container">
      <div className="addmovie-card">
        {/* Preview Card */}
        <div className="preview-card">
          <img src={previewImg} alt="Preview" className="preview-img" />
          <h2>{title || "Movie Title"}</h2>
          <p>{genre || "Genre"} • {releaseYear || "Year"}</p>
          <p>{director || "Director"}</p>
          <p>{description || "Description..."}</p> {/* Show description in preview */}
        </div>

        {/* Form */}
        <form className="addmovie-form" onSubmit={submit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Director"
            value={director}
            onChange={(e) => setDirector(e.target.value)}
          />
          <input
            type="number"
            placeholder="Release Year"
            value={releaseYear}
            onChange={(e) => setReleaseYear(e.target.value)}
          />
          <input
            type="text"
            placeholder="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
          <input
            type="file"
            onChange={(e) => {
              const f = e.target.files[0];
              setPoster(f);
              if (f) setPreviewImg(URL.createObjectURL(f));
            }}
          />
          <button type="submit">Save Movie</button>
        </form>
      </div>
    </div>
  );
}
