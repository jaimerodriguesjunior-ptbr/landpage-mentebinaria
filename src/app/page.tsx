"use client";

import React, { useState, useEffect, useRef } from "react";
import marketTreeStyles from "@/components/market-tree.module.css";
import { MarketTree } from "@/components/market-tree";
import { BusinessStreet } from "@/components/business-street";
import { OpenAppsPartners } from "@/components/open-apps-partners";
import { ContactFinale } from "@/components/contact-finale";
import { MatrixCursor } from "@/components/matrix-cursor";
import { motion } from "framer-motion";
import { 
  ArrowRight,
  Zap,
  LayoutDashboard,
  Glasses,
  Gift
} from "lucide-react";
import { otherProducts } from "@/content/landing-data";

export default function HubPage() {
  const showSpecialistSoftware = false;
  const [selectedBusiness, setSelectedBusiness] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const showcaseRef = useRef<HTMLDivElement>(null);

  const scrollShowcase = (direction: number) => {
    showcaseRef.current?.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>(".scroll-reveal"));
    const revealInView = () => {
      const thresholdY = window.innerHeight * 0.96;
      for (const element of revealElements) {
        if (element.getBoundingClientRect().top < thresholdY) {
          element.classList.add("is-visible");
        }
      }
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealElements.forEach((element) => observer.observe(element));
    revealInView();

    const handlePageShow = () => {
      revealInView();
      document.querySelectorAll<HTMLVideoElement>("video[autoplay]").forEach((video) => {
        if (video.paused) {
          video.play().catch(() => {});
        }
      });
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => {
      observer.disconnect();
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);

  return (
    <div className="landing-wrapper">
      <MatrixCursor />

      <header className="header-nav">
        <div className="nav-container">
          <a href="#inicio" aria-label="Voltar ao início" onClick={() => setMobileMenuOpen(false)}>
            <img src="/mentebinaria.png" alt="Mente Binária" className="company-logo" />
          </a>
          <nav className={`main-nav ${mobileMenuOpen ? "is-open" : ""}`}>
            <a href="#inicio" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Início</a>
            {showSpecialistSoftware && (
              <a href="#solucoes" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Ecossistema</a>
            )}
            <a href="#rua-sistemas" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Sistemas</a>
            <a href="#mapa-nichos" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Nichos</a>
            <a href="#apps-parcerias" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Apps &amp; Parcerias</a>
            <a href="#dna" className="nav-link" onClick={() => setMobileMenuOpen(false)}>O DNA</a>
            <a href="#contato" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Contato</a>
          </nav>
          <button type="button" className="mobile-menu-toggle" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={mobileMenuOpen}>
            <span /><span /><span />
          </button>
          <a href="#contato" className="contact-btn">Contato</a>
        </div>
      </header>

      <section id="inicio" className="hero-section">
        <div className="hero-glow background-blob-1" />
        <div className="hero-glow background-blob-2" />
        
        <div className="hero-content">
          <div className="hero-badge">
            <Zap size={16} className="badge-icon" />
            <span>Inteligência em Software</span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-line">A inteligência que seu</span><br/>
            <span className="title-line">negócio precisa para</span><br/>
            <span className="title-line text-gradient">evoluir.</span>
          </h1>
          
          <p className="hero-subtitle">
            A <strong>Mente Binária</strong> acredita que sistema bom é sistema <span className="emphasis-word">simples</span>. 
            Nós resolvemos a complexidade nos bastidores para que você tenha o <span className="emphasis-word">controle total</span> na palma da mão.
          </p>
        </div>

        {/* Floating Video Mockup (Brain) */}
        <div className="hero-visual">
          <div className="glass-mockup">
            <video autoPlay loop muted playsInline className="mockup-video">
              <source src="/mentebinaria.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section className="showcase-section showcase-before" aria-labelledby="showcase-title">
        <div className="showcase-heading">
          <div>
            <span className="section-badge">Por dentro do MBRepair</span>
            <h2 id="showcase-title">Uma visão geral do sistema</h2>
          </div>
          <div className="showcase-controls" aria-label="Navegar pelas telas">
            <button type="button" onClick={() => scrollShowcase(-1)} aria-label="Ver telas anteriores">←</button>
            <button type="button" onClick={() => scrollShowcase(1)} aria-label="Ver próximas telas">→</button>
          </div>
        </div>
        <div className="showcase-track" ref={showcaseRef}>
          <figure className="showcase-item"><img src="/autoeletrica/pagina-de-login.jpg" alt="Tela de login do MBRepair" /></figure>
          <figure className="showcase-item"><video autoPlay loop muted playsInline><source src="/autoeletrica/emitirnotalandpage.mp4" type="video/mp4" /></video></figure>
          <figure className="showcase-item"><video autoPlay loop muted playsInline><source src="/autoeletrica/comissao.mp4" type="video/mp4" /></video></figure>
          <figure className="showcase-item"><video autoPlay loop muted playsInline><source src="/autoeletrica/abriros.mp4" type="video/mp4" /></video></figure>
          <figure className="showcase-item"><video autoPlay loop muted playsInline><source src="/autoeletrica/passo a passo cliente.mp4" type="video/mp4" /></video></figure>
        </div>
      </section>

      {showSpecialistSoftware && (
      <section id="solucoes" className="features-section scroll-reveal">
        <div className="section-header">
           <span className="section-badge">Ecossistema</span>
           <h2>Nossos Softwares Especialistas</h2>
           <p>Escolha a solução ideal para o seu segmento de mercado.</p>
        </div>

        <div className="product-preview-block">
          <div className="product-preview-heading">
            <div className="product-preview-title">
              <h3>MB Repair</h3>
              <p>O ecossistema definitivo para Auto Elétricas e Oficinas Automotivas.</p>
            </div>
          </div>
          <div className="showcase-track" ref={showcaseRef}>
            <figure className="showcase-item"><img src="/autoeletrica/pagina-de-login.jpg" alt="Tela de login do MBRepair" /></figure>
            <figure className="showcase-item"><video autoPlay loop muted playsInline><source src="/autoeletrica/emitirnotalandpage.mp4" type="video/mp4" /></video></figure>
            <figure className="showcase-item"><video autoPlay loop muted playsInline><source src="/autoeletrica/comissao.mp4" type="video/mp4" /></video></figure>
            <figure className="showcase-item"><video autoPlay loop muted playsInline><source src="/autoeletrica/abriros.mp4" type="video/mp4" /></video></figure>
          </div>
          <a href="/mbrepair" className="mbrepair-logo-card">
            <video autoPlay loop muted playsInline aria-label="Logo animada do MBRepair">
              <source src="/autoeletrica/logo.mp4" type="video/mp4" />
            </video>
            <strong>MBRepair</strong>
            <span className="mbrepair-card-link">Saiba mais <ArrowRight size={18} /></span>
          </a>
        </div>

        <div className="product-showcase-list">
          {[
            { name: "MB Ótica", href: "#", description: "Gestão completa para óticas: receitas, laboratório e vendas." },
            { name: "MB Gift", href: "#", description: "Frente de caixa e gestão para lojas de presentes e utilidades." },
          ].map((product) => (
            <article className="product-showcase-row" key={product.name}>
              <h3 className="product-row-label">{product.name}</h3>
              <div className="product-row-carousel">
                {[0, 1, 2, 3].map((item) => <img key={item} src="/autoeletrica/pagina-de-login.jpg" alt={`${product.name} - tela ${item + 1}`} />)}
              </div>
              <a href={product.href} className="product-row-button">
                <img className="product-logo-placeholder" src="/autoeletrica/logo.jpg" alt="" />
                <strong>{product.name}</strong>
                <span className="learn-more">Saiba mais <ArrowRight size={18} /></span>
              </a>
            </article>
          ))}
        </div>

        <div className="products-hub-grid legacy-product-grid" style={{ display: "none" }}>
          {/* MBRepair Card - Principal */}
          <motion.a 
            href="/mbrepair"
            className="hub-product-card featured"
            whileHover={{ y: -10 }}
          >
            <div className="hub-card-content">
              <div className="hub-card-icon"><LayoutDashboard size={40} /></div>
              <h3>MBRepair</h3>
              <p>O ecossistema definitivo para Auto Elétricas e Oficinas Automotivas. O.S. com fotos, portal do cliente e fiscal.</p>
              <span className="learn-more">
                Conhecer Solução <ArrowRight size={18} />
              </span>
            </div>
            <div className="hub-card-visual">
               <video autoPlay loop muted playsInline className="hub-video-bg">
                 <source src="/autoeletrica/logo.mp4" type="video/mp4" />
               </video>
            </div>
          </motion.a>

          {/* DEMAIS PRODUTOS */}
          <div className="side-products-stack">
            <div className="hub-product-card secondary">
              <div className="hub-card-icon"><Glasses size={32} /></div>
              <h3>MB Ótica</h3>
              <p>Gestão completa para óticas: receitas, laboratório e vendas.</p>
              <span className="badge-soon">Em breve</span>
            </div>
            <div className="hub-product-card secondary">
              <div className="hub-card-icon"><Gift size={32} /></div>
              <h3>MB Gift</h3>
              <p>Frente de caixa e gestão para lojas de presentes e utilidades.</p>
              <span className="badge-soon">Em breve</span>
            </div>
          </div>
        </div>
      </section>
      )}

      <BusinessStreet onSelect={setSelectedBusiness} />

      <section id="mapa-nichos" className="market-map-section" aria-labelledby="market-map-title">
        <div className="market-map-card">
          <span className="section-badge">Ecossistema em expansão</span>
          <h2 id="market-map-title">Tecnologia para cada tipo de negócio</h2>
          <p className="market-map-intro">Cada ramo, uma nova possibilidade. Explore os segmentos que fazem parte do nosso futuro.</p>
          <div className={marketTreeStyles["market-map-grid"]}>
            {[
              ["Varejo", ["Calçados", "Roupas", "Presentes", "Eletrônicos", "Tecidos", "Ótica", "Móveis"]],
              ["Alimentação", ["Padaria", "Pastelaria", "Restaurante", "Lanchonete", "Frutaria", "Mercado", "Açougue"]],
              ["Beleza", ["Barbearia", "Salão de beleza", "Esmalteria", "Estética", "Perfumaria", "Depilação"]],
              ["Fitness/Arte", ["Academia", "Personal trainer", "Pilates", "Dança", "Aula de música", "Aula de pintura"]],
              ["Automotivo", ["Autoelétrica", "Oficina", "Autopeças", "Posto de gasolina", "Lava-jato", "Pneus"]],
              ["Saúde", ["Dentista", "Clínica", "Laboratório", "Farmácia", "Fisioterapia", "Veterinária"]],
              ["Casa e obra", ["Materiais de construção", "Elétrica", "Hidráulica", "Tinta", "Decoração", "Paisagismo"]],
              ["Indústria", ["Fábrica de móveis", "Carrocerias", "Confecções", "Mineração", "Metalúrgica", "Alimentos"]],
              ["Serviços", ["Assistência técnica", "Contabilidade", "Gráfica", "Escola", "Fotografia", "Consultoria"]],
              ["Imobiliário", ["Imobiliária", "Corretor", "Administradora", "Condomínios"]],
            ].map(([group, businesses]) => (
              <MarketTree
                key={group as string}
                group={group as string}
                businesses={businesses as string[]}
                onSelect={setSelectedBusiness}
              />
            ))}
          </div>
        </div>
      </section>

      <OpenAppsPartners />

      <section id="dna" className="philosophy-section scroll-reveal">
        <div className="philosophy-content">
          <div className="philosophy-visual">
             <video autoPlay loop muted playsInline className="philosophy-video">
               <source src="/mentebinaria.mp4" type="video/mp4" />
             </video>
             <div className="philosophy-glow" />
          </div>
          <div className="philosophy-text">
            <span className="philosophy-badge">O DNA Mente Binária</span>
            <h2>O código precisa de uma mente.</h2>
            <p className="philosophy-description">
              A <strong>Mente Binária</strong> nasceu da sintonia entre a criatividade humana 
              e a potência da Inteligência Artificial. <span className="emphasis-word">Unimos o cérebro ao digital</span> para transformar tecnologia em ferramentas que simplificam o seu dia a dia.
            </p>
          </div>
        </div>
      </section>

      <ContactFinale />

      {selectedBusiness && (
        <div className="business-modal-backdrop" role="presentation" onClick={() => setSelectedBusiness(null)}>
          <div className="business-modal" role="dialog" aria-modal="true" aria-labelledby="business-modal-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="business-modal-close" onClick={() => setSelectedBusiness(null)} aria-label="Fechar">×</button>
            <span className="section-badge">Um novo sistema pode começar aqui</span>
            <h2 id="business-modal-title">{selectedBusiness}</h2>
            {selectedBusiness === "Autoelétrica" || selectedBusiness === "Oficina" ? (
              <>
                <p>Para autoelétricas e oficinas, nós já temos o <strong className="modal-highlight">MB Repair</strong>, um sistema completo para organizar a operação do seu negócio.</p>
                <p>Você pode solicitar uma apresentação pessoal ou conhecer todos os detalhes na página dedicada.</p>
                <div className="business-modal-actions">
                  <a className="business-modal-cta" href="https://wa.me/5544999261487" target="_blank" rel="noopener noreferrer">Agendar apresentação <ArrowRight size={18} /></a>
                  <a className="business-modal-secondary" href="/mbrepair">Ver página do MB Repair <ArrowRight size={18} /></a>
                </div>
              </>
            ) : selectedBusiness === "Ótica" ? (
              <>
                <p>O <strong className="modal-highlight">MB Ótica</strong> está nos ajustes finais! Estamos concluindo a página de apresentação do sistema completo para óticas (receitas, laboratório e vendas).</p>
                <p>Quer conhecer em primeira mão?</p>
                <a className="business-modal-cta" href="https://wa.me/5544999261487" target="_blank" rel="noopener noreferrer">Agendar demonstração <ArrowRight size={18} /></a>
              </>
            ) : selectedBusiness === "Seu negócio" ? (
              <>
                <p>Vamos construir o sistema ideal para o seu negócio! Desenhamos o fluxo do programa sob medida para a sua operação, <strong className="modal-highlight">sem custo adicional</strong>.</p>
                <a className="business-modal-cta" href="https://wa.me/5544999261487" target="_blank" rel="noopener noreferrer">Quero construir o meu <ArrowRight size={18} /></a>
              </>
            ) : (
              <>
                <p>Esse sistema ainda não foi desenvolvido. Mas teremos prazer em criar uma solução sob medida para você e seu negócio.</p>
                <p>Vamos desenhar o fluxo do programa conforme as suas necessidades específicas, <strong className="modal-highlight">sem custo adicional</strong>.</p>
                <a className="business-modal-cta" href="https://wa.me/5544999261487" target="_blank" rel="noopener noreferrer">Quero conversar sobre meu negócio <ArrowRight size={18} /></a>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="footer-bar">
        <p>© {new Date().getFullYear()} Mente Binária. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
