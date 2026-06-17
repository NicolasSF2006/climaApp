import "./styles.css";

const SearchBar = ({ city, setCity, onSearch }) => {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form className="form-search" onSubmit={handleSubmit}>
      <label className="search-bar">
        <input
          value={city}
          onChange={(event) => setCity(event.target.value)}
          type="text"
          placeholder="Digite a cidade"
        />
        <button type="submit">
          <img src="./search.svg" alt="ícone de busca" />
        </button>
      </label>
    </form>
  );
};

export default SearchBar;
