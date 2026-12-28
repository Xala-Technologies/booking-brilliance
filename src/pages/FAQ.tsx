import { useMemo } from "react";
import { motion } from "framer-motion";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import {
  SectionRule,
  EditorialHeading,
  EditorialButton,
  ProgressRail,
} from "@/components/editorial";
import { FAQ_CATEGORIES, allFAQEntries } from "@/content/faq";
import { FAQ_CATEGORIES_EN, allFAQEntriesEn } from "@/content/faq.en";
import { useLocation } from "react-router-dom";
import { localeFromPath, localeHref } from "@/lib/i18n";
import { PricingSummaryBlock } from "@/components/PricingSummaryBlock";
import { t } from "@/lib/copy";
import { getFraunces } from "@/lib/fonts";
import { staggerParent, staggerChild, viewportOnce } from "@/lib/motion";
import { openChatbot } from "@/lib/chatbot/open";

const FAQ = () => {
  // The mirror renders THIS component at /en/faq, so the corpus and the chrome
  // both have to follow the URL. Without it the English FAQ was the Norwegian
  // one at an English address — indexable, and duplicate.
  const locale = localeFromPath(useLocation().pathname);
  const categories = locale === "en" ? FAQ_CATEGORIES_EN : FAQ_CATEGORIES;
  const entries = locale === "en" ? allFAQEntriesEn() : allFAQEntries();
  const faqForSEO = useMemo(
    () => entries.map((e) => ({ question: e.q, answer: e.a })),
    [entries],
  );

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title={t(locale, "faqPage.title")}
        description={t(locale, "faqPage.description")}
        canonical={locale === "en" ? "https://info.digilist.no/en/faq" : "https://info.digilist.no/faq"}
        breadcrumbs={[
          { name: "Hjem", url: "https://info.digilist.no/" },
          { name: "FAQ", url: "https://info.digilist.no/faq" },
        ]}
        faq={faqForSEO}
      />
      <ProgressRail />
      <Navbar />

      <PageTransition>
        <main id="main">
        <section className="pt-28 lg:pt-32 pb-14 lg:pb-20 bg-paper">
          <div className="container mx-auto md:px-8 lg:px-12">
            <SectionRule label="DIGILIST · FAQ" />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-gutter mb-12">
              <div className="lg:col-span-8">
                <EditorialHeading as="h1" size="display">
                  {t(locale, "faqPage.h1")}{" "}
                  <em
                    className="italic"
                    style={{ fontVariationSettings: getFraunces("display") }}
                  >
                    {t(locale, "faqPage.h1em")}
                  </em>
                  .
                </EditorialHeading>
                <p className="mt-6 text-xl text-ink-soft measure leading-relaxed">
                  {t(locale, "faqPage.lede")}
                </p>
              </div>
            </div>

            <nav
              aria-label={t(locale, "faqPage.categories")}
              className="border-t border-rule pt-6 pb-10"
            >
              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={staggerParent}
                className="flex flex-wrap gap-x-2 gap-y-3"
              >
                {categories.map((cat) => (
                  <motion.li key={cat.id} variants={staggerChild}>
                    <a
                      href={`#${cat.id}`}
                      className="group inline-flex items-center gap-2 px-3 py-1.5 border border-hairline-strong rounded-sm editorial-mono-caption text-accent-text hover:bg-paper-deep hover:border-ink transition-colors"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block w-1.5 h-1.5 rounded-full bg-accent-text opacity-50 group-hover:opacity-100 transition-opacity"
                      />
                      {cat.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>

            <div className="space-y-16 lg:space-y-24">
              {categories.map((cat) => (
                <section
                  key={cat.id}
                  id={cat.id}
                  aria-labelledby={`${cat.id}-heading`}
                  className="scroll-mt-32"
                >
                  <div className="border-t border-rule pt-8">
                    <span className="editorial-mono-caption text-accent-text">
                      {cat.label}
                    </span>
                    <h2
                      id={`${cat.id}-heading`}
                      className="font-serif text-3xl lg:text-5xl text-ink mt-3 mb-4"
                      style={{
                        fontVariationSettings: getFraunces("section"),
                        letterSpacing: "-0.015em",
                        lineHeight: 1.05,
                      }}
                    >
                      {cat.label}
                    </h2>
                    <p className="text-lg text-ink-soft measure leading-relaxed mb-10">
                      {cat.description}
                    </p>

                    <motion.dl
                      initial="hidden"
                      whileInView="visible"
                      viewport={viewportOnce}
                      variants={staggerParent}
                      className="border-t border-rule"
                    >
                      {cat.questions.map((entry, idx) => (
                        <motion.div
                          key={`${cat.id}-${idx}`}
                          variants={staggerChild}
                          className="group border-b border-rule py-8 lg:py-10 grid lg:grid-cols-12 gap-4 lg:gap-gutter hover:bg-paper-deep/30 transition-colors duration-quick ease-editorial"
                        >
                          <dt className="lg:col-span-5">
                            <h3
                              className="font-serif text-2xl lg:text-3xl text-ink transition-transform duration-normal ease-editorial group-hover:translate-x-1"
                              style={{
                                fontVariationSettings: getFraunces("sub"),
                                lineHeight: 1.15,
                              }}
                            >
                              {entry.q}
                            </h3>
                          </dt>
                          <dd className="lg:col-span-7">
                            <p className="text-base lg:text-lg text-ink-soft measure leading-relaxed">
                              {entry.a}
                            </p>
                          </dd>
                        </motion.div>
                      ))}
                    </motion.dl>
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-20 lg:mt-28 border-t border-rule pt-12">
              <div className="grid lg:grid-cols-12 gap-6 lg:gap-gutter items-end">
                <div className="lg:col-span-8">
                  <span className="editorial-mono-caption text-accent-text">
                    {t(locale, "faqPage.stillQuestions")}
                  </span>
                  <h2
                    className="font-serif text-3xl lg:text-5xl text-ink mt-3"
                    style={{
                      fontVariationSettings: getFraunces("section"),
                      letterSpacing: "-0.015em",
                      lineHeight: 1.05,
                    }}
                  >
                    {t(locale, "faqPage.talkHeading")}
                  </h2>
                  <p className="mt-4 text-lg text-ink-soft measure leading-relaxed">
                    {t(locale, "faqPage.talkBody")}
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
                  <EditorialButton variant="primary" size="md" href={localeHref("/book-demo", locale)}>
                    {t(locale, "nav.bookDemo")}
                  </EditorialButton>
                  <EditorialButton
                    variant="outline"
                    size="md"
                    onClick={() => openChatbot({ mode: "chat" })}
                  >
                    {t(locale, "faqPage.talkCta")}
                  </EditorialButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing summary block */}
        <PricingSummaryBlock />
      </main>
      </PageTransition>

      <Footer />
    </div>
  );
};

export default FAQ;
