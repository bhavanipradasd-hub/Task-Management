function FilterButtons({ filter, setFilter }) {
  const filters = ["all", "pending", "completed"];

  return (
    <div className="filter-buttons">
      {filters.map((item) => (
        <button
          key={item}
          className={filter === item ? "active" : ""}
          onClick={() => setFilter(item)}
        >
          {item.charAt(0).toUpperCase() + item.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;