import Header from "@/components/Header";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const TITLE = "Advertise and Partner with Dubai Expat";
const DESCRIPTION =
  "Sponsored articles, link placements and referral partnerships on Dubai Expat, the guide for UK expats moving to the UAE. Rates, rules and how to get in touch.";
const URL_ABS = "https://www.dubaiexpat.co.uk/advertise";
const UPDATED = "7 December 2026";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/advertise",
  type: "website",
});

const RATES = [
  {
    name: "Link placement",
    price: "USD 60",
    detail:
      "One link added to a relevant sentence in an existing article, labelled as sponsored. Stays live for as long as the page exists, and at least 12 months.",
  },
  {
    name: "Link on a top page",
    price: "USD 90",
    detail:
      "The same, on one of our most-read guides: moving pets to Dubai, British schools, the Emirates ID guide, HSBC UAE, or Dubai vs Abu Dhabi for families.",
  },
  {
    name: "Sponsored article",
    price: "USD 150",
    detail:
      "An article you write for our readers, 800 to 1,200 words with up to two links to your site. We edit it and check its facts before it goes live. Labelled as sponsored and kept live for at least 12 months.",
  },
];

export default function AdvertisePage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-slate-900">
      <SchemaJsonLd
        type="WebPage"
        title={TITLE}
        description={DESCRIPTION}
        url={URL_ABS}
        breadcrumbs={[
          { name: "Home", url: "https://www.dubaiexpat.co.uk/" },
          { name: "Advertise", url: URL_ABS },
        ]}
      />
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <header className="mb-8">
          <Header />
        </header>

        <main className="prose prose-slate max-w-none">
          <h1 className="text-3xl font-bold tracking-tight">Advertise and Partner with Dubai Expat</h1>
          <p className="text-sm text-slate-500">Last updated: {UPDATED}</p>

          <p>
            Dubai Expat publishes practical guides for people moving from the UK to the United Arab
            Emirates: visas, housing, schools, banking, tax residency and settling in. Our readers are
            planning or making that move. If your business serves them, there are three ways to work
            with us.
          </p>

          <h2>Rates</h2>
          <div className="not-prose my-6 grid gap-4 sm:grid-cols-3">
            {RATES.map((r) => (
              <div key={r.name} className="rounded-lg border border-slate-200 bg-white p-5">
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{r.name}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{r.price}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{r.detail}</p>
              </div>
            ))}
          </div>
          <p>
            Prices are one-off, and three or more placements are 15% off. We invoice from
            NewMediaWorld Pte. Ltd. and payment is due before anything is published. Paid placements go
            live within 3 to 5 working days of payment and include one round of edits. If we decline a
            piece before it is published, we refund in full.
          </p>

          <h2>Referral and affiliate partnerships</h2>
          <p>
            If you run a referral or affiliate programme for a product our readers genuinely need, we
            are happy to discuss a commission arrangement instead of a fee. We only link to a partner
            where it is the right answer for the reader, and we name our commercial partners on our{" "}
            <Link href="/affiliate-disclosure" className="text-[#C9A84C] underline">
              disclosure page
            </Link>
            .
          </p>

          <h2>How sponsored content works here</h2>
          <ul>
            <li>
              Every paid article or link is labelled as sponsored on the page, and every paid link is
              marked <code>rel=&quot;sponsored&quot;</code>. We do not sell unlabelled links, and we do
              not exchange links. Link text should read naturally: no keyword-stuffed anchors.
            </li>
            <li>
              It has to be useful to someone moving from the UK to the UAE. Factual claims need a
              source we can check. We edit for accuracy, clarity and our house style, and we may
              decline anything without giving a reason.
            </li>
            <li>
              Sponsored content never changes what our own guides say, and it never appears inside our
              comparisons or recommendations.
            </li>
          </ul>

          <h2>What we do not accept as paid placements</h2>
          <ul>
            <li>Investments, trading, cryptocurrency, loans, mortgages, credit or insurance products</li>
            <li>Medical, health or supplement claims</li>
            <li>Gambling, adult content, or anything unlawful in the UK or the UAE</li>
            <li>Political, religious or campaigning content</li>
          </ul>
          <p>
            Financial and insurance providers can still discuss a referral partnership with us. We just
            do not publish their paid promotions.
          </p>

          <h2>Get in touch</h2>
          <p>
            Email{" "}
            <a href="mailto:partnerships@dubaiexpat.co.uk" className="text-[#C9A84C] underline">
              partnerships@dubaiexpat.co.uk
            </a>{" "}
            with your website, what you would like to place, and the page or topic you have in mind.
          </p>
          <p>
            NewMediaWorld Pte. Ltd. (UEN 202615263H), 7A Chancery Hill Lane, Singapore 309629.
          </p>
        </main>

        <footer className="mt-10 border-t border-slate-200 pt-4">
          <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
            <p>&copy; 2026 Dubai Expat. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/privacy" className="hover:text-slate-700">Privacy</Link>
              <Link href="/terms" className="hover:text-slate-700">Terms</Link>
              <Link href="/cookies" className="hover:text-slate-700">Cookies</Link>
              <Link href="/affiliate-disclosure" className="hover:text-slate-700">Disclosure</Link>
              <Link href="/advertise" className="hover:text-slate-700">Advertise</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
