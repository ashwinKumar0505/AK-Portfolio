import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Check } from "lucide-react";
import type { ProductItem } from "../../data/products";
import { TechTag } from "../common/TechTag";
import { BrowserFrame } from "./BrowserFrame";

interface ProductCardProps {
  product: ProductItem;
  reversed?: boolean;
}

export function ProductCard({ product, reversed = false }: ProductCardProps) {
  return (
    <article className="surface-card surface-card-interactive group overflow-hidden rounded-2xl p-4 sm:p-7">
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-9">
        <div className={`min-w-0 lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
          <BrowserFrame
            url={product.displayUrl}
            screenshot={product.screenshot}
            alt={product.screenshotAlt}
            accentHex={product.accentHex}
          />
          {product.disclaimer ? (
            <p className="mt-2.5 text-xs text-ink-muted">{product.disclaimer}</p>
          ) : null}
        </div>

        <div className={`min-w-0 lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-elevated p-1.5">
                <img
                  src={product.logo}
                  alt={`${product.name} logo`}
                  width={28}
                  height={28}
                  loading="lazy"
                  className="h-7 w-7 rounded object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {product.name}
                </h3>
                <p className="text-xs font-medium text-ink-muted">
                  {product.category}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: product.accentHex }}
              />
              <span>Live Product</span>
            </span>
          </div>

          <p className="mt-4 text-base font-semibold text-ink">
            {product.headline}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
            {product.description}
          </p>

          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {product.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-center gap-2 text-sm text-ink-secondary"
              >
                <Check
                  className="h-4 w-4 shrink-0"
                  style={{ color: product.accentHex }}
                  aria-hidden="true"
                />
                <span>{capability}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {product.technologies.map((tech) => (
              <TechTag key={tech} label={tech} />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
            <a
              href={product.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-90"
              style={{ backgroundColor: product.accentHex }}
            >
              <span>{product.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              to={`/products/${product.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface-elevated/60 px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent hover:text-accent-strong"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Case Study</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
