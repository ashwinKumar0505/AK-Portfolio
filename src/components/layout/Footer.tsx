import { ArrowUp, Mail } from "lucide-react";
import { PROFILE } from "../../data/profile";
import { PRODUCTS } from "../../data/products";
import { GitHubIcon, LinkedInIcon } from "../common/SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-canvas text-xs font-bold text-accent-strong">
                {PROFILE.shortName}
              </span>
              <span className="text-base font-semibold text-ink">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
              Senior Frontend Engineer &amp; Product Builder based in{" "}
              {PROFILE.location}. 7+ years in web engineering and 2+ years of
              technical leadership across scalable React architectures, fintech
              systems, and independent digital products.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-ink">Navigation</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              <li>
                <a href="/#products" className="hover:text-ink">
                  Products
                </a>
              </li>
              <li>
                <a href="/#experience" className="hover:text-ink">
                  Experience
                </a>
              </li>
              <li>
                <a href="/#skills" className="hover:text-ink">
                  Technical Expertise
                </a>
              </li>
              <li>
                <a href="/#about" className="hover:text-ink">
                  About Me
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-ink">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-ink">Live Products</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <a
                    href={product.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink"
                  >
                    {product.name} — {product.displayUrl}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-ink-muted">
            © {year} {PROFILE.name}. Crafted with React, TypeScript &amp; Tailwind CSS.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ashwin Kumar on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ashwin Kumar on GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Ashwin Kumar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
