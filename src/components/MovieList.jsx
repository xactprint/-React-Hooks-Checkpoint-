import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <div className="movie-list"

    >
      {movies.map((movie, index) => (       // le rendu de la liste des films en utilisant la méthode map pour itérer sur le tableau movies et créer un composant MovieCard pour chaque film. Chaque MovieCard reçoit une prop movie contenant les informations du film et une prop key pour aider React à identifier chaque élément de la liste de manière unique.
        <MovieCard
          key={index}
          movie={movie}
        />
      ))}
    </div>
  );
}

export default MovieList;