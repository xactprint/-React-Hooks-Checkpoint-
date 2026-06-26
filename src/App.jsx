import { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";

function App() {

  const [movies, setMovies] = useState([              // le state qui contient la liste des films
    {
      title: "Inception",
      description: "A mind-bending thriller",
      posterURL:
        "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg",
      rating: 5,
    },
    {
      title: "Breaking Bad",
      description: "Best TV Show",
      posterURL:
        "https://m.media-amazon.com/images/I/91sH2JlI2IS._AC_UL320_.jpg",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "Science Fiction",
      posterURL:
        "https://m.media-amazon.com/images/I/9128z0AFkCL._AC_UL320_.jpg",
      rating: 4,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");       // le state qui contient le filtre de titre
  const [ratingFilter, setRatingFilter] = useState(0);      // le state qui contient le filtre de note

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const filteredMovies = movies.filter(                     // le tableau filtré en fonction du titre et de la note
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <div className="App">

      <h1>Movie App</h1>

      <Filter
        setTitleFilter={setTitleFilter}                     // on passe les fonctions de mise à jour des filtres en props
        setRatingFilter={setRatingFilter}                   // on passe les fonctions de mise à jour des filtres en props
      />

      <AddMovie addMovie={addMovie} />

      <MovieList movies={filteredMovies} />

    </div>
  );
}

export default App;