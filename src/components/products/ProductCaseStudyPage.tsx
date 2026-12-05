import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getProductBySlug } from "../../data/products";
import { TechTag } from "../common/TechTag";
import { BrowserFrame } from "./BrowserFrame";

export function ProductCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const { caseStudy } = product;

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <Link
          to="/#products"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all products</span>
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface p-2">
              <img
                src={product.logo}
                alt={`${product.name} logo`}
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-medium text-ink-muted">
                {product.category}
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {product.name} — {product.headline}
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-ink-secondary">
            {product.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={product.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-90"
              style={{ backgroundColor: product.accentHex }}
            >
              <span>{product.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="inline-flex items-center gap-2 text-sm text-ink-muted">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: product.accentHex }}
              />
              <span>Independent Live Product ({product.displayUrl})</span>
            </span>
          </div>
        </header>

        <div className="mt-10">
          <BrowserFrame
            url={product.displayUrl}
            screenshot={product.screenshot}
            alt={product.screenshotAlt}
            accentHex={product.accentHex}
          />
          {product.disclaimer ? (
            <p className="mt-3 text-xs text-ink-muted">{product.disclaimer}</p>
          ) : null}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {product.technologies.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>

        <div className="mt-12 space-y-10">
          <section className="surface-card rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">
              Problem Being Solved
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {caseStudy.problem}
            </p>
          </section>

          <section className="surface-card rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">
              Product Capabilities
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {caseStudy.capabilitiesSummary}
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {product.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2 text-sm text-ink-secondary"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: product.accentHex }}
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">
              My Role &amp; Responsibilities
            </h2>
            <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-ink-muted">
              {caseStudy.roleAndResponsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">
              Architecture &amp; Technology Decisions
            </h2>
            <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-ink-muted">
              {caseStudy.architectureDecisions.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">
              Engineering Challenges
            </h2>
            <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-ink-muted">
              {caseStudy.engineeringChallenges.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">
              Deployment &amp; Maintenance
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {caseStudy.deploymentAndMaintenance}
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
