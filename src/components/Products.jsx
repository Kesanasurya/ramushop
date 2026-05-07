import { useState, useMemo } from 'react';
import products from '../data/products';
import ProductCard from './ProductCard';

const categories = [
  { key: 'all', label: 'All' },
  { key: 'fresh', label: 'Fresh' },
  { key: 'organic', label: 'Organic' },
];

export default function Products() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.desc.toLowerCase().includes(search.toLowerCase());
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [search, activeCategory]);

  return (
    <section id="products" className="products section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Our <span className="text-highlight">Products</span>
          </h2>
          <p className="section-description">
            Browse our premium selection of fresh and organic banana products.
          </p>
        </div>

        <div className="product-controls">
          <div className="search-box">
            <i className="fa-solid fa-search"></i>
            <input
              type="text"
              placeholder="Search for bananas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="category-tabs">
            {categories.map((c) => (
              <button
                key={c.key}
                className={`tab-btn${activeCategory === c.key ? ' active' : ''}`}
                onClick={() => setActiveCategory(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="products-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <i className="fa-regular fa-face-frown-open"></i>
            <h3>No products found</h3>
            <p>Try adjusting your search or category filter.</p>
          </div>
        )}
      </div>
    </section>
  );
}
