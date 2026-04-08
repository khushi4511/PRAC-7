import { createContext, useContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

const CartContext = createContext();

const formatPrice = (price) => "₹" + (price * 80).toLocaleString('en-IN');

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}


const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700&family=Manrope:wght@400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --brand: #1a1a2e;
    --brand-mid: #16213e;
    --accent: #e94560;
    --accent-soft: #ff6b8a;
    --surface: #f8f7f5;
    --card-bg: #ffffff;
    --text: #1a1a2e;
    --text-muted: #6b6b80;
    --border: #e8e6e1;
    --success: #22c55e;
    --radius: 12px;
    --shadow: 0 2px 16px rgba(26,26,46,0.08);
  }

  body {
    font-family: 'Manrope', sans-serif;
    background: var(--surface);
    color: var(--text);
    min-height: 100vh;
  }

  /* NAV */
  .nav {
    background: var(--brand);
    padding: 0 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .nav-logo {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
    letter-spacing: -0.5px;
  }
  .nav-logo span { color: var(--accent); }
  .nav-links { display: flex; align-items: center; gap: 1.5rem; }
  .nav-link {
    color: rgba(255,255,255,0.75);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.2s;
  }
  .nav-link:hover { color: #fff; }
  .cart-badge-btn {
    display: flex; align-items: center; gap: 0.5rem;
    background: var(--accent);
    color: #fff;
    border: none; cursor: pointer;
    padding: 0.5rem 1rem;
    border-radius: 999px;
    font-family: 'Manrope', sans-serif;
    font-size: 0.85rem; font-weight: 600;
    text-decoration: none;
    transition: background 0.2s, transform 0.15s;
  }
  .cart-badge-btn:hover { background: var(--accent-soft); transform: scale(1.03); }

  /* PAGE WRAPPER */
  .page { max-width: 1200px; margin: 0 auto; padding: 2.5rem 1.5rem; }
  .page-title {
    font-family: 'Syne', sans-serif;
    font-size: 2rem; font-weight: 700;
    margin-bottom: 0.5rem; color: var(--brand);
  }
  .page-sub { color: var(--text-muted); font-size: 0.95rem; margin-bottom: 2rem; }

  /* PRODUCT GRID */
  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1.5rem;
  }
  .product-card {
    background: var(--card-bg);
    border-radius: var(--radius);
    border: 1px solid var(--border);
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
    cursor: pointer;
    text-decoration: none; color: inherit;
    display: flex; flex-direction: column;
  }
  .product-card:hover { transform: translateY(-4px); box-shadow: var(--shadow); }
  .product-card-img {
    height: 200px; background: #f5f4f2;
    display: flex; align-items: center; justify-content: center; padding: 1.5rem;
  }
  .product-card-img img { max-height: 160px; max-width: 100%; object-fit: contain; }
  .product-card-body { padding: 1rem 1.25rem; flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
  .product-card-category {
    font-size: 0.7rem; font-weight: 600; text-transform: uppercase;
    letter-spacing: 1px; color: var(--accent);
  }
  .product-card-title {
    font-size: 0.9rem; font-weight: 600; color: var(--text);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    line-height: 1.4;
  }
  .product-card-footer { display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 1.25rem 1.25rem; margin-top: auto; }
  .product-price { font-family: 'Syne', sans-serif; font-size: 1.15rem; font-weight: 700; color: var(--brand); }
  .rating { display: flex; align-items: center; gap: 4px; font-size: 0.8rem; color: var(--text-muted); }
  .star { color: #f59e0b; font-size: 0.85rem; }

  /* BUTTONS */
  .btn {
    display: inline-flex; align-items: center; gap: 0.4rem;
    padding: 0.6rem 1.25rem; border-radius: 8px;
    font-family: 'Manrope', sans-serif; font-size: 0.88rem; font-weight: 600;
    border: none; cursor: pointer; transition: all 0.2s; text-decoration: none;
  }
  .btn-primary { background: var(--brand); color: #fff; }
  .btn-primary:hover { background: var(--brand-mid); }
  .btn-accent { background: var(--accent); color: #fff; }
  .btn-accent:hover { background: var(--accent-soft); }
  .btn-outline { background: transparent; color: var(--brand); border: 1.5px solid var(--brand); }
  .btn-outline:hover { background: var(--brand); color: #fff; }
  .btn-danger { background: #fee2e2; color: #dc2626; }
  .btn-danger:hover { background: #fecaca; }
  .btn-ghost { background: transparent; color: var(--text-muted); border: 1px solid var(--border); }
  .btn-ghost:hover { background: var(--surface); }
  .btn-full { width: 100%; justify-content: center; }
  .btn-lg { padding: 0.8rem 2rem; font-size: 1rem; border-radius: 10px; }

  /* PRODUCT DETAIL */
  .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
  @media (max-width: 700px) { .detail-grid { grid-template-columns: 1fr; } }
  .detail-img-box {
    background: var(--card-bg); border-radius: var(--radius);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    padding: 3rem; min-height: 350px;
  }
  .detail-img-box img { max-height: 280px; max-width: 100%; object-fit: contain; }
  .detail-info { display: flex; flex-direction: column; gap: 1.25rem; }
  .detail-category { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: var(--accent); }
  .detail-title { font-family: 'Syne', sans-serif; font-size: 1.6rem; font-weight: 700; color: var(--brand); line-height: 1.25; }
  .detail-price { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 700; color: var(--brand); }
  .detail-desc { color: var(--text-muted); line-height: 1.75; font-size: 0.95rem; }
  .detail-rating { display: flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1rem; background: var(--surface); border-radius: 8px; width: fit-content; }
  .qty-control { display: flex; align-items: center; gap: 0.75rem; }
  .qty-btn { width: 36px; height: 36px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--card-bg); font-size: 1.1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.15s; }
  .qty-btn:hover { border-color: var(--brand); }
  .qty-val { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; min-width: 28px; text-align: center; }

  /* CART */
  .cart-layout { display: grid; grid-template-columns: 1fr 340px; gap: 2rem; align-items: start; }
  @media (max-width: 800px) { .cart-layout { grid-template-columns: 1fr; } }
  .cart-item { display: flex; gap: 1rem; align-items: center; padding: 1.25rem; background: var(--card-bg); border-radius: var(--radius); border: 1px solid var(--border); }
  .cart-item-img { width: 80px; height: 80px; background: var(--surface); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .cart-item-img img { max-height: 65px; max-width: 65px; object-fit: contain; }
  .cart-item-info { flex: 1; }
  .cart-item-title { font-weight: 600; font-size: 0.9rem; line-height: 1.35; margin-bottom: 0.25rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .cart-item-cat { font-size: 0.72rem; color: var(--accent); font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 0.5rem; }
  .cart-item-bottom { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; }
  .cart-summary { background: var(--card-bg); border-radius: var(--radius); border: 1px solid var(--border); padding: 1.5rem; position: sticky; top: 80px; }
  .summary-row { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; font-size: 0.9rem; }
  .summary-row.total { font-family: 'Syne', sans-serif; font-size: 1.15rem; font-weight: 700; border-top: 1.5px solid var(--border); margin-top: 0.5rem; padding-top: 1rem; }
  .empty-state { text-align: center; padding: 4rem 2rem; }
  .empty-icon { font-size: 4rem; margin-bottom: 1rem; }
  .empty-title { font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem; }
  .empty-sub { color: var(--text-muted); margin-bottom: 2rem; }
  .cart-items-list { display: flex; flex-direction: column; gap: 0.75rem; }

  /* CHECKOUT */
  .checkout-grid { display: grid; grid-template-columns: 1fr 360px; gap: 2rem; align-items: start; }
  @media (max-width: 800px) { .checkout-grid { grid-template-columns: 1fr; } }
  .form-card { background: var(--card-bg); border-radius: var(--radius); border: 1px solid var(--border); padding: 1.75rem; }
  .form-section-title { font-family: 'Syne', sans-serif; font-size: 1.05rem; font-weight: 700; margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border); }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }
  .form-grid.single { grid-template-columns: 1fr; }
  .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
  .form-label { font-size: 0.8rem; font-weight: 600; color: var(--text-muted); letter-spacing: 0.3px; }
  .form-input {
    padding: 0.65rem 0.9rem; border-radius: 8px;
    border: 1.5px solid var(--border); background: var(--surface);
    font-family: 'Manrope', sans-serif; font-size: 0.9rem; color: var(--text);
    transition: border-color 0.2s;
    outline: none;
  }
  .form-input:focus { border-color: var(--brand); background: var(--card-bg); }
  .payment-options { display: flex; flex-direction: column; gap: 0.75rem; }
  .payment-option { display: flex; align-items: center; gap: 0.75rem; padding: 0.9rem 1rem; border-radius: 8px; border: 1.5px solid var(--border); cursor: pointer; transition: border-color 0.2s, background 0.2s; }
  .payment-option.selected { border-color: var(--brand); background: #f0f0f8; }
  .payment-option input[type="radio"] { accent-color: var(--brand); }
  .order-confirm { text-align: center; padding: 3rem 2rem; }
  .confirm-icon { font-size: 3.5rem; margin-bottom: 1rem; }
  .confirm-title { font-family: 'Syne', sans-serif; font-size: 1.75rem; font-weight: 700; color: var(--brand); margin-bottom: 0.5rem; }
  .confirm-sub { color: var(--text-muted); margin-bottom: 2rem; }

  /* SPINNER */
  .spinner { display: flex; justify-content: center; align-items: center; padding: 4rem; }
  .spin { width: 40px; height: 40px; border: 3px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* TOAST */
  .toast {
    position: fixed; bottom: 2rem; right: 2rem; z-index: 999;
    background: var(--brand); color: #fff;
    padding: 0.75rem 1.25rem; border-radius: 10px;
    font-size: 0.88rem; font-weight: 600;
    animation: slideIn 0.25s ease, fadeOut 0.3s ease 1.7s forwards;
    display: flex; align-items: center; gap: 0.5rem;
  }
  @keyframes slideIn { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes fadeOut { to { opacity: 0; transform: translateY(10px); } }

  /* BACK LINK */
  .back-link { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--text-muted); font-size: 0.85rem; font-weight: 500; text-decoration: none; margin-bottom: 1.5rem; transition: color 0.15s; }
  .back-link:hover { color: var(--brand); }

  /* BADGE */
  .badge { display: inline-block; padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; }
  .badge-success { background: #dcfce7; color: #166534; }

  @media (max-width: 600px) {
    .form-grid { grid-template-columns: 1fr; }
    .detail-price { font-size: 1.5rem; }
  }
`;

// Style injector
function StyleInjector() {
  useEffect(() => {
    const id = "product-app-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = globalStyles;
      document.head.appendChild(tag);
    }
  }, []);
  return null;
}


function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
  }, [onDone]);
  return <div className="toast">✓ {message}</div>;
}


function Navbar() {
  const { totalItems } = useCart();
  return (
    <nav className="nav">
      <Link to="/" className="nav-logo">
        shop<span>.</span>react
      </Link>
      <div className="nav-links">
        <Link to="/" className="nav-link">Products</Link>
        <Link to="/cart" className="cart-badge-btn">
          🛒 Cart {totalItems > 0 && <span>({totalItems})</span>}
        </Link>
      </div>
    </nav>
  );
}


function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const categories = ["all", ...new Set(products.map((p) => p.category))];
  const filtered =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  if (loading)
    return (
      <div className="spinner">
        <div className="spin" />
      </div>
    );

  return (
    <div className="page">
      <h1 className="page-title">All Products</h1>
      <p className="page-sub">{filtered.length} items available</p>

      {/* Category filter */}
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.75rem" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: "0.4rem 1rem",
              borderRadius: "999px",
              border: "1.5px solid",
              borderColor: filter === cat ? "#1a1a2e" : "#e8e6e1",
              background: filter === cat ? "#1a1a2e" : "transparent",
              color: filter === cat ? "#fff" : "#6b6b80",
              fontFamily: "Manrope, sans-serif",
              fontSize: "0.8rem", fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.18s",
              textTransform: "capitalize",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filtered.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id} className="product-card">
            <div className="product-card-img">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="product-card-body">
              <span className="product-card-category">{product.category}</span>
              <span className="product-card-title">{product.title}</span>
            </div>
            <div className="product-card-footer">
              <span className="product-price">{formatPrice(product.price)}</span>
              <span className="rating">
                <span className="star">★</span>
                {product.rating?.rate}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}


function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setToast(`${qty}× "${product.title.substring(0, 30)}..." added`);
  };

  if (loading)
    return (
      <div className="spinner">
        <div className="spin" />
      </div>
    );
  if (!product)
    return (
      <div className="page">
        <p>Product not found.</p>
      </div>
    );

  const stars = Math.round(product.rating?.rate || 0);

  return (
    <div className="page">
      <Link to="/" className="back-link">← Back to Products</Link>
      <div className="detail-grid">
        <div className="detail-img-box">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>
          <div className="detail-rating">
            <span style={{ color: "#f59e0b" }}>{"★".repeat(stars)}{"☆".repeat(5 - stars)}</span>
            <span style={{ fontSize: "0.85rem", color: "#6b6b80" }}>
              {product.rating?.rate} ({product.rating?.count} reviews)
            </span>
          </div>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-desc">{product.description}</p>

          <div className="qty-control">
            <button className="qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span className="qty-val">{qty}</span>
            <button className="qty-btn" onClick={() => setQty((q) => q + 1)}>+</button>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <button className="btn btn-accent btn-lg" onClick={handleAddToCart}>
              🛒 Add to Cart
            </button>
            <Link to="/cart" className="btn btn-outline btn-lg">View Cart</Link>
          </div>
        </div>
      </div>
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}


function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0)
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h2 className="empty-title">Your cart is empty</h2>
          <p className="empty-sub">Looks like you haven't added anything yet.</p>
          <Link to="/" className="btn btn-primary btn-lg">Browse Products</Link>
        </div>
      </div>
    );

  const shipping = totalPrice > 50 ? 0 : 4.99;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shipping + tax;

  return (
    <div className="page">
      <h1 className="page-title">Shopping Cart</h1>
      <p className="page-sub">{totalItems} item{totalItems !== 1 ? "s" : ""} in your cart</p>

      <div className="cart-layout">
        <div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1rem" }}>
            <button className="btn btn-ghost" onClick={clearCart} style={{ fontSize: "0.8rem" }}>
              Clear all
            </button>
          </div>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-img">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="cart-item-info">
                  <p className="cart-item-cat">{item.category}</p>
                  <p className="cart-item-title">{item.title}</p>
                  <div className="cart-item-bottom">
                    <div className="qty-control">
                      <button className="qty-btn" style={{ width: 28, height: 28 }} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span className="qty-val" style={{ fontSize: "0.95rem" }}>{item.quantity}</span>
                      <button className="qty-btn" style={{ width: 28, height: 28 }} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem" }}>
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button className="btn btn-danger" style={{ padding: "0.35rem 0.75rem", fontSize: "0.8rem" }} onClick={() => removeFromCart(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, marginBottom: "1.25rem", fontSize: "1.1rem" }}>Order Summary</h3>
          <div className="summary-row">
            <span style={{ color: "#6b6b80" }}>Subtotal</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="summary-row">
            <span style={{ color: "#6b6b80" }}>Shipping</span>
            {shipping === 0
              ? <span className="badge badge-success">Free</span>
              : <span>{formatPrice(shipping)}</span>
            }
          </div>
          <div className="summary-row">
            <span style={{ color: "#6b6b80" }}>Tax (8%)</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(grandTotal)}</span>
          </div>
          {totalPrice <= 50 && (
            <p style={{ fontSize: "0.78rem", color: "#6b6b80", margin: "0.75rem 0", lineHeight: 1.5 }}>
              Add {formatPrice(50 - totalPrice)} more for free shipping!
            </p>
          )}
          <button className="btn btn-accent btn-full btn-lg" style={{ marginTop: "1.25rem" }} onClick={() => navigate("/checkout")}>
            Proceed to Checkout →
          </button>
          <Link to="/" className="btn btn-ghost btn-full" style={{ marginTop: "0.5rem" }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}


function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [ordered, setOrdered] = useState(false);
  const [payment, setPayment] = useState("card");
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    address: "", city: "", zip: "", country: "",
  });
  const [errors, setErrors] = useState({});

  const grandTotal = totalPrice * 1.08 + (totalPrice > 50 ? 0 : 4.99);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email = "Valid email required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.zip.trim()) e.zip = "Required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setOrdered(true);
    clearCart();
  };

  const update = (field) => (evt) => {
    setForm((f) => ({ ...f, [field]: evt.target.value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  if (cartItems.length === 0 && !ordered) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h2 className="empty-title">Nothing to checkout</h2>
          <p className="empty-sub">Add some products to your cart first.</p>
          <Link to="/" className="btn btn-primary btn-lg">Browse Products</Link>
        </div>
      </div>
    );
  }

  if (ordered) {
    return (
      <div className="page">
        <div className="order-confirm">
          <div className="confirm-icon">🎉</div>
          <h1 className="confirm-title">Order Placed!</h1>
          <p className="confirm-sub">
            Thank you, {form.name || "valued customer"}! Your order totalling <strong>{formatPrice(grandTotal)}</strong> has been confirmed.
            A confirmation will be sent to {form.email || "your email"}.
          </p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const inp = (label, field, type = "text", placeholder = "") => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input
        className="form-input"
        type={type}
        placeholder={placeholder}
        value={form[field]}
        onChange={update(field)}
        style={errors[field] ? { borderColor: "#dc2626" } : {}}
      />
      {errors[field] && <span style={{ fontSize: "0.75rem", color: "#dc2626" }}>{errors[field]}</span>}
    </div>
  );

  return (
    <div className="page">
      <Link to="/cart" className="back-link">← Back to Cart</Link>
      <h1 className="page-title">Checkout</h1>
      <p className="page-sub">Complete your order details below</p>

      <div className="checkout-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {/* Personal Info */}
          <div className="form-card">
            <h3 className="form-section-title">Personal Information</h3>
            <div className="form-grid">
              {inp("Full Name *", "name", "text", "John Doe")}
              {inp("Phone", "phone", "tel", "+1 555 000 0000")}
            </div>
            <div className="form-grid single">
              {inp("Email Address *", "email", "email", "john@example.com")}
            </div>
          </div>

          {/* Shipping */}
          <div className="form-card">
            <h3 className="form-section-title">Shipping Address</h3>
            <div className="form-grid single">
              {inp("Street Address *", "address", "text", "123 Main Street")}
            </div>
            <div className="form-grid">
              {inp("City *", "city", "text", "New York")}
              {inp("ZIP / Postal Code *", "zip", "text", "10001")}
            </div>
            <div className="form-grid single">
              {inp("Country", "country", "text", "United States")}
            </div>
          </div>

          {/* Payment */}
          <div className="form-card">
            <h3 className="form-section-title">Payment Method</h3>
            <div className="payment-options">
              {[
                { id: "card", label: "💳 Credit / Debit Card" },
                { id: "paypal", label: "🅿 PayPal" },
                { id: "cod", label: "💵 Cash on Delivery" },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`payment-option ${payment === opt.id ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.id}
                    checked={payment === opt.id}
                    onChange={() => setPayment(opt.id)}
                  />
                  <span style={{ fontWeight: 500 }}>{opt.label}</span>
                </label>
              ))}
            </div>
            {payment === "card" && (
              <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div className="form-group">
                  <label className="form-label">Card Number</label>
                  <input className="form-input" type="text" placeholder="1234 5678 9012 3456" />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Expiry</label>
                    <input className="form-input" type="text" placeholder="MM / YY" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVV</label>
                    <input className="form-input" type="text" placeholder="123" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Review */}
        <div>
          <div className="cart-summary">
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, marginBottom: "1rem", fontSize: "1.05rem" }}>
              Order Review
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1rem" }}>
              {cartItems.map((item) => (
                <div key={item.id} style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                  <img src={item.image} alt={item.title} style={{ width: 44, height: 44, objectFit: "contain", background: "#f5f4f2", borderRadius: 6 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: "0.82rem", fontWeight: 500, lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{item.title}</p>
                    <p style={{ fontSize: "0.77rem", color: "#6b6b80" }}>×{item.quantity}</p>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: "0.88rem", whiteSpace: "nowrap" }}>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid #e8e6e1", paddingTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <div className="summary-row"><span style={{ color: "#6b6b80" }}>Subtotal</span><span>{formatPrice(totalPrice)}</span></div>
              <div className="summary-row"><span style={{ color: "#6b6b80" }}>Shipping</span>{totalPrice > 50 ? <span className="badge badge-success">Free</span> : <span>{formatPrice(4.99)}</span>}</div>
              <div className="summary-row"><span style={{ color: "#6b6b80" }}>Tax (8%)</span><span>{formatPrice(totalPrice * 0.08)}</span></div>
              <div className="summary-row total"><span>Total</span><span>{formatPrice(grandTotal)}</span></div>
            </div>
            <button className="btn btn-accent btn-full btn-lg" style={{ marginTop: "1.25rem" }} onClick={handleSubmit}>
              Place Order →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <StyleInjector />
        <Navbar />
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
