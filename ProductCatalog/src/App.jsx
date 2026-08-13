import { useState } from "react";
import { useEffect } from "react";
import ProductList from "./Components/ProductList";
import SearchBar from "./Components/SearchBar";
import './App.css';

function App() {  
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [products, setProducts] = useState([]);


// fetches product
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, []);

// runs when user types in search box
 function handleSearchChange(event) {
    const query = event.target.value;
    setSearchQuery(query);
     const results = products.filter((product) =>
      product.title.toLowerCase().includes(query.toLowerCase())
    );

    setFilteredProducts(results);
  }

  return (
    <div className="app">
      <h1>Product Catalog</h1>

      <SearchBar searchQuery={searchQuery} onSearchChange={handleSearchChange} />

      {loading && <p>Loading...</p>}
      {error && <p>Failed to load products. Please try again later.</p>}
      {!loading && !error && <ProductList products={filteredProducts} />}
    </div>
  );
}

export default App;


