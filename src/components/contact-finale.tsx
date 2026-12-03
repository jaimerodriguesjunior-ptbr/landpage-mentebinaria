"use client";

import Image from "next/image";
import styles from "./contact-finale.module.css";

const CONTACT_CHANNELS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "(44) 99926-1487",
    href: "https://wa.me/5544999261487",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.1-4a8.2 8.2 0 1 1 15.1-4.3Z" />
        <path d="M9 8.2c.2-.3.5-.3.7-.1l1 1.7c.1.2.1.4-.1.6l-.6.6c.6 1.1 1.4 1.9 2.6 2.5l.6-.6c.2-.2.4-.2.6-.1l1.7 1c.2.2.2.5.1.7-.4.8-1.3 1.1-2.1.9-2.8-.8-5.2-3.2-6-6-.2-.8.1-1.7.9-2.1Z" />
      </svg>
    ),
  },
  {
    id: "telegram",
    label: "Telegram",
    value: "(44) 99926-1487",
    href: "https://t.me/+5544999261487",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 4 3.5 10.6l6.6 2 2.4 6.5L21 4Z" />
        <path d="m10.1 12.6 6.2-4.8-3.8 7.4" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "E-mail",
    value: "contato@mentebinaria.com",
    href: "mailto:contato@mentebinaria.com",
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5.5" width="18" height="13" rx="2" />
        <path d="m4.5 7 7.5 6 7.5-6" />
      </svg>
    ),
  },
];

export function ContactFinale() {
  return (
    <section
      id="contato"
      className={`contact-section scroll-reveal ${styles.contactFinale}`}
      aria-labelledby="titulo-contato"
    >
      <div className={styles.contactCard}>
        <div className={styles.brandRow}>
          <Image
            src="/mentebinariabrain.png"
            alt=""
            width={28}
            height={28}
            className={styles.brandMark}
          />
          <span>Mente Binária</span>
        </div>

        <div className={styles.contactHeader}>
          <h2 id="titulo-contato">Vamos conversar?</h2>
          <p>Escolha como você prefere falar com a gente.</p>
        </div>

        <nav className={styles.channels} aria-label="Canais de contato">
          {CONTACT_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              className={styles.channelCard}
              {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className={styles.channelIcon} aria-hidden="true">
                {channel.icon}
              </span>
              <span className={styles.channelText}>
                <strong>{channel.label}</strong>
                <small>{channel.value}</small>
              </span>
              <span className={styles.channelArrow} aria-hidden="true">
                &#8599;
              </span>
            </a>
          ))}
        </nav>

        <div className={styles.colophon}>
          <p>MENTE BINÁRIA SOLUÇÕES DIGITAIS LTDA - ME · CNPJ: 65.667.543/0001-02</p>
        </div>
      </div>
    </section>
  );
}
