import { useState } from "react";

function AddMovie({ addMovie }) {

    const [movie, setMovie] = useState({
        title: "",
        description: "",
        posterURL: "",
        rating: 0,
    });

    const handleChange = (e) => {
        setMovie({
            ...movie,
            [e.target.name]:
                e.target.name === "rating"
                    ? Number(e.target.value)
                    : e.target.value,
        });
    };

    const handleSubmit = () => {
        addMovie(movie);

        setMovie({
            title: "",
            description: "",
            posterURL: "",
            rating: 0,
        });
    };

    return (
        <div className="add-movie">

            <input
                name="title"
                placeholder="Title"
                value={movie.title}
                onChange={handleChange}
            />

            <input
                name="description"
                placeholder="Description"
                value={movie.description}
                onChange={handleChange}
            />

            <input
                name="posterURL"
                placeholder="Poster URL"
                value={movie.posterURL}
                onChange={handleChange}
            />

            <input
                type="number"
                name="rating"
                placeholder="Rating"
                value={movie.rating}
                onChange={handleChange}
            />

            <button onClick={handleSubmit}>
                Add Movie
            </button>

        </div>
    );
}

export default AddMovie;