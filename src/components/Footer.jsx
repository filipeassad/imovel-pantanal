import React from 'react';
import { Send } from 'lucide-react';
import logoImg from '../assets/img/logo.png';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-info">
                        <div className="navbar-logo">
                            <img src={logoImg} alt="Logo Imóveis Pantanal" className="logo-image" />
                            <span>Imóveis Pantanal</span>
                        </div>
                        <p>Conectando pessoas aos seus futuros lares desde 2010. Qualidade, confiança e transparência em cada transação.</p>
                    </div>

                    <div className="footer-links">
                        <h4>Links Rápidos</h4>
                        <ul>
                            <li><a href="#">Anunciar Imóvel</a></li>
                            <li><a href="#">Corretores em Destaque</a></li>
                            <li><a href="#">Últimas Notícias</a></li>
                            <li><a href="#">Calculadora de Financiamento</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Suporte</h4>
                        <ul>
                            <li><a href="#">Central de Ajuda</a></li>
                            <li><a href="#">Política de Privacidade</a></li>
                            <li><a href="#">Termos de Serviço</a></li>
                            <li><a href="#">Fale Conosco</a></li>
                        </ul>
                    </div>

                    <div className="newsletter">
                        <h4>Newsletter</h4>
                        <p>Receba os últimos alertas de imóveis direto no seu e-mail.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="E-mail" required />
                            <button type="submit" className="btn-icon">
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Imóveis Pantanal. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
