/**
 * Oslo-only CTR copy for /lokaler-til-leie/oslo. Source: 2026-11-09 Oslo CTR spec.
 * Other cities keep the shared ByData template in lokalerByer.ts.
 */
import type { ByFaq } from "./lokalerByer";

export const OSLO_CTR_TITLE =
  "Lokaler til leie i Oslo: private og kommunale | Digilist";

export const OSLO_CTR_DESCRIPTION =
  "Finn lokaler til leie i Oslo, private og kommunale. Se oppføringer og kapasitet, og book med Vipps bare der utleier har gjort lokalet bookbart på Digilist.";

export const OSLO_CTR_H1 = "Lokaler til leie i Oslo: private og kommunale";

export const OSLO_CTR_INTRO =
  "Finn lokaler til leie i Oslo, både private og kommunale. På Digilist ser du oppføringer og kapasitet, og booker med Vipps bare der utleier har gjort lokalet bookbart. Der lokalet ikke er hentet av en utleier, er det fortsatt synlig som oppføring, men ikke Vipps-bookbart.";

export const OSLO_CTR_FAQ: ByFaq[] = [
  {
    question: "Hvor finner jeg lokaler til leie i Oslo?",
    answer:
      "På denne siden. Filtrer på type og kapasitet, og les det enkelte kortet. Digilist viser Oslo-oppføringer uten å love et bestemt antall lokaler.",
  },
  {
    question: "Hva er forskjellen på kommunale og private lokaler i Oslo?",
    answer:
      "Private lokaler setter egne regler og priser. Kommunale lokaler følger kommunens regler og trenger ofte forespørsel eller godkjenning. Digilist kan vise begge, men bookingstatusen avhenger av om lokalet er hentet og gjort bookbart.",
  },
  {
    question: "Kan jeg leie festlokale eller selskapslokale i Oslo her?",
    answer:
      "Ja, som lokaltyper på Digilist. Bruk filtrene for festlokale og selskapslokale. Det betyr ikke at et bestemt Oslo-festlokale er Vipps-klart før utleier har gjort det bookbart.",
  },
  {
    question: "Finnes det ledige lokaler i Oslo akkurat nå?",
    answer:
      "Ledighet vises når lokalet er hentet og kalenderen er åpen. Uhentede kort er synlige som oppføringer, men ikke Vipps-bookbare. Digilist lover ikke et levende tall for ledige eller opptatte lokaler for hele Oslo.",
  },
  {
    question: "Hva koster Digilist for den som leier ut i Oslo?",
    answer:
      "Digilist er et abonnement, ikke en provisjon. Publiserte private planer er Small 490 kr/mnd for ett lokale, Medium 790 kr/mnd for to til tre lokaler, og Large 1 290 kr/mnd for fire eller flere. Kommune: kontakt oss.",
  },
  {
    question: "Hvordan blir et Oslo-lokale bookbart med Vipps?",
    answer:
      "Utleier henter oppføringen, fullfører lokalprofilen og kalenderen, og kan deretter åpne Vipps- og kortbooking. Til lokalet er hentet, er kortet bare en oppføring.",
  },
  {
    question: "Hva koster det å leie møterom i Oslo?",
    answer:
      "Digilist publiserer ikke én felles dagspris for møterom i Oslo. Prisen står på det enkelte lokalet.",
  },
  {
    question: "Finnes det billigere lokaler utenfor sentrum?",
    answer:
      "Se gjerne på bydeler utenfor sentrum og på kommunale lokaler. Prisen står på det enkelte lokalet, så sammenlign pris, kapasitet og bookingstatus på kortene.",
  },
];