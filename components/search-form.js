export default function SearchForm({ defaultValue = "" }) {
  return (
    <form className="search-form" role="search" action="/search" method="get">
      <label className="visually-hidden" htmlFor="site-search">
        Search guides and articles
      </label>
      <input
        id="site-search"
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search tasks, errors, or settings"
        autoComplete="off"
        enterKeyHint="search"
      />
      <button className="button" type="submit">
        Search
      </button>
    </form>
  );
}
