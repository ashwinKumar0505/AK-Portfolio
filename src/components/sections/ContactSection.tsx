import { useState } from "react";
import { Check, Copy, Download, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "../../data/profile";
import { SectionContainer } from "../common/SectionContainer";
import { GitHubIcon, LinkedInIcon } from "../common/SocialIcons";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <SectionContainer
      id="contact"
      title="Let's Build Something Meaningful"
      subtitle="I'm open to senior engineering opportunities, technical collaborations, and conversations about building impactful digital products."
      className="border-t border-line"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <div className="surface-card rounded-2xl p-4 sm:p-6">
            <h3 className="text-base font-semibold text-ink">Direct Channels</h3>
            <div className="mt-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas/60 px-3 py-3 sm:gap-3 sm:px-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-ink hover:text-accent-strong"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-accent-strong"
                    aria-hidden="true"
                  />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("email", PROFILE.email)}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink-secondary hover:border-line-strong hover:text-ink"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[color:var(--status-positive)]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas/60 px-3 py-3 sm:gap-3 sm:px-4">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-ink tabular-nums hover:text-accent-strong"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-accent-strong"
                    aria-hidden="true"
                  />
                  <span className="truncate">{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink-secondary hover:border-line-strong hover:text-ink"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[color:var(--status-positive)]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-line bg-canvas/60 px-4 py-3 text-sm text-ink-secondary">
                <MapPin
                  className="h-4 w-4 shrink-0 text-accent-strong"
                  aria-hidden="true"
                />
                <span>{PROFILE.location}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-canvas/60 px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent hover:text-accent-strong"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-canvas/60 px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent hover:text-accent-strong"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>

              <a
                href={PROFILE.resumePath}
                download="Ashwin_Kumar_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line-strong bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:border-accent hover:text-accent-strong"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Résumé (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </SectionContainer>
  );
}
