function SearchBar ({searchQuery, onSearchChange}) {
    return (
        <div>
            <input type="text" 
            placeholder="Search products..."
            value={searchQuery}
            onChange={onSearchChange}
            className="search-input"/>
        </div>
    )
}

export default SearchBar;