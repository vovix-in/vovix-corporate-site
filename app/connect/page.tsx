import type { Metadata } from "next";
import { ProductPage } from "@/components/site/product-page";

/* /connect — VOVIX Connect. Figma 2:7283 (desktop) / 2:7336 (mobile). */

const SITE = "https://www.vovix.in";
const LIVE_CONNECT = "https://connect.vovix.in";

export const metadata: Metadata = {
  title: "VOVIX Connect — Answer customer enquiries on WhatsApp, in Tamil or English",
  description: "Answer WhatsApp enquiries in Tamil or English from your catalogue, and hand conversations to the team when needed.",
  alternates: { canonical: "/connect" },
  openGraph: { title: "VOVIX Connect — Let customers get an answer.", description: "WhatsApp enquiries answered in Tamil or English from your catalogue, with a person one tap away.", url: `${SITE}/connect` },
};

const ld = {
  "@context": "https://schema.org", "@type": "SoftwareApplication",
  name: "VOVIX Connect", applicationCategory: "BusinessApplication", operatingSystem: "WhatsApp",
  url: `${SITE}/connect`, sameAs: LIVE_CONNECT,
  description: "Answers customer questions on WhatsApp in Tamil and English from the business's own catalogue, prices and hours, and hands over to a person when needed.",
  provider: { "@id": `${SITE}/#organization` },
  inLanguage: ["ta", "en"],
};

export default function Connect() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ProductPage
        eyebrow="VOVIX Connect / Customer enquiries"
        title={<>Let customers get an answer.</>}
        lead="Answer WhatsApp enquiries in Tamil or English from your catalogue, and hand conversations to the team when needed."
        photo="v11-textile-shop"
        photoPosition="60% 50%"
        photoAlt="Illustrative photograph: a woman in a sari folds fabric at a textile shop counter, with shelves of folded cloth behind her and a lamp-lit street at dusk outside"
        steps={[
          { title: "Catalogue", body: "Teach Connect what the business already knows." },
          { title: "Reply", body: "A customer asks a question on WhatsApp." },
          { title: "Handoff", body: "The team gets the request when a person needs to take over." },
        ]}
        visit={{ label: "Visit VOVIX Connect", href: LIVE_CONNECT, place: "connect_page" }}
        terms={<>
          <p>Early access. Connect replies to messages customers send to your WhatsApp Business number; it does not start conversations or send promotions. It answers only from the catalogue, prices, hours and policies you give it, and hands over when it is not sure.</p>
          <p>Demo conversations use sample business data; no messages are sent to real customer numbers. Pricing is confirmed in writing after a short walkthrough.</p>
        </>}
      />
    </>
  );
}
