import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Urban Tee", price: 49, category: "tshirts", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Urban+Tee" },
  { id: 2, name: "Slim Cargo Pants", price: 89, category: "pants", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Cargo+Pants" },
  { id: 3, name: "Leather Crossbody", price: 59, category: "accessories", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Crossbody" },
  { id: 4, name: "Graphic Hoodie", price: 79, category: "hoodies", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Graphic+Hoodie" },
  { id: 5, name: "Denim Jacket", price: 120, category: "jackets", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Denim+Jacket" },
  { id: 6, name: "Chain Necklace", price: 35, category: "accessories", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Chain+Necklace" },
];

const categories = ["all", "tshirts", "hoodies", "pants", "jackets", "accessories"];

export default function Shop() {
  return (
    <div className="shop">
      <h1>Shop</h1>
      <div className="category-filters">
        {categories.map((cat) => (
          <button key={cat} className="filter-btn">
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <Link to={`/shop/${product.id}`} key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
