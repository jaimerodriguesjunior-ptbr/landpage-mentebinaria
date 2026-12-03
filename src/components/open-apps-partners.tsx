"use client";

import Image from "next/image";
import styles from "./open-apps-partners.module.css";

const OPEN_APPS = [
  {
    id: "entrelinhas",
    name: "Entrelinhas — Leitor EPUB",
    href: "https://epub-six.vercel.app/",
    icon: "/community/entrelinhas.png",
    alt: "Ícone do Entrelinhas, leitor de EPUB",
    pill: "Free",
    description:
      "Leitor de livros EPUB direto no navegador, com estante pessoal e progresso salvo no seu dispositivo.",
  },
  {
    id: "indicaseries",
    name: "IndicaSeries",
    href: "https://indicaseries.mentebinaria.com/",
    icon: "/community/indicaseries.png",
    alt: "Ícone do IndicaSeries",
    pill: "Free",
    description:
      "Indique, descubra e organize séries e filmes com pessoas em quem você confia.",
  },
] as const;

const PARTNERSHIPS = [
  {
    id: "grupo-globo",
    name: "Grupo Globo de Ótica",
    logo: "/community/grupo-globo-otica.jpg",
    width: 88,
    height: 88,
    alt: "Logo do Grupo Globo de Ótica",
    pill: "Parceria · Varejo Óptico",
    frameVariant: "ivory" as const,
    description:
      "Parceria estratégica no segmento óptico voltada à gestão, operação de lojas e evolução do atendimento.",
  },
  {
    id: "neosmart",
    name: "Totens de Ótica NeoSmart",
    logo: "/community/neosmart.png",
    width: 140,
    height: 140,
    alt: "Logo NeoSmart — Sistema Inteligente para Óculos",
    pill: "Parceria · Totens Interativos",
    frameVariant: "dark" as const,
    description:
      "Totens inteligentes para óticas com demonstração visual de lentes e tecnologia interativa no ponto de venda.",
  },
] as const;

export function OpenAppsPartners() {
  return (
    <section
      id="apps-parcerias"
      className={`open-partners-section scroll-reveal ${styles.section}`}
      aria-labelledby="apps-parcerias-title"
    >
      <div className={styles.cardShell}>
        <div className={styles.header}>
          <span className="section-badge">Projetos Free &amp; Parcerias</span>
          <h2 id="apps-parcerias-title">Projetos Free e quem constrói com a gente</h2>
          <p>
            Aplicativos gratuitos para qualquer pessoa entrar e usar agora, além das parcerias estratégicas que impulsionam nossas soluções.
          </p>
        </div>

        <div className={styles.subBlock}>
          <div className={styles.subHeading}>
            <h3>Projetos Free para entrar</h3>
            <span className={styles.subHeadingLine} aria-hidden="true" />
          </div>
          <div className={styles.grid}>
            {OPEN_APPS.map((app) => (
              <a
                key={app.id}
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.appCard}
                aria-label={`${app.name}: entrar no app`}
              >
                <div className={styles.appIconWrap}>
                  <Image
                    src={app.icon}
                    alt={app.alt}
                    width={76}
                    height={76}
                    className={styles.appIcon}
                  />
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.pill}>{app.pill}</span>
                  <h4>{app.name}</h4>
                  <p>{app.description}</p>
                  <span className={styles.cta}>
                    Entrar no app <span className={styles.ctaArrow} aria-hidden="true">&#8599;</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.subBlock}>
          <div className={styles.subHeading}>
            <h3>Parcerias</h3>
            <span className={styles.subHeadingLine} aria-hidden="true" />
          </div>
          <div className={styles.grid}>
            {PARTNERSHIPS.map((partner) => (
              <article key={partner.id} className={styles.partnerCard}>
                <div
                  className={`${styles.partnerLogoFrame} ${
                    partner.frameVariant === "ivory"
                      ? styles.partnerLogoIvory
                      : styles.partnerLogoDark
                  }`}
                >
                  <Image
                    src={partner.logo}
                    alt={partner.alt}
                    width={partner.width}
                    height={partner.height}
                    className={styles.partnerLogoImg}
                  />
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.partnerPill}>{partner.pill}</span>
                  <h4>{partner.name}</h4>
                  <p>{partner.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
