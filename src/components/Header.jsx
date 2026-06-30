import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

export default function Header() {
  const itemCount = useCartStore((s) => s.getItemCount());

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          Fashion District
        </Link>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/cart" className="cart-link">
            Cart ({itemCount})
          </Link>
          <Link to="/login">Login</Link>
        </nav>
      </div>
    </header>
  );
}
