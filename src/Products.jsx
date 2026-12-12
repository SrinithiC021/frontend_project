import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from './api';
import Card from './Card';
import './Products.css';

function Products() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState(() =>
    localStorage.getItem('token') ? 'loading' : 'signed-out',
  );
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem('token');

    if (!token) {
      return () => controller.abort();
    }

    async function loadProducts() {
      try {
        const response = await fetch(`${API_BASE_URL}/products?maxlimit=20`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });

        if (response.status === 401) {
          localStorage.removeItem('token');
          setStatus('signed-out');
          return;
        }

        if (!response.ok) {
          throw new Error(
            response.status === 429
              ? 'Too many requests. Please wait a moment and try again.'
              : 'We could not load the marketplace. Please try again.',
          );
        }

        const result = await response.json();

        if (!Array.isArray(result)) {
          throw new Error('The marketplace returned an unexpected response.');
        }

        setProducts(result);
        setStatus(result.length ? 'ready' : 'empty');
      } catch (requestError) {
        if (requestError.name === 'AbortError') return;

        setError(
          requestError instanceof TypeError
            ? 'We could not reach the store. Check your connection and try again.'
            : requestError.message,
        );
        setStatus('error');
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  return (
    <main className="products-page">
      <header className="products-heading">
        <p className="products-eyebrow">The marketplace</p>
        <h1>Find something lovely.</h1>
        <p>Thoughtful finds from the people who make and sell them.</p>
      </header>

      {status === 'loading' && (
        <p className="products-message" role="status">Finding the latest products…</p>
      )}

      {status === 'signed-out' && (
        <section className="products-message products-message-card">
          <h2>Sign in to explore the marketplace</h2>
          <p>Your account keeps your shopping experience secure.</p>
          <Link className="products-action" to="/support">Sign in</Link>
        </section>
      )}

      {status === 'error' && (
        <p className="products-message products-error" role="alert">{error}</p>
      )}

      {status === 'empty' && (
        <p className="products-message">No products yet. Check back soon for new finds.</p>
      )}

      {status === 'ready' && (
        <section aria-label="Available products" className="products-grid">
          {products.map((product) => (
            <Card
              key={product._id ?? product.title}
              image={product.image}
              title={product.title}
              price={product.price}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default Products;
