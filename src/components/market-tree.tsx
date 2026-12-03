"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./market-tree.module.css";

const SEGMENT_LANDINGS = new Map<string, { href: string; name: string }>([
  ["Autoel\u00e9trica", { href: "https://mboficina.mentebinaria.com/", name: "MB Garage" }],
  ["Oficina", { href: "https://mboficina.mentebinaria.com/", name: "MB Garage" }],
  ["Lava-jato", { href: "https://lavajato-steel.vercel.app/", name: "Lava-jato" }],
  ["Roupas", { href: "https://mbcloset.vercel.app/", name: "MB Closet" }],
  ["\u00d3tica", { href: "https://mboptical.mentebinaria.com", name: "MB Optical" }],
  ["Presentes", { href: "https://mbgift.vercel.app/", name: "MB Gift" }],
  ["Academia", { href: "https://personaltrainer-pink.vercel.app", name: "Acessar" }],
  ["Personal trainer", { href: "https://personaltrainer-pink.vercel.app", name: "Acessar" }],
]);

const ROW_HEIGHT = 64;
const CENTER_Y = 32;

function MarketBranch({ business, index, onSelect }: {
  business: string;
  index: number;
  onSelect: (business: string) => void;
}) {
  const landing = SEGMENT_LANDINGS.get(business);
  const nodeContent = (
    <>
      <span className={styles["market-node-light"]} aria-hidden="true" />
      <span>{business}</span>
      {landing && <span className={styles["market-node-badge"]}>{landing.name}</span>}
      <span className={styles["market-node-arrow"]} aria-hidden="true">&#8599;</span>
    </>
  );
  const y = CENTER_Y + (index + 1) * ROW_HEIGHT;
  const previousY = y - ROW_HEIGHT;
  const trunkPath = index === 0
    ? `M 90 32 H 52 Q 32 32 32 52 V ${y}`
    : `M 32 ${previousY} V ${y}`;

  const branchStyle = {
    "--branch-index": index,
  } as CSSProperties;

  const nodeStyle = {
    top: y - CENTER_Y,
    "--branch-index": index,
  } as CSSProperties;

  return (
    <>
      <svg
        className={styles["market-tree-wires"]}
        style={branchStyle}
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path fill="none" pathLength={1} d={trunkPath} />
        <path fill="none" pathLength={1} d={`M 32 ${y} H 90`} />
        <circle cx="32" cy={y} r="3" />
      </svg>
      <div className={styles["market-branch-node"]} style={nodeStyle}>
        {landing ? (
          <a
            href={landing.href}
            className={`${styles["market-business"]} ${styles["market-business-live"]}`}
            aria-label={`${business}: conhecer ${landing.name}`}
          >
            {nodeContent}
          </a>
        ) : (
          <button type="button" className={styles["market-business"]} onClick={() => onSelect(business)}>
            {nodeContent}
          </button>
        )}
      </div>
    </>
  );
}

export function MarketTree({ group, businesses, onSelect }: {
  group: string;
  businesses: string[];
  onSelect: (business: string) => void;
}) {
  const treeRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = treeRef.current;
    if (!element) return;

    const checkVisibility = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setRevealed(true);
        return true;
      }
      if (element.getBoundingClientRect().top < window.innerHeight * 0.96) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkVisibility()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" },
    );

    observer.observe(element);

    const handlePageShow = () => {
      if (checkVisibility()) observer.disconnect();
    };
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      observer.disconnect();
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);

  return (
    <article
      ref={treeRef}
      className={`${styles["market-tree"]} ${revealed ? styles["is-revealed"] : ""}`}
      aria-label={`Segmentos de ${group}`}
      style={{ height: (businesses.length + 1) * ROW_HEIGHT }}
    >
      <h3 className={styles["market-group"]}>
        <span className={styles["market-root-icon"]} aria-hidden="true">&#10022;</span>
        {group}
      </h3>
      {businesses.map((business, index) => (
        <MarketBranch key={business} business={business} index={index} onSelect={onSelect} />
      ))}
    </article>
  );
}
