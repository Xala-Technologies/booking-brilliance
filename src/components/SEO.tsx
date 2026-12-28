import { useEffect } from "react";
import { HTML_LANG, OG_LOCALE, hreflangFor, isIndexableEnglish, localeFromPath, type Hreflang } from "@/lib/i18n";
import { entityLD } from "@/content/entity.mjs";

interface HowToStep {
  name: string;
  text: string;
}

interface ArticleMeta {
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  authorRole?: string;
  image?: string;
  articleSection?: string;
  keywords?: string[];
  wordCount?: number;
}

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  /** Use "article" for blog posts/case studies, "website" otherwise */
  ogType?: "website" | "article";
  /** Optional FAQ Q/A array — rendered as FAQPage JSON-LD */
  faq?: readonly { question: string; answer: string }[];
  /** Optional breadcrumb trail */
  breadcrumbs?: Array<{ name: string; url: string }>;
  /** Optional HowTo schema — for step-by-step content */
  howTo?: { name: string; description: string; steps: HowToStep[] };
  /** Optional Article schema — for blog posts */
  article?: ArticleMeta;
  /** Optional AboutPage flag — marks this as an about/colophon page */
  aboutPage?: boolean;
  /** Optional Service schema — for service offering pages */
  service?: boolean;
  /** Optional dateModified for WebPage JSON-LD (ISO date) */
  dateModified?: string;
  /**
   * hreflang alternates for a page whose pair is not in the static map —
   * blog posts, which pair by frontmatter and number in the hundreds.
   */
  alternates?: Hreflang[];
  /** Robots meta content. Default behaves as "index,follow". Pass "noindex,nofollow" for admin/internal routes. */
  robots?: string;
}

const DEFAULT_TITLE = "Digilist · Én plattform for alt som leies ut";
const DEFAULT_DESCRIPTION =
  "Selskapslokaler, idrettshaller, møterom, kantiner og kulturhus. Sanntidskalender, betaling, sesongleie og fakturering: én digital plattform for det norske utleiemarkedet.";
const DEFAULT_KEYWORDS =
  "booking, utleie, selskapslokale, kulturhus, idrettshall, møterom, kommune, kontorbygg, foreninger, Vipps, BankID, ID-porten, EHF, Peppol, ISO 27001, GDPR, universell utforming, bookingsystem, lokalbooking, ressurstyring, Norge";

const SEO = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  canonical = "https://info.digilist.no/",
  ogImage = "https://info.digilist.no/og-image.png",
  ogType = "website",
  faq,
  breadcrumbs,
  howTo,
  article,
  aboutPage,
  service,
  dateModified,
  alternates: explicitAlternates,
  robots,
}: SEOProps) => {
  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, property = false) => {
      const attribute = property ? "property" : "name";
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("keywords", keywords);
    // Every route is mirrored under /en, but only some have English copy. The
    // rest render the Norwegian component, and telling Google that is how a
    // staged translation turns into ninety duplicate pages.
    const staged = !isIndexableEnglish(
      typeof window === "undefined" ? "/" : window.location.pathname,
    );
    if (robots || staged) setMeta("robots", robots ?? "noindex,follow");
    setMeta("og:type", ogType, true);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:image", ogImage, true);
    setMeta("og:image:width", "1200", true);
    setMeta("og:image:height", "630", true);
    setMeta("og:image:alt", title, true);
    setMeta("og:url", canonical, true);
    // Locale comes from the URL, never from the visitor. `/en/pricing` is
    // English for everyone; a page whose language depended on who asked could
    // not be linked, cached or crawled.
    const path = typeof window === "undefined" ? "/" : window.location.pathname;
    const locale = localeFromPath(path);
    setMeta("og:locale", OG_LOCALE[locale], true);
    document.documentElement.setAttribute("lang", HTML_LANG[locale]);
    setMeta("og:site_name", "Digilist", true);
    setMeta("twitter:card", "summary_large_image", true);
    setMeta("twitter:title", title, true);
    setMeta("twitter:description", description, true);
    setMeta("twitter:image", ogImage, true);
    setMeta("twitter:image:alt", title, true);

    // Canonical
    let linkEl = document.querySelector('link[rel="canonical"]');
    if (!linkEl) {
      linkEl = document.createElement("link");
      linkEl.setAttribute("rel", "canonical");
      document.head.appendChild(linkEl);
    }
    // The canonical must be THIS page, not its Norwegian twin.
    //
    // Every route is mirrored under /en and renders the same component, so a
    // page that hardcodes `canonical="https://info.digilist.no/priser"` declares
    // that same canonical at /en/priser — telling Google the English page IS
    // the Norwegian one. The English site could never be indexed, however well
    // it was translated. Found by a sweep, on every mirrored page at once.
    //
    // Callers pass the Norwegian canonical, which is correct for the Norwegian
    // URL; on an English URL it is corrected here rather than in ninety
    // components.
    const selfCanonical =
      locale === "en" && !canonical.includes("/en")
        ? canonical.replace(/^https:\/\/info\.digilist\.no/, "https://info.digilist.no/en").replace(/\/en\/$/, "/en")
        : canonical;
    linkEl.setAttribute("href", selfCanonical);
    setMeta("og:url", selfCanonical, true);

    // hreflang. `hreflangFor` returns an empty list for a page with no
    // translation, and the existing tags are cleared first — otherwise a
    // client-side navigation from a translated page to an untranslated one
    // would leave the old page's alternates behind, telling Google this page
    // has an English version that is actually a different page entirely.
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    // An explicit pair wins: blog posts pair by frontmatter, which the static
    // page map cannot know about.
    const alternates: Hreflang[] = explicitAlternates ?? hreflangFor(path);
    for (const alt of alternates) {
      const link = document.createElement("link");
      link.setAttribute("rel", "alternate");
      link.setAttribute("hreflang", alt.hrefLang);
      link.setAttribute("href", alt.href);
      document.head.appendChild(link);
    }

    // Build all JSON-LD blocks.
    //
    // Organization + WebSite + SoftwareApplication describe the ENTITY, so
    // they are identical on every page and come from one shared module that
    // scripts/prerender.mjs also uses. Before hydration a crawler reads the
    // prerendered copy; after hydration this one replaces it. If those two
    // disagree — as they did — the entity is ambiguous exactly where it most
    // needs to be unambiguous.
    const blocks: object[] = [...entityLD(locale)];

    // FAQ
    if (faq && faq.length > 0) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: q.answer,
            // Follows the page, not the site. Hardcoding nb-NO here would file
            // an English post's answers as Norwegian, and would also disagree
            // with the prerendered copy scripts/prerender.mjs writes — the same
            // pre/post-hydration ambiguity the comment above exists to prevent.
            inLanguage: HTML_LANG[locale],
          },
        })),
      });
    }

    // BreadcrumbList
    if (breadcrumbs && breadcrumbs.length > 0) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.name,
          item: b.url,
        })),
      });
    }

    // HowTo
    if (howTo) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: howTo.name,
        description: howTo.description,
        inLanguage: "nb-NO",
        step: howTo.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      });
    }

    // Article (blog posts)
    if (article) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.headline,
        description: article.description,
        datePublished: article.datePublished,
        dateModified: article.dateModified || article.datePublished,
        author: {
          "@type": "Person",
          name: article.author,
          ...(article.authorRole ? { jobTitle: article.authorRole } : {}),
        },
        publisher: { "@id": "https://info.digilist.no/#organization" },
        mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
        ...(article.image
          ? {
              image: article.image.startsWith("http")
                ? article.image
                : `https://info.digilist.no${article.image}`,
            }
          : {}),
        articleSection: article.articleSection,
        keywords: article.keywords,
        ...(article.wordCount ? { wordCount: article.wordCount } : {}),
        inLanguage: "nb-NO",
      });
    }

    // AboutPage
    if (aboutPage) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        url: canonical,
        name: title,
        description: description,
        mainEntity: { "@id": "https://info.digilist.no/#organization" },
        inLanguage: "nb-NO",
      });
    }

    // Service
    if (service) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Booking Platform",
        provider: { "@id": "https://info.digilist.no/#organization" },
        areaServed: { "@type": "Country", name: "Norway" },
        availableLanguage: ["Norwegian", "English"],
        offers: {
          "@type": "Offer",
          priceCurrency: "NOK",
          availability: "https://schema.org/InStock",
        },
        category: "Software / SaaS",
        description: description,
        url: canonical,
      });
    }

    if (dateModified) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": canonical,
        url: canonical,
        name: title,
        description: description,
        dateModified,
        inLanguage: HTML_LANG[locale],
      });
    }

    // Remove every previous ld+json block — both prerendered (SSR) and
    // client-injected ones from an earlier render — so hydration doesn't
    // leave two copies of the same graph in the DOM, then write the fresh
    // set as one shared script. This is intentionally unscoped to any
    // script SEO.tsx wrote: any other ld+json a component adds to a page
    // that also renders SEO will be removed too, so all structured data
    // must be added via this component's `blocks` array, not a separate
    // <script> tag elsewhere.
    document
      .querySelectorAll('script[type="application/ld+json"]')
      .forEach((el) => el.remove());
    const script = document.createElement("script");
    script.setAttribute("type", "application/ld+json");
    script.setAttribute("data-seo", "true");
    script.textContent = JSON.stringify(blocks);
    document.head.appendChild(script);
  }, [
    title,
    description,
    keywords,
    canonical,
    ogImage,
    ogType,
    faq,
    breadcrumbs,
    howTo,
    article,
    aboutPage,
    service,
    dateModified,
  ]);

  return null;
};

export default SEO;
