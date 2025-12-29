import { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";

export default function Home() {
  const API = "http://localhost:1818/api";

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [viewMovie, setViewMovie] = useState(null);

  const [editMovie, setEditMovie] = useState(null);
  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [poster, setPoster] = useState(null);
  const [description, setDescription] = useState("");

  const load = async () => {
    const res = await axios.get(API);
    setMovies(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const del = async (id) => {
    await axios.delete(`${API}/${id}`);
    load();
  };

  const openEdit = (m) => {
    setEditMovie(m);
    setTitle(m.title);
    setDirector(m.director);
    setYear(m.releaseYear);
    setGenre(m.genre);
    setPoster(null);
    setDescription(m.description || "");
  };

  const saveEdit = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("director", director);
    formData.append("releaseYear", year);
    formData.append("genre", genre);
    formData.append("description", description);
    if (poster) formData.append("poster", poster);

    const id = editMovie._id || editMovie.id;
    await axios.put(`${API}/${id}`, formData);

    setEditMovie(null);
    load();
  };

  const filtered = movies.filter((m) =>
    (m.title || "").toLowerCase().includes(search.toLowerCase())
  );

  const getPoster = (poster) => {
    if (!poster) return "";
    const filename = poster.startsWith("uploads/") ? poster.replace("uploads/", "") : poster;
    return `http://localhost:1818/uploads/${filename}`;
  };

  return (
    <div className="home-container">
      {/* <h2>🎥 Movies</h2> */}

      <input
        type="text"
        className="search-box"
        placeholder="🔍 Search movie by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="movies-grid">
        {filtered.map((m) => {
          const mid = m._id || m.id;
          return (
            <div className="movie-card" key={mid}>
              <img src={getPoster(m.poster)} alt={m.title} />
              <h3>{m.title}</h3>
              <p>🎬 {m.director}</p>
              <p>📅 {m.releaseYear}</p>
              {/* <p>{m.description?.slice(0, 60)}{m.description?.length > 60 ? "..." : ""}</p> Short description */}

              <div className="buttons">
                <button className="view-btn" onClick={() => setViewMovie(m)}>View</button>
                <button className="edit-btn" onClick={() => openEdit(m)}>Edit</button>
                <button className="delete-btn" onClick={() => del(mid)}>Delete</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* View Modal */}
      {viewMovie && (
        <div className="modal-overlay" onClick={() => setViewMovie(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setViewMovie(null)}>❌</button>
            <img src={getPoster(viewMovie.poster)} alt={viewMovie.title} />
            <div className="modal-content">
              <h2>{viewMovie.title}</h2>
              <p><b>Genre:</b> {viewMovie.genre}</p>
              <p><b>Release Year:</b> {viewMovie.releaseYear}</p>
              <p><b>Description:</b> {viewMovie.description || "No description available..."}</p>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editMovie && (
        <div className="modal-overlay" onClick={() => setEditMovie(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setEditMovie(null)}>❌</button>
            <h2>Edit Movie</h2>
            
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
            <input type="text" value={director} onChange={(e) => setDirector(e.target.value)} placeholder="Director" />
            <input type="text" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Genre" />
            <input type="text" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year" />
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description"></textarea>
            <input type="file" onChange={(e) => setPoster(e.target.files[0])} />

            <button className="save-btn" onClick={saveEdit}>Save Changes</button>
          </div>
        </div>
      )}
    </div>
  );
}
