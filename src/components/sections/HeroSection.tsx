import { ArrowDownRight, ArrowRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "../../data/profile";
import { PRODUCTS } from "../../data/products";
import { GitHubIcon, LinkedInIcon } from "../common/SocialIcons";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="hero-radial-glow pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <span className="inline-flex items-center gap-2 font-medium text-[color:var(--status-positive)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-emerald-500"
                />
                <span>{PROFILE.availability}</span>
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-xl font-semibold tracking-tight text-accent-strong sm:text-2xl">
              {PROFILE.role}
            </p>

            <p className="mt-5 max-w-[60ch] text-base font-medium leading-relaxed text-ink sm:text-lg">
              {PROFILE.headline}
            </p>

            <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-ink-muted">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-strong"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Ashwin_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:border-accent hover:text-accent-strong"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Résumé</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1 px-2 py-2 text-sm font-medium text-ink-secondary underline-offset-4 transition-colors duration-150 hover:text-accent-strong hover:underline"
              >
                <span>Get in Touch</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-line pt-6 text-sm text-ink-muted">
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-ink"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-ink"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-ink"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 tabular-nums transition-colors duration-150 hover:text-ink"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="surface-card relative overflow-hidden rounded-2xl p-5 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-accent/15 blur-2xl"
              />

              <div className="relative flex flex-col items-center text-center">
                <div className="relative mb-5">
                  <div className="h-44 w-44 overflow-hidden rounded-2xl border border-line-strong bg-surface-elevated shadow-card sm:h-56 sm:w-56">
                    <picture>
                      <source srcSet={PROFILE.portraitWebp} type="image/webp" />
                      <img
                        src={PROFILE.portraitFallback}
                        alt="Ashwin Kumar — Senior Frontend Engineer & Product Builder"
                        width={224}
                        height={224}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover object-[50%_20%]"
                      />
                    </picture>
                  </div>
                </div>

                <p className="text-base font-semibold text-ink">
                  {PROFILE.name}
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  Technical Leadership · Frontend Architecture · AI Products
                </p>

                <div className="mt-6 w-full border-t border-line pt-5 text-left">
                  <p className="text-xs font-medium text-ink-muted">
                    Independent products shipped live
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {PRODUCTS.map((product) => (
                      <a
                        key={product.slug}
                        href={product.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-w-0 flex-col items-center gap-1.5 rounded-xl border border-line bg-canvas/60 px-1.5 py-2.5 text-center transition-colors duration-150 hover:border-line-strong sm:px-2.5 sm:py-3"
                      >
                        <img
                          src={product.logo}
                          alt={`${product.name} logo`}
                          width={26}
                          height={26}
                          loading="eager"
                          className="h-6 w-6 rounded object-contain"
                        />
                        <span className="text-xs font-medium text-ink-secondary group-hover:text-ink">
                          {product.name}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
