import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Menu,
  Play,
  Plus,
  ShieldCheck,
  X,
  Youtube
} from 'lucide-react';
import {
  BRAND,
  DIFFERENTIALS,
  FEATURED_PACKS,
  OFFICIAL_LINES,
  SPECIALIZED_SERVICES,
  THREE_PROTEINS,
  YOUTUBE_VIDEOS
} from './data/somaveData.js';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLine, setActiveLine] = useState(0);
  const [openService, setOpenService] = useState(0);
  const [activeVideo, setActiveVideo] = useState(0);
  const [playingVideo, setPlayingVideo] = useState(false);
  const [formSent, setFormSent] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP + ScrollTrigger (Parallax suave, embalagens flutuantes no scroll, revelações nítidas)
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Barra superior de progresso
      gsap.to('.scroll-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2
        }
      });

      // Entrada do Hero
      gsap.from('.hero-anim', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      // Parallax suave na imagem oficial da família (Hero)
      gsap.to('.hero-family-img', {
        scale: 1.07,
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-banner-stage',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Parallax nas fotos reais institucionais (Planta Cidade Gaúcha e Origens)
      gsap.utils.toArray('.gsap-parallax-photo').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.06, yPercent: -3 },
          {
            scale: 1,
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      });

      // Flutuação individual das 3 embalagens reais (Galinha, Galo, Frango) no scroll
      gsap.utils.toArray('.protein-pack-img').forEach((pack, i) => {
        gsap.fromTo(
          pack,
          { y: 22 + i * 10 },
          {
            y: -18 - i * 6,
            ease: 'none',
            scrollTrigger: {
              trigger: '.section-proteins',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      });

      // Revelação suave de blocos ao rolar
      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 93%',
            once: true
          }
        });
      });

      // Faixa cinética dirigida pelo scroll
      gsap.fromTo(
        '.kinetic-track',
        { xPercent: 0 },
        {
          xPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '.kinetic-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5
          }
        }
      );

      // Contadores numéricos
      gsap.utils.toArray('.diff-value').forEach((counterEl) => {
        const target = parseInt(counterEl.dataset.target || '0', 10);
        const suffix = counterEl.dataset.suffix || '';
        const obj = { val: target > 1000 ? Math.floor(target * 0.88) : 0 };

        gsap.to(obj, {
          val: target,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counterEl,
            start: 'top 92%',
            once: true
          },
          onUpdate: () => {
            const v = Math.round(obj.val);
            const formatted = v >= 1000 && target !== 2008 ? v.toLocaleString('pt-BR') : String(v);
            counterEl.innerHTML = suffix ? `${formatted}<em>${suffix}</em>` : formatted;
          }
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const currentLine = OFFICIAL_LINES[activeLine];
  const currentVideo = YOUTUBE_VIDEOS[activeVideo];

  const handleSelectVideo = (idx) => {
    setActiveVideo(idx);
    setPlayingVideo(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nome = fd.get('nome') || 'Parceiro';
    const linha = fd.get('linha') || 'Portfólio Somave';
    setFormSent(
      `Obrigado, ${nome}! Solicitação registrada para ${linha}. Nosso time comercial também atende em ${BRAND.phone} e ${BRAND.email}.`
    );
    e.currentTarget.reset();
  };

  return (
    <div ref={rootRef}>
      <div className="scroll-bar" aria-hidden="true" />

      {/* =================================================================
          HEADER FIEL AO SOMAVE.COM.BR
      ================================================================= */}
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#topo" className="header-logo" aria-label="Somave Alimentos">
            <img src="/images/logo-somave.png" alt="Logo Somave Alimentos" />
          </a>

          <nav className="header-nav" aria-label="Principal">
            <a href="#sobre">A Somave</a>
            <a href="#proteinas">3 Proteínas</a>
            <a href="#linhas">Linhas</a>
            <a href="#cortes">Produtos</a>
            <a href="#servicos">Qualidade</a>
            <a href="#videos">Vídeos</a>
          </nav>

          <div className="header-actions">
            <a href="#contato" className="btn-somave primary">
              <span>Fale Conosco</span>
              <ArrowUpRight size={16} />
            </a>
            <button
              className="menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile / Tablet */}
      <div className={`mobile-overlay ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <a href="#sobre" onClick={() => setMenuOpen(false)}><span>01</span> A Somave</a>
        <a href="#proteinas" onClick={() => setMenuOpen(false)}><span>02</span> 3 Proteínas</a>
        <a href="#linhas" onClick={() => setMenuOpen(false)}><span>03</span> Linhas Comerciais</a>
        <a href="#cortes" onClick={() => setMenuOpen(false)}><span>04</span> Produtos &amp; Cortes</a>
        <a href="#servicos" onClick={() => setMenuOpen(false)}><span>05</span> Origens &amp; Qualidade</a>
        <a href="#videos" onClick={() => setMenuOpen(false)}><span>06</span> Vídeos Oficiais</a>
        <a href="#contato" onClick={() => setMenuOpen(false)}><span>07</span> Fale Conosco</a>
      </div>

      <main id="topo">
        {/* =================================================================
            HERO COM A IMAGEM REAL DA FAMÍLIA (CADA RECEITA, UMA MEMÓRIA)
        ================================================================= */}
        <section className="hero-somave">
          <div className="hero-banner-stage">
            <img
              src="/images/somave/hero-familia.jpg"
              alt="Família preparando Galinha Somave — Cada receita, uma memória"
              className="hero-family-img"
            />
            <div className="hero-banner-fade" aria-hidden="true" />
          </div>

          <div className="container hero-intro-band">
            <div className="hero-intro-card hero-anim">
              <div>
                <div className="hero-kicker">
                  <span className="hero-kicker-bar" />
                  <span>Desde 2008 • Cidade Gaúcha, PR • Inspeção SIF &amp; Halal</span>
                </div>
                <h1 className="hero-title">
                  Especialista em <em>aves pesadas</em> e o único abatedouro com <em>3 proteínas</em>.
                </h1>
                <p className="hero-subtitle">
                  Da granja à mesa da sua família: <strong>Galinha, Galo, Frango</strong> e nossa linha completa de <strong>Lácteos (Mussarela Somave)</strong>, embutidos, defumados e empanados com qualidade tipo exportação.
                </p>
                <div className="hero-cta-row">
                  <a href="#proteinas" className="btn-somave primary">
                    <span>Conhecer as 3 Proteínas</span>
                    <ArrowRight size={16} />
                  </a>
                  <a href="#linhas" className="btn-somave outline">
                    <span>Ver Todas as Linhas</span>
                  </a>
                </div>
              </div>

              <div className="hero-trust-col">
                <div className="trust-badge-row">
                  <span className="trust-badge-num">3</span>
                  <div>
                    <strong>Único com 3 Proteínas</strong>
                    <span>Galinha, Galo e Frango na mesma marca</span>
                  </div>
                </div>
                <div className="trust-badge-row">
                  <span className="trust-badge-num">SIF</span>
                  <div>
                    <strong>Inspeção Federal &amp; Halal</strong>
                    <span>100% das plantas certificadas pelo MAPA</span>
                  </div>
                </div>
                <div className="trust-badge-row">
                  <span className="trust-badge-num">+30</span>
                  <div>
                    <strong>Países Atendidos</strong>
                    <span>Do Paraná para o Brasil e para o mundo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            01 / A SOMAVE — FOTO REAL DA PLANTA DE CIDADE GAÚCHA (PR)
        ================================================================= */}
        <section className="section-plant" id="sobre">
          <div className="container">
            <div className="plant-header gsap-reveal">
              <div>
                <span className="eyebrow">01 / Nossa Estrutura • Cidade Gaúcha — PR</span>
                <h2 className="section-h2">
                  Um abatedouro moderno feito de <em>famílias para famílias</em>.
                </h2>
              </div>
              <p>
                Com matriz na Rodovia PR-082 em Cidade Gaúcha (PR) e unidades no Paraná e Rio Grande do Sul, a Somave Alimentos une tecnologia industrial, bem-estar animal e parceria direta com centenas de produtores integrados.
              </p>
            </div>

            <div className="plant-photo-frame gsap-reveal">
              <img
                src="/images/somave/planta-cidade-gaucha.jpg"
                alt="Vista aérea real da unidade matriz da Somave Alimentos em Cidade Gaúcha - PR"
                className="gsap-parallax-photo"
              />
            </div>

            <div className="plant-meta-strip">
              <div className="plant-meta-card gsap-reveal">
                <span>Matriz Industrial</span>
                <strong>Cidade Gaúcha — Paraná</strong>
                <p>Abate especializado de aves pesadas, fábrica própria de ração e controle sanitário SIF permanente.</p>
              </div>
              <div className="plant-meta-card gsap-reveal">
                <span>Diferencial no Brasil</span>
                <strong>Galinha, Galo e Frango</strong>
                <p>Estrutura exclusiva preparada para processar e distribuir as três proteínas com regularidade anual.</p>
              </div>
              <div className="plant-meta-card gsap-reveal">
                <span>Diversificação</span>
                <strong>Lácteos &amp; Industrializados</strong>
                <p>Portfólio ampliado com Mussarela Somave, Calabresa, Defumados e Empanados Crisk.</p>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            02 / O ÚNICO COM 3 PROTEÍNAS (REDESIGN CLARO COM EMBALAGENS REAIS)
        ================================================================= */}
        <section className="section-proteins" id="proteinas">
          <div className="container">
            <div className="proteins-intro gsap-reveal">
              <span className="eyebrow orange">02 / Especialidade Somave</span>
              <h2 className="section-h2">
                O único abatedouro com <em>3 proteínas</em>.
              </h2>
              <p>
                Conheça nossas embalagens oficiais e o cuidado técnico dedicado a cada ave — do sabor marcante das aves pesadas (Galinha e Galo) à praticidade do Frango no dia a dia.
              </p>
            </div>

            <div className="proteins-trio-grid">
              {THREE_PROTEINS.map((item) => (
                <article
                  key={item.id}
                  className={`protein-card tone-${item.tone} gsap-reveal`}
                >
                  <div className="protein-pack-stage">
                    <img
                      src={item.packImage}
                      alt={`Embalagem oficial ${item.name} Somave`}
                      className="protein-pack-img"
                    />
                  </div>
                  <span className="protein-tag">{item.tag}</span>
                  <h3>{item.name}</h3>
                  <div className="protein-subtitle">{item.subtitle}</div>
                  <p>{item.description}</p>
                  <div className="protein-highlights">
                    {item.highlights.map((h) => (
                      <span key={h}>{h}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            03 / TODAS AS LINHAS OFICIAIS (INCLUINDO MUSSARELA SOMAVE)
        ================================================================= */}
        <section className="section-lines" id="linhas">
          <div className="container">
            <div className="lines-top gsap-reveal">
              <div>
                <span className="eyebrow">03 / Portfólio Completo Somave</span>
                <h2 className="section-h2">
                  Das aves à linha de <em>lácteos e mussarela</em>.
                </h2>
              </div>

              <div className="lines-tabs" role="tablist" aria-label="Linhas comerciais Somave">
                {OFFICIAL_LINES.map((line, idx) => (
                  <button
                    key={line.id}
                    type="button"
                    role="tab"
                    aria-selected={activeLine === idx}
                    className={`line-tab-btn ${activeLine === idx ? 'active' : ''}`}
                    onClick={() => setActiveLine(idx)}
                  >
                    {line.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="line-banner-card gsap-reveal">
              <img src={currentLine.src} alt={currentLine.title} />
              <div className="line-spec-bar">
                <div className="line-spec-item">
                  <span>Conservação</span>
                  <strong>{currentLine.conservation}</strong>
                </div>
                <div className="line-spec-item">
                  <span>Certificação</span>
                  <strong>{currentLine.cert}</strong>
                </div>
                <div className="line-spec-item">
                  <span>Atendimento</span>
                  <strong>{currentLine.channel}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            04 / VITRINE DE CORTES E EMBALAGENS REAIS
        ================================================================= */}
        <section className="section-packs" id="cortes">
          <div className="container">
            <div className="packs-head gsap-reveal">
              <div>
                <span className="eyebrow orange">04 / Produtos &amp; Cortes</span>
                <h2 className="section-h2">
                  Embalagens reais com <em>padronização industrial</em>.
                </h2>
              </div>
              <p>
                Cada corte chega ao ponto de venda com identificação de lote, dicas de preparo via QR Code e proteção térmica que preserva o sabor original.
              </p>
            </div>

            <div className="packs-grid">
              {FEATURED_PACKS.map((pack) => (
                <article className="pack-item-card gsap-reveal" key={pack.name}>
                  <div className="pack-item-visual">
                    <img src={pack.image} alt={pack.name} />
                  </div>
                  <span className="pack-item-cat">{pack.category}</span>
                  <h3>{pack.name}</h3>
                  <p>{pack.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            05 / ORIGENS, SERVIÇOS ESPECIALIZADOS & DIFERENCIAIS
        ================================================================= */}
        <section className="section-services" id="servicos">
          <div className="container">
            <div className="origens-banner-wrap gsap-reveal">
              <img
                src="/images/somave/origens-familia.jpg"
                alt="Origens Somave — Somos feitos de famílias e para famílias"
                className="gsap-parallax-photo"
              />
            </div>

            <div className="services-layout">
              <div className="services-sticky gsap-reveal">
                <span className="eyebrow">05 / Qualidade &amp; Operação</span>
                <h2 className="section-h2">
                  Serviços <em>especializados</em> de ponta a ponta.
                </h2>
                <p>
                  Clique em cada frente operacional para ver detalhes técnicos do nosso abatedouro de aves pesadas, certificações e logística.
                </p>
              </div>

              <div>
                {SPECIALIZED_SERVICES.map((srv, idx) => {
                  const isOpen = openService === idx;
                  return (
                    <article
                      className={`service-item ${isOpen ? 'is-open' : ''} gsap-reveal`}
                      key={srv.num}
                    >
                      <button
                        type="button"
                        className="service-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenService(isOpen ? -1 : idx)}
                      >
                        <span className="service-num">{srv.num}</span>
                        <div>
                          <h3>{srv.title}</h3>
                          <p>{srv.desc}</p>
                        </div>
                        <span className="service-toggle-icon" aria-hidden="true">
                          <Plus size={18} />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="service-panel">
                          <ul className="service-specs-list">
                            {srv.specs.map((spec) => (
                              <li key={spec}>{spec}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Faixa Cinética + Números Somave */}
        <div className="kinetic-band" aria-hidden="true">
          <div className="kinetic-track">
            <span>AVES PESADAS</span>
            <span>✦</span>
            <span>ÚNICO COM 3 PROTEÍNAS</span>
            <span>✦</span>
            <span>GALINHA &amp; GALO</span>
            <span>✦</span>
            <span>FRANGO SELECIONADO</span>
            <span>✦</span>
            <span>MUSSARELA SOMAVE</span>
            <span>✦</span>
            <span>CIDADE GAÚCHA — PR</span>
            <span>✦</span>
            <span>SIF &amp; HALAL</span>
            <span>✦</span>
            <span>AVES PESADAS</span>
            <span>✦</span>
            <span>ÚNICO COM 3 PROTEÍNAS</span>
            <span>✦</span>
          </div>
        </div>

        <section className="section-differentials">
          <div className="container">
            <div className="gsap-reveal">
              <span className="eyebrow">Diferenciais Somave</span>
              <h2 className="section-h2">
                Números construídos com <em>ética, trabalho</em> e excelência.
              </h2>
            </div>

            <div className="diff-editorial-grid">
              {DIFFERENTIALS.map((item) => (
                <div className="diff-cell gsap-reveal" key={item.label}>
                  <div
                    className="diff-value"
                    data-target={item.value}
                    data-suffix={item.suffix}
                  >
                    {item.value}
                    {item.suffix && <em>{item.suffix}</em>}
                  </div>
                  <div className="diff-label">{item.label}</div>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            06 / VÍDEOS OFICIAIS (YOUTUBE & INSTAGRAM @somavealimentos)
        ================================================================= */}
        <section className="section-media" id="videos">
          <div className="container">
            <div className="media-head gsap-reveal">
              <div>
                <span className="eyebrow orange">06 / Somave em Movimento</span>
                <h2 className="section-h2">
                  Vídeos oficiais &amp; <em>receitas Somave</em>.
                </h2>
              </div>

              <div className="media-social-pills">
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-somave outline"
                >
                  <Instagram size={16} />
                  <span>@somavealimentos</span>
                </a>
                <a
                  href={BRAND.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-somave primary"
                >
                  <Youtube size={16} />
                  <span>Canal no YouTube</span>
                </a>
              </div>
            </div>

            <div className="media-cinema-grid gsap-reveal">
              <div className="video-player-shell">
                {playingVideo ? (
                  <iframe
                    key={currentVideo.id}
                    src={currentVideo.embedUrl}
                    title={currentVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div
                    className="video-facade"
                    role="button"
                    tabIndex={0}
                    aria-label={`Reproduzir vídeo: ${currentVideo.title}`}
                    onClick={() => setPlayingVideo(true)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setPlayingVideo(true);
                      }
                    }}
                  >
                    <img
                      src={currentVideo.poster}
                      alt={currentVideo.title}
                      className="video-facade-img"
                    />
                    <div className="video-facade-scrim" aria-hidden="true" />
                    <div className="video-play-btn" aria-hidden="true">
                      <Play size={28} fill="currentColor" style={{ marginLeft: 4 }} />
                    </div>
                    <div className="video-facade-caption">
                      <div>
                        <span>{currentVideo.tag} • {currentVideo.duration}</span>
                        <strong>{currentVideo.title}</strong>
                      </div>
                      <a
                        href={currentVideo.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="video-ext-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>YouTube</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="video-playlist" role="list">
                {YOUTUBE_VIDEOS.map((vid, idx) => (
                  <button
                    key={vid.id}
                    type="button"
                    className={`playlist-item ${activeVideo === idx ? 'active' : ''}`}
                    onClick={() => handleSelectVideo(idx)}
                  >
                    <div className="playlist-meta">
                      <span>{vid.tag}</span>
                      <span>{vid.duration}</span>
                    </div>
                    <strong>{vid.title}</strong>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            07 / CONTATO COMERCIAL
        ================================================================= */}
        <section className="section-contact" id="contato">
          <div className="container">
            <div className="contact-grid gsap-reveal">
              <div>
                <span className="eyebrow">07 / Parcerias &amp; Atendimento</span>
                <h2 className="section-h2">
                  Leve a qualidade <em>Somave</em> para o seu negócio.
                </h2>

                <div className="contact-channels">
                  <div className="contact-channel-card">
                    <span>Comercial &amp; Indústria</span>
                    <a href="tel:+554436751014">{BRAND.phone}</a>
                    <small>{BRAND.email}</small>
                  </div>

                  <div className="contact-channel-card">
                    <span>SAC — Atendimento ao Consumidor</span>
                    <a
                      href="https://wa.me/5544991016422"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {BRAND.sacPhone}
                    </a>
                    <small>{BRAND.sacEmail}</small>
                  </div>

                  <div className="contact-channel-card">
                    <span>Matriz Industrial</span>
                    <a href={BRAND.website} target="_blank" rel="noopener noreferrer">
                      www.somave.com.br ↗
                    </a>
                    <small>{BRAND.address}</small>
                  </div>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleFormSubmit}>
                <h3>Solicite atendimento comercial</h3>
                <p className="form-desc">
                  Atendemos supermercados, atacadistas, distribuidores, food service e importadores.
                </p>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="nome">Nome</label>
                    <input id="nome" name="nome" type="text" placeholder="Seu nome completo" required />
                  </div>
                  <div className="form-field">
                    <label htmlFor="empresa">Empresa</label>
                    <input id="empresa" name="empresa" type="text" placeholder="Razão social ou rede" required />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="telefone">WhatsApp / Telefone</label>
                    <input id="telefone" name="telefone" type="tel" placeholder="(44) 99999-0000" required />
                  </div>
                  <div className="form-field">
                    <label htmlFor="linha">Linha de Interesse</label>
                    <select id="linha" name="linha">
                      <option value="Aves Pesadas (Galinha e Galo)">Aves Pesadas (Galinha e Galo)</option>
                      <option value="3 Proteínas (Galinha, Galo e Frango)">3 Proteínas (Galinha, Galo e Frango)</option>
                      <option value="Lácteos (Mussarela Somave)">Lácteos (Mussarela Somave)</option>
                      <option value="Embutidos, Defumados & Crisk">Embutidos, Defumados &amp; Crisk</option>
                      <option value="Exportação Internacional">Exportação Internacional</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="mensagem">Mensagem</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows="3"
                    placeholder="Informe cidade, segmento e volume estimado..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-somave primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>Enviar Solicitação Comercial</span>
                  <ShieldCheck size={17} />
                </button>

                {formSent && <p className="form-status">{formSent}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          RODAPÉ SOFISTICADO
      ================================================================= */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <div className="footer-logo-badge">
                <img src="/images/logo-somave.png" alt="Somave Alimentos" />
              </div>
              <p>
                Somave Agroindustrial Ltda — Especialista no abate de aves pesadas (galinha e galo) e o único abatedouro com 3 proteínas, além da linha de lácteos e industrializados Somave.
              </p>
            </div>

            <div className="footer-col">
              <h4>Navegação</h4>
              <a href="#sobre">A Somave</a>
              <a href="#proteinas">3 Proteínas</a>
              <a href="#linhas">Linhas Comerciais</a>
              <a href="#cortes">Produtos &amp; Cortes</a>
              <a href="#videos">Vídeos</a>
            </div>

            <div className="footer-col">
              <h4>Redes Sociais</h4>
              <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href={BRAND.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
              <a href={BRAND.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={BRAND.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>

            <div className="footer-col">
              <h4>Contato</h4>
              <a href="tel:+554436751014">{BRAND.phone}</a>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <a href={`mailto:${BRAND.sacEmail}`}>{BRAND.sacEmail}</a>
              <a href={BRAND.website} target="_blank" rel="noopener noreferrer">somave.com.br</a>
            </div>
          </div>

          <div className="footer-wordmark-wrap" aria-hidden="true">
            <svg
              className="footer-wordmark-svg"
              viewBox="0 0 1200 180"
              preserveAspectRatio="xMidYMid meet"
            >
              <text
                x="600"
                y="148"
                textAnchor="middle"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.4"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontWeight="600"
                fontSize="195"
                letterSpacing="22"
              >
                SOMAVE
              </text>
            </svg>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Somave Alimentos. Todos os direitos reservados.</span>
            <span>{BRAND.address}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
