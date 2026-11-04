import React from 'react';
import { Link } from 'react-router-dom';


export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        {/* Parte Superior */}
        <div className="footer-top">
          
          {/* Marca / Redes Sociais */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-badge">S</span>
              SellAI<span style={{ color: '#6366F1' }}>.Europe</span>
            </Link>

            <p className="footer-brand-text">
              A plataforma de AI Commerce construída para a Europa.
            </p>

          </div>

          {/* Colunas de Navegação */}
          <div className="footer-nav-grid">
            
            {/* Coluna 1: Produto */}
            <div>
              <h4 className="footer-column-title">PLATAFORMA</h4>
              <ul className="footer-links">
                <li><Link to="/#produto" className="footer-link">Funcionalidades</Link></li>
                <li><Link to="/ai-creator-studio" className="footer-link">AI Creator Studio</Link></li>
                <li><Link to="/afiliados" className="footer-link">Afiliados</Link></li>
                <li><Link to="/#pagamentos" className="footer-link">Pagamentos</Link></li>
                <li><Link to="/#precos" className="footer-link">Preços</Link></li>
              </ul>
            </div>

            {/* Coluna 2: Ferramentas */}
            <div>
              <h4 className="footer-column-title">FERRAMENTAS</h4>
              <ul className="footer-links">
                <li><Link to="/pesquisa" className="footer-link">Pesquisar produtos</Link></li>
                <li><Link to="/analytics" className="footer-link">Analytics</Link></li>
                <li><Link to="/multi-idioma-ia" className="footer-link">Multi-idioma</Link></li>
                <li><Link to="/#faq" className="footer-link">Perguntas frequentes</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-column-title">CONTACTO</h4>
              <ul className="footer-links">
                <li><a href="mailto:suporte@sellai.eu" className="footer-link">suporte@sellai.eu</a></li>
              </ul>
            </div>

          </div>
        </div>

        {/* Parte Inferior */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} SellAI Europe, Lda. Feito em Portugal 🇵🇹
          </p>

        </div>

      </div>
    </footer>
  );
}