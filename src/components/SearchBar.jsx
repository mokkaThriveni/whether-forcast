const SearchBar = ({ city, setCity, fetchWeather }) => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div className="flex mb-6">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown}
        className="p-2 rounded-l-md w-64 focus:outline-none"
      />
      <button
        onClick={fetchWeather}
        className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-4 rounded-r-md"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
