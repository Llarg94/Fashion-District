import { useParams, Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

const allProducts = [
  { id: 1, name: "Urban Tee", price: 49, category: "tshirts", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Urban+Tee", description: "Bold graphic tee with a streetwear edge. 100% organic cotton." },
  { id: 2, name: "Slim Cargo Pants", price: 89, category: "pants", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Cargo+Pants", description: "Slim-fit cargo pants with premium stitching and multiple pockets." },
  { id: 3, name: "Leather Crossbody", price: 59, category: "accessories", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Crossbody", description: "Handcrafted leather crossbody bag with adjustable strap." },
  { id: 4, name: "Graphic Hoodie", price: 79, category: "hoodies", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Graphic+Hoodie", description: "Oversized hoodie with custom screen-printed graphic." },
  { id: 5, name: "Denim Jacket", price: 120, category: "jackets", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Denim+Jacket", description: "Classic denim jacket with a modern twist." },
  { id: 6, name: "Chain Necklace", price: 35, category: "accessories", image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Chain+Necklace", description: "Sterling silver chain necklace with minimalist pendant." },
];

export default function Product() {
  const { id } = useParams();
  const addItem = useCartStore((s) => s.addItem);
  const product = allProducts.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="not-found">
        <h1>Product not found</h1>
        <Link to="/shop">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="product-page">
      <div className="product-images">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-details">
        <h1>{product.name}</h1>
        <p className="price">${product.price}</p>
        <p className="category">{product.category}</p>
        <p className="description">{product.description}</p>
        <button className="btn-primary" onClick={() => addItem(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
