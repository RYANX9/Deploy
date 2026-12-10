export default function SearchForm({ compact = false, defaultValue = "" }) {
  return (
    <form className={`search-form${compact ? " search-form-compact" : ""}`} action="/search" method="get" role="search">
      <label className="visually-hidden" htmlFor={compact ? "site-search-compact" : "site-search-home"}>Search guides, articles, and topics</label>
      <input
        id={compact ? "site-search-compact" : "site-search-home"}
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search Vercel guides, tasks, and questions…"
        autoComplete="off"
      />
      <button type="submit" aria-label="Search">Search</button>
    </form>
  );
}
