import { Link } from "react-router-dom";

const featured = [
  { id: 1, name: "Urban Tee", price: 49, category: "tshirts", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Urban+Tee" },
  { id: 2, name: "Slim Cargo Pants", price: 89, category: "pants", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Cargo+Pants" },
  { id: 3, name: "Leather Crossbody", price: 59, category: "accessories", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Crossbody" },
];

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Fashion District</h1>
        <p>Unique designs. Bold statements. Wear your identity.</p>
        <Link to="/shop" className="btn-primary">Explore Collection</Link>
      </section>

      <section className="featured">
        <h2>Featured Pieces</h2>
        <div className="product-grid">
          {featured.map((product) => (
            <Link to={`/shop/${product.id}`} key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about">
        <h2>Three minds. One vision.</h2>
        <p>
          We are a designer, a graphic artist, and a developer —
          creating clothes that stand out in a world of fast fashion.
        </p>
      </section>
    </div>
  );
}
