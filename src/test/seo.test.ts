import { getSeoForPath, renderHeadTags } from "../utils/seo";

describe("SEO & Structured Data", () => {
  it("builds homepage metadata with Person, WebSite, and SoftwareApplication JSON-LD", () => {
    const seo = getSeoForPath("/");
    expect(seo.title).toBe(
      "Ashwin Kumar | Senior Frontend Engineer & Product Builder"
    );
    expect(seo.canonical).toBe("https://jjashwinkumar.vercel.app/");
    expect(seo.jsonLd.length).toBe(5);
    expect(seo.jsonLd[0]["@type"]).toBe("Person");
    expect(seo.jsonLd[1]["@type"]).toBe("WebSite");

    const headHtml = renderHeadTags(seo);
    expect(headHtml).toContain('property="og:title"');
    expect(headHtml).toContain('name="twitter:card"');
    expect(headHtml).toContain('application/ld+json');
  });

  it("builds unique metadata for each product case study route", () => {
    for (const slug of ["snapcode", "tradedia", "jobdia"]) {
      const seo = getSeoForPath(`/products/${slug}`);
      expect(seo.canonical).toBe(
        `https://jjashwinkumar.vercel.app/products/${slug}`
      );
      expect(seo.ogType).toBe("article");
      expect(seo.jsonLd[0]["@type"]).toBe("SoftwareApplication");
    }
  });
});
