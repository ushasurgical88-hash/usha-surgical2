import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import storeFront from './assets/store-front.jpg';
import storeInside from './assets/store-inside.jpg';
import equipmentDisplay from './assets/equipment-display.jpg';

const ACCESS_CODE = 'USHA6289';
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';
const PHONE_DISPLAY = '+91 6289 531 495';
const PHONE_LINK = '916289531495';
const MAP_LINK = 'https://maps.google.com/?q=Usha+Surgical+Masjid+More+Barasat+Road+Barrackpore+West+Bengal';
const WHATSAPP_LINK = `https://wa.me/${PHONE_LINK}`;

const defaultProducts = [
  {
    id: 'oxygen-concentrator',
    name: 'Oxygen Concentrator',
    category: 'Respiratory',
    price: '₹42,000',
    stock: 6,
    badge: 'Popular',
    shortText: 'Reliable home oxygen support for daily use.',
    description:
      'Our oxygen concentrator range is suitable for home healthcare support with smooth airflow, practical controls and dependable service guidance from our store team.',
    features: ['Available capacities: 5L and 10L', 'Best for home healthcare use', 'Service guidance available', 'Easy to operate'],
    options: { Capacity: ['5L', '10L'] },
    images: [equipmentDisplay, storeInside],
  },
  {
    id: 'wheelchair',
    name: 'Wheelchair',
    category: 'Mobility',
    price: '₹7,500',
    stock: 10,
    badge: 'Trusted',
    shortText: 'Comfortable folding wheelchair for daily mobility.',
    description:
      'Strong build quality, foldable design and smooth movement make this wheelchair practical for home use, patient support and everyday mobility needs.',
    features: ['Foldable frame', 'Comfort seat', 'Daily use friendly', 'Store support available'],
    options: { Size: ['Small', 'Medium', 'Large'] },
    images: [equipmentDisplay, storeFront],
  },
  {
    id: 'hospital-bed',
    name: 'Hospital Bed',
    category: 'Hospital Furniture',
    price: '₹28,000',
    stock: 3,
    badge: 'Premium',
    shortText: 'Strong hospital bed for home care and patient support.',
    description:
      'A practical hospital bed with support rails and comfortable structure, suitable for patient recovery and long-duration home care.',
    features: ['Patient support rails', 'Suitable for home care', 'Strong frame', 'Easy maintenance'],
    options: { Type: ['Manual', 'Semi Fowler'] },
    images: [equipmentDisplay, storeInside],
  },
  {
    id: 'knee-support',
    name: 'Knee Support',
    category: 'Orthopaedic',
    price: '₹850',
    stock: 25,
    badge: 'Daily Use',
    shortText: 'Comfortable orthopaedic knee support with proper fit.',
    description:
      'Designed for support, comfort and everyday wear, this knee support is suitable for orthopaedic assistance and general mobility stability.',
    features: ['Breathable fit', 'Comfort support', 'Daily wear', 'Multiple sizes'],
    options: { Size: ['Small', 'Medium', 'Large'] },
    images: [storeInside, storeFront],
  },
];

const defaultReviews = [
  { id: 1, name: 'Raj Kumar', text: 'Very helpful store. Genuine products and polite guidance.' },
  { id: 2, name: 'Soma Das', text: 'Good medical equipment collection and fast response on call.' },
  { id: 3, name: 'Arindam Paul', text: 'Trusted local store for wheelchairs and home healthcare products.' },
];

function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function Layout({ children, cartCount, onTriggerAdmin }) {
  const location = useLocation();

  useEffect(() => {
    const handler = (event) => {
      if (event.altKey && event.shiftKey && event.key.toLowerCase() === 'u') {
        event.preventDefault();
        onTriggerAdmin();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onTriggerAdmin]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <div className="top-strip">💚 Trusted medical store for surgical, orthopaedic and home healthcare products.</div>
      <header className="header">
        <button className="brand" onClick={onTriggerAdmin} title="USHA SURGICAL">
          <span className="brand-badge">U</span>
          <span>
            <strong>USHA SURGICAL</strong>
            <small>Trusted Medical Store</small>
          </span>
        </button>
        <nav className="nav">
          <NavLink to="/">🏠 Home</NavLink>
          <NavLink to="/shop">🛒 Shop</NavLink>
          <NavLink to="/location">📍 Location</NavLink>
          <NavLink to="/contact">📞 Contact</NavLink>
        </nav>
        <div className="header-actions">
          <a href={`tel:${PHONE_LINK}`} className="phone-link">📞 {PHONE_DISPLAY}</a>
          <Link to="/cart" className="cart-btn">🧾 Cart {cartCount}</Link>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div>
          <strong>USHA SURGICAL</strong>
          <p>Masjid More, Barasat Road, Barrackpore, West Bengal</p>
        </div>
        <div className="footer-links">
          <a href={`tel:${PHONE_LINK}`}>📞 Call Now</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">💬 WhatsApp</a>
          <a href={MAP_LINK} target="_blank" rel="noreferrer">📍 Open in Maps</a>
        </div>
      </footer>
    </div>
  );
}

function HomePage({ products, reviews }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Serving Barrackpore & West Bengal</p>
          <h1>We are a trusted medical store for quality surgical and home healthcare products.</h1>
          <p>
            USHA SURGICAL provides orthopaedic appliances, hospital beds, wheelchairs, oxygen concentrators,
            mobility aids and essential healthcare products with reliable local support.
          </p>
          <div className="cta-row">
            <Link to="/shop" className="primary-btn">🛍️ Shop Products</Link>
            <Link to="/location" className="secondary-btn">📍 View Store Location</Link>
          </div>
          <div className="stats-grid">
            <article><strong>🏥 Trusted Store</strong><span>Local medical supply partner</span></article>
            <article><strong>🛏️ Home Care</strong><span>Products for rent and purchase</span></article>
            <article><strong>📞 Fast Support</strong><span>Call and WhatsApp assistance</span></article>
          </div>
        </div>
        <div className="hero-image-card">
          <img src={storeFront} alt="USHA SURGICAL store front" />
        </div>
      </section>

      <section className="section">
        <h2>📸 Real photos of USHA SURGICAL</h2>
        <div className="photo-grid">
          <img src={storeFront} alt="Store front" />
          <img src={storeInside} alt="Store inside" />
          <img src={equipmentDisplay} alt="Equipment display" />
        </div>
      </section>

      <section className="section">
        <h2>🔥 Featured products</h2>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="location-highlight">
          <div className="location-copy">
            <span className="pill">📍 Visit Our Store</span>
            <h2>Find USHA SURGICAL easily at Masjid More, Barasat Road, Barrackpore.</h2>
            <p>Visit our physical store to see wheelchairs, hospital beds, orthopaedic supports, oxygen concentrators and daily healthcare products in person. Customers can call before visiting for product availability and guidance.</p>
            <div className="location-points">
              <article><strong>🧭 Easy landmark</strong><span>Masjid More, Barasat Road, Barrackpore, West Bengal</span></article>
              <article><strong>📞 Quick help</strong><span>Call or WhatsApp us for stock confirmation and product guidance.</span></article>
              <article><strong>🏪 Real local store</strong><span>See actual store photos, product display and trusted local support.</span></article>
            </div>
            <div className="cta-row">
              <Link to="/location" className="primary-btn">📍 View Full Location</Link>
              <a href={MAP_LINK} target="_blank" rel="noreferrer" className="secondary-btn">🗺️ Open in Google Maps</a>
            </div>
          </div>
          <div className="location-visual">
            <img src={storeFront} alt="USHA SURGICAL Barrackpore location" />
            <div className="mini-map-card">
              <iframe
                title="USHA SURGICAL mini location map"
                className="map-frame compact"
                src="https://www.google.com/maps?q=Masjid%20More%20Barasat%20Road%20Barrackpore%20West%20Bengal&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head section-head-stack">
          <div>
            <h2>⭐ What customers say</h2>
            <p className="section-subtext">Real feedback placed directly on the home page so visitors can see trust and confidence immediately.</p>
          </div>
          <Link to="/contact" className="secondary-btn">📞 Contact Store</Link>
        </div>
        <div className="reviews-grid">
          {reviews.slice(0, 6).map((review) => (
            <article key={review.id} className="review-card">
              <div className="stars">★★★★★</div>
              <strong>{review.name}</strong>
              <p>{review.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.images[0]} alt={product.name} />
      <div className="product-card-body">
        <span className="pill">{product.badge}</span>
        <h3>{product.name}</h3>
        <p>{product.shortText}</p>
        <div className="card-meta">
          <strong>{product.price}</strong>
          <small>{product.category}</small>
        </div>
        <Link to={`/product/${product.id}`} className="primary-btn full-width">View Details</Link>
      </div>
    </article>
  );
}

function ShopPage({ products }) {
  const [query, setQuery] = useState('');
  const filtered = products.filter((product) =>
    `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="section">
      <div className="section-head">
        <h2>🛒 Shop Products</h2>
        <input
          className="search-input"
          placeholder="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="product-grid">
        {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}

function ProductDetailPage({ products, onAddToCart }) {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);
  const [selectedImage, setSelectedImage] = useState(0);

  const initialOptions = useMemo(() => {
    if (!product) return {};
    return Object.fromEntries(Object.entries(product.options).map(([key, vals]) => [key, vals[0]]));
  }, [product]);
  const [selectedOptions, setSelectedOptions] = useState(initialOptions);

  useEffect(() => {
    setSelectedImage(0);
    setSelectedOptions(initialOptions);
  }, [initialOptions]);

  if (!product) {
    return <section className="section"><h2>Product not found.</h2></section>;
  }

  return (
    <section className="section">
      <div className="detail-layout">
        <div className="detail-gallery">
          <img className="detail-main-image" src={product.images[selectedImage]} alt={product.name} />
          <div className="thumb-row">
            {product.images.map((image, index) => (
              <button key={index} className={index === selectedImage ? 'thumb active' : 'thumb'} onClick={() => setSelectedImage(index)}>
                <img src={image} alt={`${product.name} ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>
        <div className="detail-copy">
          <span className="pill">{product.badge}</span>
          <h1>{product.name}</h1>
          <p className="price-line">{product.price}</p>
          <p>{product.description}</p>
          <ul className="feature-list">
            {product.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          {Object.entries(product.options).map(([label, values]) => (
            <div key={label} className="option-group">
              <strong>{label}</strong>
              <div className="option-row">
                {values.map((value) => (
                  <button
                    key={value}
                    className={selectedOptions[label] === value ? 'option-chip active' : 'option-chip'}
                    onClick={() => setSelectedOptions((prev) => ({ ...prev, [label]: value }))}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="cta-row">
            <button className="primary-btn" onClick={() => onAddToCart(product, selectedOptions)}>➕ Add to Cart</button>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="secondary-btn">💬 Ask on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewsPage({ reviews }) {
  return (
    <section className="section">
      <h2>⭐ Customer Reviews</h2>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <article key={review.id} className="review-card">
            <strong>{review.name}</strong>
            <p>{review.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function LocationPage() {
  return (
    <section className="section">
      <h2>📍 Store Location</h2>
      <div className="location-box">
        <div>
          <span className="pill">Easy to Find</span>
          <p><strong>USHA SURGICAL</strong></p>
          <p>Masjid More, Barasat Road, Barrackpore, West Bengal</p>
          <p className="section-subtext">Customers can visit our store to check healthcare products in person, discuss needs directly and get guidance before purchase.</p>
          <div className="location-points">
            <article><strong>🏪 In-store confidence</strong><span>Real shop location with actual product display and customer support.</span></article>
            <article><strong>🚗 Easy visit</strong><span>Simple landmark-based location for nearby customers in Barrackpore and surrounding areas.</span></article>
            <article><strong>📲 Quick contact</strong><span>Call or WhatsApp before visiting to ask about stock, sizes and product availability.</span></article>
          </div>
          <div className="cta-row">
            <a className="primary-btn" href={MAP_LINK} target="_blank" rel="noreferrer">🗺️ Open in Google Maps</a>
            <a className="secondary-btn" href={`tel:${PHONE_LINK}`}>📞 Call Store</a>
          </div>
        </div>
        <iframe
          title="USHA SURGICAL location"
          className="map-frame"
          src="https://www.google.com/maps?q=Masjid%20More%20Barasat%20Road%20Barrackpore%20West%20Bengal&z=15&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="section">
      <h2>📞 Contact Us</h2>
      <div className="contact-box">
        <p><strong>Phone:</strong> {PHONE_DISPLAY}</p>
        <p><strong>WhatsApp:</strong> {PHONE_DISPLAY}</p>
        <p><strong>Address:</strong> Masjid More, Barasat Road, Barrackpore, West Bengal</p>
        <div className="cta-row">
          <a className="primary-btn" href={`tel:${PHONE_LINK}`}>📞 Call Now</a>
          <a className="secondary-btn" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">💬 WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

function CartPage({ cart, onRemove }) {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  return (
    <section className="section">
      <h2>🧾 Cart</h2>
      {cart.length === 0 ? <p>Your cart is empty.</p> : (
        <div className="cart-list">
          {cart.map((item) => (
            <article key={`${item.id}-${JSON.stringify(item.selectedOptions)}`} className="cart-item">
              <div>
                <strong>{item.name}</strong>
                <p>{Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(' | ')}</p>
                <small>Qty: {item.qty}</small>
              </div>
              <button className="secondary-btn" onClick={() => onRemove(item)}>Remove</button>
            </article>
          ))}
          <p><strong>Total Items:</strong> {totalItems}</p>
        </div>
      )}
    </section>
  );
}

function AdminLoginPage({ onLogin }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      onLogin();
      navigate('/admin/dashboard');
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <section className="section narrow">
      <h2>🔐 Admin Login</h2>
      <form className="admin-form" onSubmit={submit}>
        <input value={user} onChange={(e) => setUser(e.target.value)} placeholder="Username" />
        <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Password" />
        {error && <p className="error-text">{error}</p>}
        <button className="primary-btn" type="submit">Login</button>
      </form>
    </section>
  );
}

function AdminDashboard({ products, setProducts, reviews, setReviews, isAdmin, onLogout }) {
  const navigate = useNavigate();
  const emptyProduct = {
    name: '', category: '', price: '', stock: 0, badge: '', shortText: '', description: '', featuresText: '', optionLabel: 'Size', optionValues: 'Small, Medium, Large', imageSet: 'storefront'
  };
  const [form, setForm] = useState(emptyProduct);
  const [reviewForm, setReviewForm] = useState({ name: '', text: '' });

  useEffect(() => {
    if (!isAdmin) navigate('/');
  }, [isAdmin, navigate]);

  const imageChoices = {
    storefront: [storeFront, storeInside],
    inside: [storeInside, equipmentDisplay],
    equipment: [equipmentDisplay, storeFront],
  };

  const addProduct = (e) => {
    e.preventDefault();
    const slug = form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (!slug) return;
    const newProduct = {
      id: `${slug}-${Date.now()}`,
      name: form.name,
      category: form.category,
      price: form.price,
      stock: Number(form.stock),
      badge: form.badge,
      shortText: form.shortText,
      description: form.description,
      features: form.featuresText.split(',').map((x) => x.trim()).filter(Boolean),
      options: { [form.optionLabel]: form.optionValues.split(',').map((x) => x.trim()).filter(Boolean) },
      images: imageChoices[form.imageSet],
    };
    setProducts((prev) => [newProduct, ...prev]);
    setForm(emptyProduct);
  };

  const addReview = (e) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.text) return;
    setReviews((prev) => [{ id: Date.now(), ...reviewForm }, ...prev]);
    setReviewForm({ name: '', text: '' });
  };

  const deleteProduct = (id) => setProducts((prev) => prev.filter((item) => item.id !== id));

  return (
    <section className="section admin-panel">
      <div className="section-head">
        <h2>⚙️ Secure Admin Dashboard</h2>
        <button className="secondary-btn" onClick={onLogout}>Logout</button>
      </div>
      <div className="admin-grid">
        <form className="admin-form" onSubmit={addProduct}>
          <h3>Add Product</h3>
          <input placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          <input placeholder="Badge" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} />
          <textarea placeholder="Short product text" value={form.shortText} onChange={(e) => setForm({ ...form, shortText: e.target.value })} />
          <textarea placeholder="Detailed product description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input placeholder="Features separated by commas" value={form.featuresText} onChange={(e) => setForm({ ...form, featuresText: e.target.value })} />
          <input placeholder="Option label (Size / Capacity / Type)" value={form.optionLabel} onChange={(e) => setForm({ ...form, optionLabel: e.target.value })} />
          <input placeholder="Options separated by commas" value={form.optionValues} onChange={(e) => setForm({ ...form, optionValues: e.target.value })} />
          <select value={form.imageSet} onChange={(e) => setForm({ ...form, imageSet: e.target.value })}>
            <option value="storefront">Storefront photos</option>
            <option value="inside">Store inside photos</option>
            <option value="equipment">Equipment photos</option>
          </select>
          <button className="primary-btn" type="submit">Save Product</button>
        </form>

        <form className="admin-form" onSubmit={addReview}>
          <h3>Add Review</h3>
          <input placeholder="Customer name" value={reviewForm.name} onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })} />
          <textarea placeholder="Review text" value={reviewForm.text} onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })} />
          <button className="primary-btn" type="submit">Save Review</button>
          <div className="summary-box">
            <p><strong>Total Products:</strong> {products.length}</p>
            <p><strong>Total Reviews:</strong> {reviews.length}</p>
            <p><strong>Store Contact:</strong> {PHONE_DISPLAY}</p>
          </div>
        </form>
      </div>
      <div className="admin-list">
        <h3>Current Products</h3>
        {products.map((product) => (
          <article key={product.id} className="cart-item">
            <div>
              <strong>{product.name}</strong>
              <p>{product.category} • {product.price}</p>
            </div>
            <button className="secondary-btn" onClick={() => deleteProduct(product.id)}>Delete</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [products, setProducts] = usePersistentState('usha_products_v3', defaultProducts);
  const [reviews, setReviews] = usePersistentState('usha_reviews_v3', defaultReviews);
  const [cart, setCart] = usePersistentState('usha_cart_v3', []);
  const [isAdmin, setIsAdmin] = usePersistentState('usha_admin_v3', false);
  const navigate = useNavigate();

  const triggerAdmin = () => {
    const code = window.prompt('Enter secure access code');
    if (code === ACCESS_CODE) {
      navigate('/admin/login');
    }
  };

  const addToCart = (product, selectedOptions) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
      );
      if (existing) {
        return prev.map((item) => item === existing ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id: product.id, name: product.name, selectedOptions, qty: 1 }];
    });
    navigate('/cart');
  };

  const removeFromCart = (target) => {
    setCart((prev) => prev.filter((item) => !(item.id === target.id && JSON.stringify(item.selectedOptions) === JSON.stringify(target.selectedOptions))));
  };

  return (
    <Layout cartCount={cart.reduce((sum, item) => sum + item.qty, 0)} onTriggerAdmin={triggerAdmin}>
      <Routes>
        <Route path="/" element={<HomePage products={products} reviews={reviews} />} />
        <Route path="/shop" element={<ShopPage products={products} />} />
        <Route path="/product/:id" element={<ProductDetailPage products={products} onAddToCart={addToCart} />} />
        <Route path="/location" element={<LocationPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage cart={cart} onRemove={removeFromCart} />} />
        <Route path="/admin/login" element={<AdminLoginPage onLogin={() => setIsAdmin(true)} />} />
        <Route path="/admin/dashboard" element={<AdminDashboard products={products} setProducts={setProducts} reviews={reviews} setReviews={setReviews} isAdmin={isAdmin} onLogout={() => { setIsAdmin(false); navigate('/'); }} />} />
        <Route path="*" element={<HomePage products={products} reviews={reviews} />} />
      </Routes>
    </Layout>
  );
}
