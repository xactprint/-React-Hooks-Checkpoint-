function Filter({
  setTitleFilter,
  setRatingFilter,
}) {
  return (
    <div className="filter">

      <input
        type="text"
        placeholder="Search by title"
        onChange={(e) =>
          setTitleFilter(e.target.value)        // mise à jour du filtre de titre
        }
      />

      < input
        type="number"
        min="0"
        max="5"
        placeholder="Minimum Rating"
        onChange={(e) =>
          setRatingFilter(Number(e.target.value))  // mise à jour du filtre de note
        }
      />

    </div >
  );
}

export default Filter;