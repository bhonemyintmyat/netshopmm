"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import ProductCard, { type CardExpand } from "./ProductCard";
import { categories, products, type ProductCategory } from "@/data/products";
import { useLanguage } from "@/i18n/LanguageProvider";

type Filter = ProductCategory | "All";
type ActiveCard = { id: string; expand?: CardExpand };

export default function ProductCatalog() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<ActiveCard | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLElement>());

  const visible = filter === "All" ? products : products.filter((product) => product.category === filter);
  const visibleKey = visible.map((product) => product.slug).join("|");

  const registerCard = useCallback((slug: string, node: HTMLElement | null) => {
    if (node) {
      cardRefs.current.set(slug, node);
    } else {
      cardRefs.current.delete(slug);
    }
  }, []);

  const clearActive = useCallback(() => {
    activeIdRef.current = null;
    setActive(null);
  }, []);

  // An active card grows to two columns like the old featured card, without
  // reflowing the grid: it overflows over its neighbour and keeps its row
  // height, so nothing else moves while the pointer moves between cards.
  const computeExpand = useCallback((slug: string): CardExpand | undefined => {
    const grid = gridRef.current;
    const card = cardRefs.current.get(slug);
    if (!grid || !card || !card.isConnected) return undefined;

    const styles = getComputedStyle(grid);
    const tracks = styles.gridTemplateColumns.split(/\s+/).filter(Boolean).map(parseFloat);
    if (tracks.length < 2) return undefined;

    const gap = parseFloat(styles.columnGap) || 0;
    const paddingLeft = parseFloat(styles.paddingLeft) || 0;
    const cardLeft = card.getBoundingClientRect().left;
    let left = grid.getBoundingClientRect().left + paddingLeft;
    let column = 0;
    let closest = Infinity;
    for (let i = 0; i < tracks.length; i += 1) {
      const distance = Math.abs(left - cardLeft);
      if (distance < closest) {
        closest = distance;
        column = i;
      }
      left += tracks[i] + gap;
    }

    return {
      direction: column >= tracks.length - 1 ? "left" : "right",
      minHeight: card.getBoundingClientRect().height,
    };
  }, []);

  const activate = useCallback(
    (slug: string) => {
      if (activeIdRef.current === slug) return;
      const expand = computeExpand(slug);
      activeIdRef.current = slug;
      setActive({ id: slug, expand });
    },
    [computeExpand],
  );

  const deactivate = useCallback((slug: string) => {
    if (activeIdRef.current !== slug) return;
    activeIdRef.current = null;
    setActive(null);
  }, []);

  useEffect(() => {
    // Center-of-screen activation is for touch devices only; on laptops, cards
    // activate on hover/click so scrolling never changes them.
    if (!window.matchMedia("(hover: none)").matches) return;

    const elements = Array.from(cardRefs.current.values());
    if (elements.length === 0) return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.cardId;
          if (!id) continue;

          if (entry.isIntersecting) {
            ratios.set(id, entry.intersectionRatio);
          } else {
            ratios.delete(id);
          }
        }

        if (ratios.size === 0) {
          if (activeIdRef.current !== null) {
            activeIdRef.current = null;
            setActive(null);
          }
          return;
        }

        let nextId: string | null = null;
        let nextRatio = -1;
        ratios.forEach((ratio, id) => {
          if (ratio > nextRatio) {
            nextRatio = ratio;
            nextId = id;
          }
        });

        if (nextId && nextId !== activeIdRef.current) {
          activeIdRef.current = nextId;
          setActive({ id: nextId, expand: computeExpand(nextId) });
        }
      },
      {
        rootMargin: "-40% 0px -40% 0px",
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [visibleKey, computeExpand]);

  useEffect(() => {
    if (!active?.expand) return;
    const grid = gridRef.current;
    if (!grid) return;

    let width = grid.clientWidth;
    const observer = new ResizeObserver(() => {
      if (Math.abs(grid.clientWidth - width) > 2) {
        width = grid.clientWidth;
        activeIdRef.current = null;
        setActive(null);
      }
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, [active?.expand]);

  function handleFilter(category: Filter) {
    setFilter(category);
    clearActive();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("k103")}>
        {categories.map((category) => {
          const isActive = filter === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleFilter(category)}
              className={`min-h-11 rounded-full border px-5 py-2 text-[0.92rem] font-bold transition-colors ${
                isActive
                  ? "border-dark bg-dark text-neon shadow-[0_0_18px_rgba(163,230,53,0.22)]"
                  : "border-line bg-transparent text-muted hover:border-emerald hover:text-emerald"
              }`}
            >
              {category === "All" ? t("k104") : category}
            </button>
          );
        })}
        <p className="ml-auto hidden text-sm font-semibold text-muted sm:block" role="status">
          {visible.length} {t(visible.length === 1 ? "k105" : "k106")}
        </p>
      </div>

      {visible.length > 0 ? (
        <div ref={gridRef} className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => {
            const cardActive = active?.id === product.slug;
            return (
              <ProductCard
                key={product.slug}
                product={product}
                active={cardActive}
                expand={cardActive ? active.expand : undefined}
                onActivate={activate}
                onDeactivate={deactivate}
                registerRef={registerCard}
              />
            );
          })}
        </div>
      ) : (
        <div className="mt-7 rounded-card border border-dashed border-line bg-ivory-soft/60 p-10 text-center">
          <p className="text-lg font-bold text-ink">{t("k107")}</p>
          <p className="mt-2 text-sm text-muted">{t("k108")}</p>
          <Link
            href="/#order"
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-emerald px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-deep"
          >
            {t("k109")}
          </Link>
        </div>
      )}
    </div>
  );
}
