import { Link } from "react-router-dom";
import {
  SectionRule,
  EditorialHeading,
  EditorialButton,
} from "@/components/editorial";
import { getFraunces } from "@/lib/fonts";
import { PRIVATE_PLANS } from "@/content/pricing";
import {
  OSLO_CTR_H1,
  OSLO_CTR_INTRO,
  OSLO_CTR_FAQ,
} from "@/content/lokalerByerOsloCtr";

const bodyClass = "text-lg text-ink-soft leading-relaxed measure";

const OSLO_PLAN_VENUES: Record<"small" | "medium" | "large", string> = {
  small: "1 lokale",
  medium: "2 til 3 lokaler",
  large: "4 eller flere lokaler",
};

export function LokalerTilLeieByOsloEnriched() {
  return (
    <>
      <section className="pt-28 lg:pt-32 pb-12 lg:pb-16 bg-paper">
        <div className="container mx-auto md:px-8 lg:px-12">
          <SectionRule label="LOKALER TIL LEIE · OSLO" />
          <EditorialHeading as="h1" size="hero" className="mb-6">
            {OSLO_CTR_H1}
          </EditorialHeading>
          <p className="text-xl text-ink-soft leading-relaxed measure mb-8">
            {OSLO_CTR_INTRO}
          </p>
          <EditorialButton
            variant="primary"
            size="lg"
            href="https://app.digilist.no"
            target="_blank"
            rel="noopener noreferrer"
          >
            Se lokaler i Oslo
          </EditorialButton>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-paper-tinted border-y border-rule">
        <div className="container mx-auto md:px-8 lg:px-12 max-w-4xl">
          <EditorialHeading as="h2" size="section" className="mb-4">
            Private og kommunale lokaler i Oslo
          </EditorialHeading>
          <div className="space-y-4">
            <p className={bodyClass}>
              Private lokaler setter egne regler og priser. Kommunale lokaler følger
              kommunens regler, og trenger ofte en forespørsel eller godkjenningsvei
              før du får leie.
            </p>
            <p className={bodyClass}>
              Digilist kan vise begge. Bookingstatusen avhenger fortsatt av om lokalet
              er hentet av utleier og gjort bookbart. Filtrer på type og kapasitet, og
              les det enkelte kortet før du går videre. Overblikket over alle
              lokaltyper ligger på{" "}
              <Link
                to="/leie"
                className="text-accent-text hover:underline underline-offset-4 decoration-[0.5px]"
              >
                Lokaler til leie
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-paper">
        <div className="container mx-auto md:px-8 lg:px-12 max-w-4xl">
          <EditorialHeading as="h2" size="section" className="mb-4">
            Lokaltyper du kan filtrere på
          </EditorialHeading>
          <div className="space-y-4">
            <p className={bodyClass}>
              På Oslo-siden finner du blant annet festlokale, selskapslokale, møterom,
              kulturhus og hall. Bruk filtrene etter det du faktisk skal gjøre, ikke
              etter det fineste bildet.
            </p>
            <p className={bodyClass}>
              Trenger du fest, start i{" "}
              <Link
                to="/leie/selskapslokale"
                className="text-accent-text hover:underline underline-offset-4 decoration-[0.5px]"
              >
                selskapslokale
              </Link>
              . For møterom gjelder samme regel: prisen og ledigheten sitter på
              det enkelte lokalet, ikke som ett felles Oslo-tall.
              En{" "}
              <Link
                to="/blogg/hva-koster-det-a-leie-selskapslokale-eller-moterom"
                className="text-accent-text hover:underline underline-offset-4 decoration-[0.5px]"
              >
                guide til hva det koster å leie selskapslokale eller møterom
              </Link>{" "}
              forklarer hvordan du leser pris uten å anta en dagspris for hele byen.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-paper-tinted border-y border-rule">
        <div className="container mx-auto md:px-8 lg:px-12 max-w-4xl">
          <EditorialHeading as="h2" size="section" className="mb-4">
            Bookbart med Vipps, eller bare en oppføring
          </EditorialHeading>
          <div className="space-y-4">
            <p className={bodyClass}>
              Når utleier har hentet oppføringen, fylt ut lokalet og åpnet kalenderen,
              kan Vipps- og kortbooking åpnes. Da ser du ledighet på det lokalet, og
              kan booke der det er gjort bookbart.
            </p>
            <p className={bodyClass}>
              Når lokalet ikke er hentet, er kortet fortsatt en oppføring du kan se.
              Det er ikke Vipps-bookbart. Send forespørsel der booking ikke er åpen,
              og anta ikke at hele Oslo-katalogen er bookbar akkurat nå.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-paper">
        <div className="container mx-auto md:px-8 lg:px-12 max-w-4xl">
          <EditorialHeading as="h2" size="section" className="mb-4">
            Hva Digilist koster for utleiere
          </EditorialHeading>
          <p className={`${bodyClass} mb-6`}>
            Digilist er et abonnement for utleiere, ikke en andel av bookingen.
            Publiserte private planer:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-lg text-ink-soft measure mb-6">
            {PRIVATE_PLANS.map((plan) => (
              <li key={plan.id}>
                {plan.name} {plan.priceKr.toLocaleString("nb-NO")} kr/mnd (
                {OSLO_PLAN_VENUES[plan.id]})
              </li>
            ))}
          </ul>
          <p className={bodyClass}>
            Kommune og skreddersøm: kontakt oss. Full oversikt ligger på{" "}
            <Link
              to="/priser"
              className="text-accent-text hover:underline underline-offset-4 decoration-[0.5px]"
            >
              Priser
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-paper-tinted border-y border-rule">
        <div className="container mx-auto md:px-8 lg:px-12 max-w-4xl">
          <EditorialHeading as="h2" size="section" className="mb-8">
            Ofte stilte spørsmål
          </EditorialHeading>
          <dl className="space-y-8">
            {OSLO_CTR_FAQ.map((q) => (
              <div key={q.question} className="border-b border-rule pb-8 last:border-0">
                <dt
                  className="font-serif text-xl lg:text-2xl text-ink mb-3"
                  style={{
                    fontVariationSettings: getFraunces("section"),
                    letterSpacing: "-0.015em",
                  }}
                >
                  {q.question}
                </dt>
                <dd className="text-base lg:text-lg text-ink-soft leading-relaxed measure">
                  {q.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-paper">
        <div className="container mx-auto md:px-8 lg:px-12 max-w-4xl">
          <EditorialHeading as="h2" size="section" className="mb-4">
            For utleiere
          </EditorialHeading>
          <p className={bodyClass}>
            Driver du lokale i Oslo, og vil åpne kalender og Vipps-booking:{" "}
            <Link
              to="/bookingsystem-utleie"
              className="text-accent-text hover:underline underline-offset-4 decoration-[0.5px]"
            >
              Se hvordan Digilist viser ledig og opptatt tid
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}