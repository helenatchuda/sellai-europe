import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { SEARCH_RESULTS_PER_PAGE } from '../../utils/config';
import './ProductSearchPage.css';

const formatPrice = (price) => new Intl.NumberFormat('pt-PT', {
  style: 'currency',
  currency: 'USD',
}).format(price);

function ProductCard({ product }) {
  return (
    <article className="product-search__card">
      <img
        className="product-search__image"
        src={product.thumbnail}
        alt={product.title}
        loading="lazy"
      />
      <div className="product-search__card-content">
        <span className="product-search__category">{product.category}</span>
        <h2 className="product-search__product-title">{product.title}</h2>
        <p className="product-search__description">{product.description}</p>
        <div className="product-search__product-meta">
          <strong>{formatPrice(product.price)}</strong>
          <span aria-label={`Avaliação ${product.rating} de 5`}>★ {product.rating}</span>
        </div>
      </div>
    </article>
  );
}

export default function ProductSearchPage({ products, status, error, onSearch }) {
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(SEARCH_RESULTS_PER_PAGE);

  const handleSubmit = (event) => {
    event.preventDefault();
    const searchTerm = query.trim();
    if (!searchTerm) return;
    setVisibleCount(SEARCH_RESULTS_PER_PAGE);
    onSearch(searchTerm);
  };

  const visibleProducts = products.slice(0, visibleCount);

  return (
    <main className="product-search">
      <header className="product-search__header">
        <Link className="product-search__back-link" to="/">
          <ArrowLeft size={16} aria-hidden="true" /> Voltar ao início
        </Link>
        <span className="product-search__brand">SellAI Europe</span>
      </header>

      <section className="product-search__content" aria-labelledby="product-search-title">
        <p className="product-search__eyebrow">Catálogo de produtos</p>
        <h1 id="product-search-title" className="product-search__title">Encontra o teu próximo produto.</h1>
        <p className="product-search__intro">Pesquisa produtos e explora os resultados disponíveis.</p>

        <form className="product-search__form" onSubmit={handleSubmit} role="search">
          <label className="product-search__label" htmlFor="product-query">Pesquisar produtos</label>
          <div className="product-search__input-wrap">
            <Search size={19} aria-hidden="true" />
            <input
              id="product-query"
              className="product-search__input"
              type="search"
              placeholder="Ex.: perfume, portátil, decoração..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              required
            />
            <button className="product-search__submit" type="submit" disabled={status === 'loading'}>
              Pesquisar
            </button>
          </div>
        </form>

        {status === 'loading' && (
          <div className="product-search__status" role="status" aria-live="polite">
            <span className="product-search__spinner" aria-hidden="true" />
            A pesquisar produtos...
          </div>
        )}
        {status === 'error' && <p className="product-search__message product-search__message--error" role="alert">{error}</p>}
        {status === 'success' && products.length === 0 && (
          <p className="product-search__message" role="status">Nada encontrado.</p>
        )}

        {status === 'success' && products.length > 0 && (
          <section className="product-search__results" aria-live="polite" aria-label="Resultados da pesquisa">
            <div className="product-search__results-heading">
              <h2>Resultados</h2>
              <span>{products.length} encontrados</span>
            </div>
            <div className="product-search__grid">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
            {visibleCount < products.length && (
              <button
                className="product-search__more"
                type="button"
                onClick={() => setVisibleCount((count) => count + SEARCH_RESULTS_PER_PAGE)}
              >
                Mostrar mais
              </button>
            )}
          </section>
        )}
      </section>
    </main>
  );
}