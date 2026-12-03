"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import styles from "./business-street.module.css";

type StreetLot = {
  id: string;
  segment: string;
  title: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  href?: string;
  selectKey?: string;
  pillText: string;
  isLive?: boolean;
  isVacant?: boolean;
};

const STREET_LOTS: StreetLot[] = [
  {
    id: "mb-closet",
    segment: "Loja de Roupas",
    title: "MB Closet",
    image: "/street/boutique.png",
    width: 667,
    height: 680,
    alt: "Fachada 3D da Boutique de roupas ao entardecer (sistema MB Closet)",
    href: "https://mbcloset.vercel.app/landing",
    pillText: "Ver sistema \u2197",
    isLive: true,
  },
  {
    id: "mb-otica",
    segment: "Ótica",
    title: "MB Ótica",
    image: "/street/otica.png",
    width: 680,
    height: 670,
    alt: "Fachada 3D da Ótica ao entardecer (sistema MB Ótica)",
    href: "https://mboptical.mentebinaria.com/apresentacao",
    pillText: "Ver sistema \u2197",
    isLive: true,
  },
  {
    id: "mb-garage",
    segment: "Oficina & Autoelétrica",
    title: "MB Garage",
    image: "/street/oficina.png",
    width: 680,
    height: 593,
    alt: "Fachada 3D da Oficina e Autoelétrica ao entardecer (sistema MB Garage)",
    href: "https://mboficina.mentebinaria.com/landing",
    pillText: "Ver sistema \u2197",
    isLive: true,
  },
  {
    id: "lava-jato",
    segment: "Estética Automotiva",
    title: "Lava-Jato",
    image: "/street/lava-jato.png",
    width: 680,
    height: 659,
    alt: "Fachada 3D do lava-jato ao entardecer",
    href: "https://lavajato-steel.vercel.app/landing",
    pillText: "Ver sistema \u2197",
    isLive: true,
  },
  {
    id: "terreno-vazio",
    segment: "Seu Negócio",
    title: "Terreno Disponível",
    image: "/street/terreno-vazio.png",
    width: 680,
    height: 371,
    alt: "Terreno comercial vazio pronto para construir um sistema sob medida",
    selectKey: "Seu negócio",
    pillText: "Vamos construir o seu?",
    isVacant: true,
  },
];

function DuskCloud({ className, idPrefix }: { className: string; idPrefix: string }) {
  return (
    <svg className={className} viewBox="0 0 180 96" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-grad`} x1="90" y1="8" x2="90" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffe5c4" />
          <stop offset="55%" stopColor="#eab090" />
          <stop offset="100%" stopColor="#8f4c69" />
        </linearGradient>
      </defs>
      <path
        d="M36 82H144C159.464 82 172 69.464 172 54C172 39.89 161.564 28.22 147.99 26.28C142.34 14.31 130.15 6 116 6C100.37 6 87.11 16.14 82.42 30.22C78.48 27.55 73.73 26 68.62 26C55.02 26 44 37.02 44 50.62C44 51.49 44.05 52.35 44.14 53.2C32.45 54.68 23.4 64.66 23.4 76.76C23.4 79.88 29.04 82 36 82Z"
        fill={`url(#${idPrefix}-grad)`}
      />
    </svg>
  );
}

function DuskTree({ idPrefix }: { idPrefix: string }) {
  return (
    <svg className={styles.treeSvg} viewBox="0 0 44 84" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-cone`} x1="8" y1="8" x2="36" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5c7e62" />
          <stop offset="55%" stopColor="#2f4f45" />
          <stop offset="100%" stopColor="#1b2a2f" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-trunk`} x1="18" y1="56" x2="26" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#85584a" />
          <stop offset="100%" stopColor="#462b2c" />
        </linearGradient>
      </defs>
      <ellipse cx="22" cy="78" rx="14" ry="4" fill="#2c1d2b" />
      <rect x="18" y="54" width="8" height="23" rx="4" fill={`url(#${idPrefix}-trunk)`} />
      <path
        d="M22 6C24.5 6 26.7 7.4 27.8 9.6L38.6 50.2C40.1 55.8 35.9 61.3 30.1 61.3H13.9C8.1 61.3 3.9 55.8 5.4 50.2L16.2 9.6C17.3 7.4 19.5 6 22 6Z"
        fill={`url(#${idPrefix}-cone)`}
      />
      <path
        d="M22 8C20.4 8 19.1 9 18.4 10.5L10.5 47.5C14.2 50 18 51.2 22 51.2V8Z"
        fill="rgba(255, 200, 130, 0.14)"
      />
    </svg>
  );
}

function StreetLamp() {
  return (
    <div className={styles.lampWrap} aria-hidden="true">
      <div className={styles.lampGlow} />
      <svg className={styles.lampSvg} viewBox="0 0 32 104" fill="none">
        <ellipse cx="16" cy="99" rx="9" ry="3.5" fill="#24172a" />
        <rect x="13" y="24" width="6" height="75" rx="3" fill="#463554" />
        <rect x="10" y="88" width="12" height="10" rx="4" fill="#5e476e" />
        <circle cx="16" cy="18" r="9.5" fill="#ffd98a" />
        <circle cx="13.5" cy="15.5" r="3.5" fill="#fff7dd" />
        <path d="M9 11C11 6 21 6 23 11H9Z" fill="#32233d" />
      </svg>
    </div>
  );
}

function PulsingArrow3D() {
  return (
    <svg className={styles.vacantArrowSvg} viewBox="0 0 64 68" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="arrow-3d-front" x1="16" y1="6" x2="48" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff0b8" />
          <stop offset="45%" stopColor="#ffb347" />
          <stop offset="100%" stopColor="#f26a21" />
        </linearGradient>
        <linearGradient id="arrow-3d-side" x1="32" y1="10" x2="54" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d9721e" />
          <stop offset="100%" stopColor="#8f320d" />
        </linearGradient>
      </defs>
      {/* 3D Extruded Back Layer */}
      <path
        d="M25 8C25 5.8 26.8 4 29 4H39C41.2 4 43 5.8 43 8V31H51.5C54.9 31 56.7 35 54.4 37.5L36.9 57.6C35.3 59.4 32.5 59.4 30.9 57.6L13.4 37.5C11.1 35 12.9 31 16.3 31H25V8Z"
        transform="translate(3 4)"
        fill="url(#arrow-3d-side)"
      />
      {/* 3D Front Beveled Layer */}
      <path
        d="M23 6C23 3.8 24.8 2 27 2H37C39.2 2 41 3.8 41 6V29H49.5C52.9 29 54.7 33 52.4 35.5L34.9 55.6C33.3 57.4 30.5 57.4 28.9 55.6L11.4 35.5C9.1 33 10.9 29 14.3 29H23V6Z"
        fill="url(#arrow-3d-front)"
        stroke="#ffe8be"
        strokeWidth="1.5"
      />
      {/* Specular Highlight */}
      <rect x="26" y="6" width="4" height="22" rx="2" fill="rgba(255, 255, 255, 0.52)" />
    </svg>
  );
}

export function BusinessStreet({ onSelect }: { onSelect: (business: string) => void }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 });

  const sunX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const sunY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const cloudsX = useTransform(smoothX, [-1, 1], [18, -18]);
  const cloudsY = useTransform(smoothY, [-1, 1], [6, -6]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const scrollStreet = (direction: number) => {
    viewportRef.current?.scrollBy({ left: direction * 260, behavior: "smooth" });
  };

  return (
    <section
      id="rua-sistemas"
      className={`street-showcase-section ${styles.streetSection}`}
      aria-labelledby="street-title"
    >
      <div className={styles.streetHeader}>
        <span className="section-badge">Avenida Mente Binária</span>
        <h2 id="street-title">Um sistema pra cada tipo de negócio! Qual o seu?</h2>
        <p>
          Clique em uma fachada para conhecer o sistema — ou reserve o terreno vazio para construirmos o seu.
        </p>
      </div>

      <div className={styles.streetControls} aria-label="Navegar pela rua de sistemas">
        <button
          type="button"
          className={styles.streetControlBtn}
          onClick={() => scrollStreet(-1)}
          aria-label="Rolar rua para a esquerda"
        >
          ←
        </button>
        <button
          type="button"
          className={styles.streetControlBtn}
          onClick={() => scrollStreet(1)}
          aria-label="Rolar rua para a direita"
        >
          →
        </button>
      </div>

      <div
        className={styles.streetStage}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Entardecer Sky & Parallax Layer */}
        <div className={styles.skyLayer} aria-hidden="true">
          <div className={styles.stars} />

          <motion.div
            className={styles.sunWrap}
            style={reducedMotion ? undefined : { x: sunX, y: sunY }}
          >
            <div className={styles.sunGlow} />
            <svg className={styles.sunSvg} viewBox="0 0 120 120" fill="none">
              <defs>
                <radialGradient id="sunset-sun-core" cx="42%" cy="38%" r="60%">
                  <stop offset="0%" stopColor="#fff3c4" />
                  <stop offset="48%" stopColor="#ffb74d" />
                  <stop offset="100%" stopColor="#e85d22" />
                </radialGradient>
              </defs>
              <path
                d="M60 6L71 19L88 15L92 32L108 38L102 55L114 67L101 79L105 96L88 99L81 115L64 109L52 119L40 106L23 110L19 93L3 87L9 70L0 57L12 45L8 28L25 24L32 9L49 15L60 6Z"
                fill="#f28c38"
                opacity="0.88"
              />
              <circle cx="60" cy="60" r="36" fill="url(#sunset-sun-core)" />
            </svg>
          </motion.div>

          <motion.div
            className={styles.cloudTrack}
            style={reducedMotion ? undefined : { x: cloudsX, y: cloudsY }}
          >
            <DuskCloud className={`${styles.cloud} ${styles.cloudOne}`} idPrefix="cloud-1" />
            <DuskCloud className={`${styles.cloud} ${styles.cloudTwo}`} idPrefix="cloud-2" />
            <DuskCloud className={`${styles.cloud} ${styles.cloudThree}`} idPrefix="cloud-3" />
            <DuskCloud className={`${styles.cloud} ${styles.cloudFour}`} idPrefix="cloud-4" />
          </motion.div>

          <div className={styles.horizonHills} />
        </div>

        {/* Interactive Street Track */}
        <div className={styles.streetViewport} ref={viewportRef}>
          <div className={styles.streetTrack}>
            <div className={styles.roadBackdrop} aria-hidden="true">
              <div className={styles.sidewalk} />
              <div className={styles.curb} />
              <div className={styles.asphalt}>
                <span className={styles.passingLight} />
                <span className={`${styles.passingLight} ${styles.passingLightSecondary}`} />
              </div>
            </div>

            {STREET_LOTS.map((lot, index) => {
              const cardInner = (
                <>
                  <div
                    className={`${styles.buildingVisual} ${
                      lot.isVacant ? styles.vacantBuildingVisual : ""
                    }`}
                  >
                    <span className={styles.buildingAura} aria-hidden="true" />

                    {lot.isVacant && (
                      <>
                        <span className={styles.vacantSpotlight} aria-hidden="true" />
                        <div className={styles.vacantBeacon} aria-hidden="true">
                          <span className={styles.vacantBadge}>Vamos construir o seu?</span>
                          <div className={styles.vacantArrowWrap}>
                            <PulsingArrow3D />
                          </div>
                        </div>
                      </>
                    )}

                    <Image
                      src={lot.image}
                      alt={lot.alt}
                      width={lot.width}
                      height={lot.height}
                      className={styles.buildingImage}
                      sizes="(max-width: 1023px) 220px, 224px"
                    />
                  </div>

                  <div className={styles.lotLabelCard}>
                    <span className={styles.lotSegment}>{lot.segment}</span>
                    <strong className={styles.lotTitle}>{lot.title}</strong>
                    <span
                      className={`${styles.lotPill} ${
                        lot.isVacant
                          ? styles.lotPillVacant
                          : lot.isLive
                          ? styles.lotPillLive
                          : styles.lotPillSoon
                      }`}
                    >
                      {lot.pillText}
                    </span>
                  </div>
                </>
              );

              return (
                <React.Fragment key={lot.id}>
                  <div className={styles.lotItem}>
                    {lot.href ? (
                      <a
                        href={lot.href}
                        className={styles.lotTrigger}
                        aria-label={`${lot.title} (${lot.segment}): conhecer sistema`}
                      >
                        {cardInner}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className={styles.lotTrigger}
                        onClick={() => onSelect(lot.selectKey ?? lot.segment)}
                        aria-label={
                          lot.isVacant
                            ? "Terreno vazio: vamos construir o seu sistema?"
                            : `${lot.title} (${lot.segment}): saber mais`
                        }
                      >
                        {cardInner}
                      </button>
                    )}
                  </div>

                  {index < STREET_LOTS.length - 1 && (
                    <div className={styles.propSlot} aria-hidden="true">
                      {index % 2 === 0 ? (
                        <DuskTree idPrefix={`tree-${index}`} />
                      ) : (
                        <StreetLamp />
                      )}
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
