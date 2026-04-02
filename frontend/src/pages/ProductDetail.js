import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_URL } from "../config";
import { enrichProduct } from "../data/productCatalog";
import { getFallbackProducts } from "../data/fallbackProducts";
import { getProductImageUrl } from "../utils/imageUrl";
import { useShop } from "../context/ShopContext";
import PageBanner from "../components/PageBanner";
import ProductCard from "../components/ProductCard";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [alsoLike, setAlsoLike] = useState([]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("red");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const colors = [
    { name: "red", value: "#c41e3a" },
    { name: "blue", value: "#3498db" },
    { name: "green", value: "#27ae60" },
    { name: "pink", value: "#ff69b4" },
    { name: "black", value: "#2c3e50" },
    { name: "gold", value: "#f39c12" }
  ];

  useEffect(() => {
    setLoading(true);
    const fallbackMatch = String(id).match(/^fallback-(\d+)$/);
    if (fallbackMatch) {
      const fallback = getFallbackProducts().find((p) => p._id === id);
      if (fallback) {
        setProduct(enrichProduct(fallback));
        setError(null);
      } else {
        setProduct(null);
        setError("Product not found");
      }
      setLoading(false);
      return;
    }
    fetch(`${API_URL}/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        setProduct(enrichProduct(data));
        setError(null);
      })
      .catch(() => {
        setProduct(null);
        setError("Product not found");
      })
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!product?.category) return;

    const loadAlsoLike = async () => {
      try {
        const res = await fetch(`${API_URL}/products`);
        if (!res.ok) throw new Error("Could not load products");
        const data = await res.json();
        const list = Array.isArray(data) ? data.map((p) => enrichProduct(p)) : [];

        const related = list.filter(
          (p) => p.name !== product.name && (p.category || "") === product.category
        );
        const others = list.filter(
          (p) => p.name !== product.name && (p.category || "") !== product.category
        );

        setAlsoLike([...related, ...others].slice(0, 8));
      } catch {
        const list = getFallbackProducts().map((p) => enrichProduct(p));
        const related = list.filter(
          (p) => p.name !== product.name && (p.category || "") === product.category
        );
        const others = list.filter(
          (p) => p.name !== product.name && (p.category || "") !== product.category
        );
        setAlsoLike([...related, ...others].slice(0, 8));
      }
    };

    loadAlsoLike();
  }, [product]);

  const handleAddToCart = () => {
    const productWithOptions = {
      ...product,
      selectedSize,
      selectedColor,
      quantity
    };
    addToCart(productWithOptions, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const increaseQuantity = () => setQuantity(prev => Math.min(prev + 1, 10));
  const decreaseQuantity = () => setQuantity(prev => Math.max(prev - 1, 1));

  if (loading) {
    return (
      <div className="page product-detail-page">
        <div className="loading">
          <div className="loader"></div>
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page product-detail-page">
        <div className="error-message">
          <h2>Product not found</h2>
          <p>This product may have been removed or the link is incorrect.</p>
          <Link to="/products" className="btn btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const inWish = isInWishlist(product._id);

  return (
    <div className="page product-detail-page">
      <PageBanner
        title={product.name}
        subtitle={product.category ? product.category : "Details"}
        image={getProductImageUrl(product.image)}
      />

      <Link to="/products" className="back-link">
        ← Back to Shop
      </Link>

      <div className="product-detail">
        <div className="product-detail-image">
          <img
            src={getProductImageUrl(product.image)}
            alt={product.name}
          />
        </div>
        <div className="product-detail-info">
          {product.category && (
            <span className="detail-category">{product.category}</span>
          )}
          <h1>{product.name}</h1>
          <p className="detail-price">₹{product.price?.toLocaleString()}</p>
          {product.description && (
            <p className="detail-description">{product.description}</p>
          )}

          <div className="product-options">
            <div className="size-selector">
              <h4>Select Size</h4>
              <div className="size-options">
                {sizes.map(size => (
                  <button
                    key={size}
                    className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="color-selector">
              <h4>Select Color</h4>
              <div className="color-options">
                {colors.map(color => (
                  <button
                    key={color.name}
                    className={`color-option ${selectedColor === color.name ? 'selected' : ''}`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            <div className="quantity-selector">
              <h4>Quantity</h4>
              <div className="quantity-controls">
                <button className="quantity-btn" onClick={decreaseQuantity}>−</button>
                <span className="quantity-value">{quantity}</span>
                <button className="quantity-btn" onClick={increaseQuantity}>+</button>
              </div>
            </div>
          </div>

          <div className="product-detail-actions">
            <button
              type="button"
              className={`btn-primary-large ${addedToCart ? "added" : ""}`}
              onClick={handleAddToCart}
              disabled={addedToCart}
            >
              {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
            </button>
            <button
              type="button"
              className={`btn-outline-large ${inWish ? "added" : ""}`}
              onClick={() => toggleWishlist(product)}
            >
              {inWish ? "♥ Added" : "♡ Add to wishlist"}
            </button>
          </div>

          <div className="product-meta-info">
            <div className="meta-item">
              <span className="meta-icon">🚚</span>
              <div className="meta-text">
                <strong>Free Shipping</strong>
                On orders above ₹2000
              </div>
            </div>
            <div className="meta-item">
              <span className="meta-icon">↩️</span>
              <div className="meta-text">
                <strong>Easy Returns</strong>
                7-day return policy
              </div>
            </div>
            <div className="meta-item">
              <span className="meta-icon">✨</span>
              <div className="meta-text">
                <strong>Premium Quality</strong>
                Authentic fabrics
              </div>
            </div>
            <div className="meta-item">
              <span className="meta-icon">🎁</span>
              <div className="meta-text">
                <strong>Gift Wrapping</strong>
                Available on request
              </div>
            </div>
          </div>

          <div className="product-details-tabs">
            <div className="tab-buttons">
              <button 
                className={`tab-button ${activeTab === 'description' ? 'active' : ''}`}
                onClick={() => setActiveTab('description')}
              >
                Description
              </button>
              <button 
                className={`tab-button ${activeTab === 'details' ? 'active' : ''}`}
                onClick={() => setActiveTab('details')}
              >
                Product Details
              </button>
              <button 
                className={`tab-button ${activeTab === 'care' ? 'active' : ''}`}
                onClick={() => setActiveTab('care')}
              >
                Care Instructions
              </button>
            </div>
            
            <div className="tab-content">
              {activeTab === 'description' && (
                <div>
                  <p>{product.description || 'Elegant and sophisticated, this piece is perfect for any special occasion. Crafted with attention to detail and designed to make you stand out.'}</p>
                  <h4>Features</h4>
                  <ul>
                    <li>Premium fabric quality</li>
                    <li>Intricate design details</li>
                    <li>Perfect fit for all body types</li>
                    <li>Available in multiple sizes and colors</li>
                  </ul>
                </div>
              )}
              
              {activeTab === 'details' && (
                <div>
                  <h4>Product Information</h4>
                  <ul>
                    <li><strong>Material:</strong> Premium silk/cotton blend</li>
                    <li><strong>Origin:</strong> Handcrafted in India</li>
                    <li><strong>Fit:</strong> Regular fit</li>
                    <li><strong>Occasion:</strong> Festive, Wedding, Party</li>
                    <li><strong>Work:</strong> Embroidery, Stone work</li>
                  </ul>
                  <h4>Sizing Guide</h4>
                  <ul>
                    <li><strong>XS:</strong> Bust 32", Waist 26", Length 38"</li>
                    <li><strong>S:</strong> Bust 34", Waist 28", Length 39"</li>
                    <li><strong>M:</strong> Bust 36", Waist 30", Length 40"</li>
                    <li><strong>L:</strong> Bust 38", Waist 32", Length 41"</li>
                    <li><strong>XL:</strong> Bust 40", Waist 34", Length 42"</li>
                  </ul>
                </div>
              )}
              
              {activeTab === 'care' && (
                <div>
                  <h4>Care Instructions</h4>
                  <ul>
                    <li>Dry clean recommended</li>
                    <li>Do not bleach</li>
                    <li>Iron on medium heat</li>
                    <li>Store in a cool, dry place</li>
                    <li>Avoid direct sunlight for long periods</li>
                    <li>Handle with care to preserve embroidery</li>
                  </ul>
                  <h4>Washing Tips</h4>
                  <ul>
                    <li>For minor stains, spot clean with damp cloth</li>
                    <li>Use mild detergent if hand washing</li>
                    <li>Wash dark colors separately</li>
                    <li>Do not wring or twist the fabric</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {alsoLike.length > 0 && (
        <section className="also-like-section">
          <h2>You may also like</h2>
          <div className="products-grid also-like-grid">
            {alsoLike.map((item) => (
              <ProductCard key={String(item._id)} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetail;
