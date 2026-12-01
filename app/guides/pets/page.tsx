import Link from "next/link";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import type { Metadata } from "next";
import SchemaJsonLd from "@/components/SchemaJsonLd";
import RelatedGuides from "@/components/RelatedGuides";
import { pageMetadata } from "@/lib/metadata";

const PAGE_TITLE = "Taking a Dog or Cat to Dubai from the UK: Permit, Certificate and Steps (2026)";
const PAGE_DESCRIPTION =
  "Taking a dog or cat to Dubai from the UK in 2026: the MOCCAE import permit, UK export health certificate 3926, vaccinations, breed restrictions and the steps.";

export const metadata: Metadata = pageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/guides/pets",
});
// Bumped whenever this page is materially corrected, so the correction carries a
// freshness signal rather than advertising the original publish date.
const UPDATED_AT = "2026-12-01";
const UPDATED_AT_LABEL = "1 December 2026";
const SCHEMA_URL = "https://www.dubaiexpat.co.uk/guides/pets";
const BREADCRUMBS = [
  { name: "Home", url: "https://www.dubaiexpat.co.uk/" },
  { name: "Guides", url: "https://www.dubaiexpat.co.uk/#categories" },
  { name: "Pets", url: SCHEMA_URL },
];

// The full, source-linked guide. Every factual statement on this page is taken
// from it — if the article is corrected, correct this page to match.
const FULL_GUIDE = "/articles/pet-relocation-dubai-uk-both-ways";

// Official sources, identical to those cited in the full guide.
const SRC = {
  ehcPage:
    "https://www.gov.uk/export-health-certificates/export-cats-and-dogs-to-the-united-arab-emirates-uae-certificate-3926",
  ehcSpecimen:
    "https://assets.publishing.service.gov.uk/media/683dc4bea9b2749a8095e084/3926EHC_V8_FF.pdf",
  ehcNotes:
    "https://assets.publishing.service.gov.uk/media/653bb441d10f35000d9a6ab3/3926NFG.pdf",
  moccae:
    "https://www.moccae.gov.ae/en/our-services/servicedirectory.aspx?mainCategory=274#page=1",
  nonEu: "https://www.gov.uk/taking-your-pet-abroad/travelling-to-a-noneu-country",
  gbRabies: "https://www.gov.uk/bring-pet-to-great-britain/rabies-vaccination-and-boosters",
  gbOverview: "https://www.gov.uk/bring-pet-to-great-britain",
  gbBanned: "https://www.gov.uk/control-dog-public/banned-dogs",
  emiratesFaq:
    "https://www.emirates.com/uk/english/help/faqs/what-are-the-rules-and-charges-for-travelling-with-animals/",
  skycargoLeaflet:
    "https://www.skycargo.com/media/mwudvi4d/3502_eksc-emiratespets_leaflet_updates_v2.pdf",
  dubaiAirports: "https://dubaiairports.ae/information/arrivals-prohibited-items",
  dmVet: "https://www.dm.gov.ae/municipality-business/veterinary-services-section/",
};

const OFFICIAL_SOURCES = [
  { label: "GOV.UK: Export cats and dogs to the United Arab Emirates (certificate 3926)", href: SRC.ehcPage },
  { label: "Specimen export health certificate 3926EHC, version 8 (PDF)", href: SRC.ehcSpecimen },
  { label: "APHA notes for guidance for certificate 3926 (PDF)", href: SRC.ehcNotes },
  { label: "MOCCAE service directory (import permit)", href: SRC.moccae },
  { label: "GOV.UK: Taking your pet abroad, travelling to a non-EU country", href: SRC.nonEu },
  { label: "GOV.UK: Bringing your pet to Great Britain", href: SRC.gbOverview },
  { label: "GOV.UK: Rabies vaccination and boosters", href: SRC.gbRabies },
  { label: "GOV.UK: Banned dogs", href: SRC.gbBanned },
  { label: "Emirates: rules and charges for travelling with animals", href: SRC.emiratesFaq },
  { label: "Emirates SkyCargo: Emirates Pets leaflet (PDF)", href: SRC.skycargoLeaflet },
  { label: "Dubai Airports: restricted and prohibited items on arrival", href: SRC.dubaiAirports },
  { label: "Dubai Municipality: Veterinary Services Section", href: SRC.dmVet },
];

const extLink = (href: string, text: string): ReactNode => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-medium text-[#0A1628] underline decoration-[#C9A84C] underline-offset-2 hover:text-[#C9A84C]"
  >
    {text}
  </a>
);

const RELATED = [
  { title: "Renting in Dubai as a UK Expat", href: "/guides/housing", description: "Confirm your tenancy allows pets before you sign" },
  { title: "UK to Dubai Removals & Shipping", href: "/guides/removals", description: "Coordinating pet move with household shipment" },
  { title: "Dubai Expat Community", href: "/guides/community", description: "Expat groups and community life" },
  { title: "Dubai Visa & Residency", href: "/guides/visa-residency", description: "Residency basics for UK expats" },
];

// Plain editorial links, not affiliate links. Descriptions are deliberately
// limited to what we can stand behind: we do not rank or recommend firms.
const PARTNERS: { name: string; url: string; description: string; badge: string | null }[] = [
  {
    name: "PetAir UK",
    url: "https://www.petairuk.com",
    description:
      "UK pet transport company. Ask for a written, itemised quote for the UAE and who the official vet signing the certificate will be.",
    badge: null,
  },
  {
    name: "Happy Tails Travel",
    url: "https://www.happytailstravel.co.uk",
    description:
      "UK pet travel company. Ask for a written, itemised quote for the UAE and whether they advise on the return leg as well.",
    badge: null,
  },
  {
    name: "Global Paws",
    url: "https://www.globalpaws.co.uk",
    description:
      "UK pet travel company. Ask for a written, itemised quote for the UAE and who the official vet signing the certificate will be.",
    badge: null,
  },
  {
    name: "Pet Relocators",
    url: "https://www.petrelocators.co.uk",
    description:
      "UK pet relocation company. Ask for a written, itemised quote for the UAE and whether they advise on the return leg as well.",
    badge: null,
  },
];

const STEPS = [
  {
    step: "01",
    title: "Microchip",
    timing: "Recorded on the certificate",
    content:
      "The certificate records the microchip number, the date it was implanted and the implantation site. APHA's notes say the chip should normally comply with ISO Standard 11784 or Annex A to ISO Standard 11785. A different type needs prior notification, and the owner or agent is then responsible for making sure a suitable reader is available at the point of entry. If your pet has an older chip, ask your vet which standard it meets.",
  },
  {
    step: "02",
    title: "Rabies Vaccination",
    timing: "First vaccination more than 21 days before export",
    content:
      "The certificate states that the initial rabies vaccination must be given more than 21 days before export, and that the animal must be at least 12 weeks old when vaccinated. The vaccine type, batch number and manufacturer are entered on the certificate, so keep the vaccination record.",
  },
  {
    step: "03",
    title: "The Other Vaccinations",
    timing: "Most recent vaccination within 12 months of export",
    content:
      "The certificate has entries for canine distemper, canine parvovirus, infectious canine hepatitis and leptospirosis for dogs, and for feline panleukopenia, feline rhinotracheitis and feline calicivirus for cats, as well as rabies for both. APHA's notes say a primary course must be completed in line with the manufacturer's instructions and that, in essence, the most recent vaccination should have been within 12 months of export. That applies to every vaccination listed on the certificate, rabies included, whatever the vaccine's own licensed interval, so a pet on a three-year rabies vaccine given more than 12 months ago should be discussed with the official vet early.",
  },
  {
    step: "04",
    title: "Parasite Treatment",
    timing: "Less than 14 days before shipping",
    content:
      "The official vet certifies that the animal was treated for external parasites, using fipronil or permethrin, and for internal parasites, using a product containing praziquantel. Each treatment must be given less than 14 days before shipping.",
  },
  {
    step: "05",
    title: "Age and Final Examination",
    timing: "Within 24 hours of export",
    content:
      "The animal must be at least 15 weeks old at the time of export. The official vet examines it within 24 hours of export and certifies that it is free from clinical signs of infectious or contagious disease and fit to travel. The certificate is valid for 10 days.",
  },
  {
    step: "06",
    title: "MOCCAE Import Permit",
    timing: "Before the official vet's final appointment",
    content:
      "APHA's notes state that an import permit is required from MOCCAE, and the permit number is entered on the certificate, so the permit has to exist before the official vet's final appointment. APHA's notes point exporters to MOCCAE's service directory for the permit. MOCCAE sets any permit fee, how long the permit stays valid, and any limit on the number of pets one person may import. We could not open MOCCAE's service page directly when preparing this guide and so do not quote those figures. Read them on the service page before you book, and check the validity dates on the permit itself against your flight.",
  },
];

const COST_ROWS: [string, string, ReactNode][] = [
  ["Microchip, if not already done", "Your vet practice", "Written quote from the practice"],
  ["Rabies and other vaccinations", "Your vet practice", "Written quote from the practice"],
  ["Parasite treatments", "Your vet practice", "Depends on product and the animal's weight"],
  [
    "Official vet's fee for completing certificate 3926",
    "The practice",
    "Written quote; ask what the appointment within 24 hours of export costs",
  ],
  [
    "Government fee for the certificate",
    "APHA",
    <>Not stated on {extLink(SRC.ehcPage, "GOV.UK's certificate page")}; ask your official vet</>,
  ],
  ["MOCCAE import permit", "MOCCAE", extLink(SRC.moccae, "MOCCAE's service directory")],
  [
    "Any charges on arrival in the UAE",
    "The UAE authorities",
    "We could not confirm these from an official source; ask MOCCAE or your cargo agent before you book",
  ],
  ["Travel crate", "Retailer or agent", "Must meet the airline's IATA requirements"],
  ["Air freight", "The airline's cargo arm", "Written quote; depends on crate size and weight"],
  ["Relocation agent's service fee, if you use one", "The agent", "Written, itemised quote"],
];

// From version 8 of export health certificate 3926, as given in the full guide.
const RESTRICTED_BREEDS = [
  "Pit Bull Terrier and American Pit Bull Terrier",
  "Staffordshire Bull Terrier, American Staffordshire Terrier and American Bully",
  "Japanese Tosa (Tosa Inu, Tosa Fighting Dog)",
  "Argentinean Fighting Dog (Dogo Argentino, Argentinean Mastiff)",
  "Brazilian Fighting Dog (Fila Brasileiro, Brazilian Mastiff)",
  "Tibetan Mastiff",
  "Neapolitan Mastiff",
  "French Mastiff (Dogue de Bordeaux)",
  "Boerboel",
  "Bullmastiff",
  "Cane Corso (Italian Mastiff)",
  "Presa Canario (Canary Mastiff)",
  "Bully Kutta (Alangu Mastiff, Indian Mastiff)",
];

export default function PetsGuidePage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-slate-900">
      <SchemaJsonLd
        type="Article"
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        url={SCHEMA_URL}
        dateModified={UPDATED_AT}
        breadcrumbs={BREADCRUMBS}
      />
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        <Header />

        {/* Breadcrumb */}
        <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="flex items-center gap-1 hover:text-[#0A1628]">
            <span>←</span>
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/#categories" className="hover:text-[#0A1628]">Guides</Link>
          <span>/</span>
          <span className="font-medium text-[#0A1628]">Pets</span>
        </div>

        <main className="mt-8 space-y-12">

          {/* Hero */}
          <section className="relative overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&h=500&fit=crop&auto=format"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/90 via-[#0A1628]/70 to-[#0A1628]/40" />
            <div className="relative z-10 px-6 py-14 sm:px-10 sm:py-20">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#C9A84C]/20 px-3 py-1 text-xs font-semibold text-[#C9A84C] mb-4 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
                Pets &amp; Animal Relocation
              </div>
              <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight max-w-3xl">
                Taking a Dog or Cat to Dubai from the UK: Permit, Certificate and Steps
              </h1>
              <p className="mt-4 max-w-2xl text-slate-200 leading-relaxed text-base sm:text-lg">
                Two documents carry the move: an import permit issued by the UAE&apos;s Ministry of Climate Change and Environment (MOCCAE), and the UK&apos;s export health certificate 3926, signed by an official vet. This page sets out what a UK official vet has to certify before a dog or cat leaves for the UAE, taken from the certificate and APHA&apos;s notes for guidance.
              </p>
              <p className="mt-3 text-xs text-slate-300">Last updated: {UPDATED_AT_LABEL}</p>
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                {[
                  { label: "Certificate Validity", value: "10 days" },
                  { label: "Minimum Age at Export", value: "15 weeks" },
                  { label: "Process Steps", value: "6 key steps" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-white/10 p-3">
                    <p className="text-xl font-bold text-[#C9A84C]">{stat.value}</p>
                    <p className="mt-1 text-xs text-slate-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Full guide link */}
          <section className="rounded-2xl border border-[#C9A84C]/60 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C]">
              Full guide, both directions
            </p>
            <h2 className="mt-2 text-xl font-bold text-[#0A1628]">
              <Link href={FULL_GUIDE} className="hover:text-[#C9A84C]">
                Pet relocation to Dubai from the UK, and bringing your pet home again →
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              This page is the outbound summary. The full guide links every rule to its official source and also covers the return leg: GOV.UK&apos;s rules for bringing the same pet back to Great Britain, where the UAE is a listed country.
            </p>
          </section>

          {/* Warning box */}
          <section className="rounded-2xl border-l-4 border-[#C9A84C] bg-amber-50 p-6">
            <h2 className="font-semibold text-[#0A1628]">Check the vaccination record first</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Pull out your pet&apos;s vaccination card before you price a single flight. The UAE certificate records the date of the microchip alongside the vaccination dates, and it covers a wider set of vaccinations than rabies alone (see step 3). For the eventual return to Great Britain, GOV.UK says a pet must be microchipped {extLink(SRC.gbRabies, "before, or at the same time as, its rabies vaccination")}, and that a missed booster means restarting the vaccinations, so keep rabies cover continuous from the start.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              We&apos;re expats, not vets or licensed pet shippers. Import and export rules change, and an error can mean quarantine or a refused entry. Treat this page as a briefing, and confirm your own pet&apos;s position with an official vet and with MOCCAE before you book.
            </p>
          </section>

          {/* Step by step */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0A1628]">
              The 6-Step Process: UK to Dubai
            </h2>
            <p className="text-slate-600 leading-relaxed">
              The UAE&apos;s import conditions are set by its Ministry of Climate Change and Environment (MOCCAE). The steps below are taken from the UK&apos;s {extLink(SRC.ehcPage, "export health certificate 3926, “Export cats and dogs to the United Arab Emirates”")}, its {extLink(SRC.ehcSpecimen, "specimen certificate (version 8)")} and APHA&apos;s {extLink(SRC.ehcNotes, "notes for guidance")}, as they stood in November 2026. They apply to dogs and cats exported from the UK.
            </p>
            <p className="text-slate-600 leading-relaxed">
              One caution from APHA&apos;s own notes: the certificate reflects the information available when it was agreed and &ldquo;may not necessarily comply fully with the requirements of the importing country&rdquo;. Checking it against your import permit is the exporter&apos;s responsibility. In practice that means reading the conditions printed on your MOCCAE permit and raising any difference with your official vet.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-[#0A1628]">
                Rabies blood test: no entry on certificate 3926
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Certificate 3926 has no entry for a rabies antibody blood test. The official vet instead certifies that the United Kingdom is free of rabies under the World Organisation for Animal Health code. That describes a pet exported from the UK on this certificate. If your pet has recently lived in another country, or the conditions on your permit say something different, MOCCAE&apos;s conditions are the ones that count.
              </p>
            </div>

            {STEPS.map((item) => (
              <div
                key={item.step}
                className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex-shrink-0 text-3xl font-bold text-[#C9A84C] leading-none">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0A1628]">{item.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-[#C9A84C] uppercase tracking-wide">
                    {item.timing}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.content}</p>
                </div>
              </div>
            ))}

            <p className="text-sm leading-relaxed text-slate-600">
              The import permit is applied for through {extLink(SRC.moccae, "MOCCAE's service directory")}. For the certificate, in England, Scotland and Wales you apply through GOV.UK&apos;s online service, and you and your vet each need a Government Gateway and Defra account. In Northern Ireland the application goes through DAERA. GOV.UK&apos;s guidance for non-EU destinations says you must {extLink(SRC.nonEu, "nominate an official vet")}, who will be sent the certificate. Not every practice has one, so ask early.
            </p>
          </section>

          {/* How long to allow */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#0A1628]">How Long to Allow</h2>
            <p className="text-slate-600 leading-relaxed">
              We don&apos;t give a single number of weeks, because the timeline follows from the rules above.
            </p>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
              <li>
                <strong className="text-[#0A1628]">A pet never vaccinated against rabies</strong> cannot leave until more than 21 days after its first rabies vaccination, and cannot be vaccinated before 12 weeks of age or exported before 15 weeks. It also needs a full primary course of the other listed vaccines, which your vet will schedule.
              </li>
              <li>
                <strong className="text-[#0A1628]">A pet whose rabies and other listed vaccinations were all given within the last 12 months</strong> has no waiting period on the certificate. Its timeline is set by the import permit, the official vet&apos;s availability and the cargo booking.
              </li>
              <li>
                <strong className="text-[#0A1628]">The last fortnight is fixed for everyone.</strong> Both parasite treatments fall in the 14 days before shipping, the clinical examination falls within 24 hours of export, and the certificate is valid for 10 days.
              </li>
            </ul>
          </section>

          {/* Costs */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-2xl font-bold text-[#0A1628]">What Does It Cost?</h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              There is no official price list for shipping pets to Dubai, and we have not found a primary source for the pound figures commonly quoted online, so this guide does not give any. The components are below. Ask for written, itemised quotes and compare them line by line.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#0A1628] text-[#0A1628]">
                    <th className="rounded-tl-lg px-4 py-3 text-left font-semibold">Cost component</th>
                    <th className="px-4 py-3 text-left font-semibold">Who sets it</th>
                    <th className="rounded-tr-lg px-4 py-3 text-left font-semibold">Where to get the figure</th>
                  </tr>
                </thead>
                <tbody>
                  {COST_ROWS.map(([item, setBy, where], i) => (
                    <tr
                      key={item}
                      className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-slate-50" : "bg-white"} text-slate-700`}
                    >
                      <td className="px-4 py-3">{item}</td>
                      <td className="px-4 py-3">{setBy}</td>
                      <td className="px-4 py-3">{where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              Two things move the total more than anything else: the size of the travel crate, which drives the freight charge, and whether an agent handles the booking.
            </p>
          </section>

          {/* Breed restrictions */}
          <section className="rounded-2xl border-l-4 border-red-400 bg-red-50 p-6 space-y-3">
            <h2 className="text-xl font-bold text-[#0A1628]">Breed Restrictions: Dogs</h2>
            <p className="text-sm leading-relaxed text-slate-700">
              Before signing certificate 3926 for a dog, the official vet must be satisfied, after examining the animal and receiving a written declaration from the owner or agent, that it is not one of the following breeds, &ldquo;including crosses of these breeds&rdquo;. The list below is from version 8 of the certificate:
            </p>
            <ul className="text-sm text-slate-700 space-y-1">
              {RESTRICTED_BREEDS.map((breed) => (
                <li key={breed} className="flex items-center gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  {breed}
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-600">
              Emirates SkyCargo&apos;s {extLink(SRC.skycargoLeaflet, "Emirates Pets leaflet")} likewise states that the import into Dubai of listed fighting and dangerous breeds &ldquo;or their hybrids&rdquo; is banned under UAE government regulations. The list belongs to the UAE authorities and can change, so read the version on the certificate in force when you apply.
            </p>
            <p className="text-sm text-slate-600">
              The practical step for a mixed-breed dog is to raise the question with your official vet before you pay for anything else, since the vet has to be able to sign that paragraph.
            </p>
          </section>

          {/* Flying with pets */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#0A1628]">Flying Your Pet to Dubai</h2>
            <p className="text-slate-600 leading-relaxed">
              On Emirates, pet travel to Dubai is a cargo booking. {extLink(SRC.emiratesFaq, "Emirates states")} that animals are not permitted in the cabin of its flights, with exceptions for falcons on certain routes and guide dogs, and that &ldquo;for all itineraries ending in Dubai, animals must be transported as cargo&rdquo;. Other airlines publish their own policies, so check directly with the carrier you intend to use.
            </p>
            <p className="text-slate-600 leading-relaxed">
              APHA&apos;s notes say animals transported by air should travel in accordance with International Air Transport Association (IATA) standards. Emirates SkyCargo&apos;s leaflet says its team reviews and approves the cage details, with pictures, so agree the crate with the cargo desk or your agent before you buy it. Emirates SkyCargo gives a minimum age of 15 weeks for any dog or cat, which matches the certificate.
            </p>
            <p className="text-slate-600 leading-relaxed">
              The same leaflet lists snub-nosed dog and cat breeds, and their crosses, that Emirates SkyCargo does not carry &ldquo;except under specific conditions during the winter season (November to April)&rdquo;. The list includes bulldogs, pugs, boxers, Shih Tzus, and Persian and British Shorthair cats. If your pet is on it, the season decides when it can fly with that carrier.
            </p>
          </section>

          {/* Once in Dubai */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#0A1628]">Once You Arrive in Dubai</h2>
            <p className="text-slate-600 leading-relaxed">
              {extLink(SRC.dubaiAirports, "Dubai Airports")} lists domestic animals as a restricted category controlled by MOCCAE, and states that the necessary permits must be obtained before arrival. APHA&apos;s notes say the vaccination certificates should accompany the animal into the UAE. Send the original export health certificate, the import permit and the vaccination certificates with the animal, and keep your own copies. If you used an agent, ask in advance who handles clearance and release at the Dubai end.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Ask about local registration. {extLink(SRC.dmVet, "Dubai Municipality's Veterinary Services Section")} is responsible for animal health in the emirate. We could not confirm the current registration requirement or any fee on the Municipality&apos;s own pages, so ask a licensed vet clinic in Dubai what applies.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Confirm your tenancy allows pets. Some buildings and communities do not accept animals, and it is far easier to settle before you sign than after. Our <Link href="/guides/housing" className="font-medium text-[#0A1628] underline decoration-[#C9A84C] underline-offset-2 hover:text-[#C9A84C]">renting guide</Link> covers what to look for.
            </p>
          </section>

          {/* Return leg pointer */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
            <h2 className="text-xl font-bold text-[#0A1628]">Bringing Your Pet Back to the UK</h2>
            <p className="text-sm leading-relaxed text-slate-700">
              The return to Great Britain runs under GOV.UK&apos;s {extLink(SRC.gbOverview, "pet travel rules")}, and it is worth reading them before you leave, while there is still time to keep the vaccination record clean. Great Britain also has its own {extLink(SRC.gbBanned, "banned types of dog")}. The full guide covers the return leg step by step.
            </p>
            <Link href={FULL_GUIDE} className="inline-block text-sm font-semibold text-[#C9A84C] hover:underline">
              Read the full guide, including the return leg →
            </Link>
          </section>

          {/* Sister-site cross-link — hot-climate pet health */}
          <section className="rounded-2xl border-l-4 border-[#C9A84C] bg-slate-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C]">
              Beyond the import process
            </p>
            <h2 className="mt-2 text-xl font-bold text-[#0A1628]">
              Keeping a temperate-climate pet healthy in the heat
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              This guide stops where the paperwork does. The harder part usually starts after arrival: a dog or cat that spent its life in the UK now has to cope with a far hotter climate, year-round parasites and a very different set of skin and respiratory pressures. That is not really a Dubai relocation question — it is a hot-climate pet health question.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Our sister site <strong>The Tropical Pet</strong> covers exactly that ground for expat owners in Singapore, Bangkok, Kuala Lumpur and Hong Kong. The climates are not identical to the Gulf, but the physiology is — heat load, humidity, acclimatisation timelines and heat-stress warning signs read the same whether you are in Jumeirah or Sentosa.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href="https://thetropicalpet.com/guides/heat-stress-pets"
                target="_blank"
                rel="noopener"
                className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#C9A84C]/60 hover:shadow-md"
              >
                <p className="font-semibold text-[#0A1628] group-hover:text-[#C9A84C] transition">
                  Heat stress in dogs &amp; cats
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Early warning signs, what counts as an emergency, and how long acclimatisation actually takes.
                </p>
              </a>
              <a
                href="https://thetropicalpet.com/guides/tropical-pet-health"
                target="_blank"
                rel="noopener"
                className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#C9A84C]/60 hover:shadow-md"
              >
                <p className="font-semibold text-[#0A1628] group-hover:text-[#C9A84C] transition">
                  Pet health in a hot climate
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  What changes for a temperate-climate pet — parasites, skin, ears and the first-year adjustment.
                </p>
              </a>
            </div>
          </section>

          {/* ── RELOCATION AGENTS (plain editorial links, no affiliate relationship) ── */}
          <section className="space-y-6">
            <div className="rounded-2xl bg-[#0A1628] px-6 py-8 text-[#0A1628]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#C9A84C]/20 px-3 py-1 text-xs font-semibold text-[#C9A84C] mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
                Relocation Agents
              </div>
              <h2 className="text-2xl font-bold">
                Using a Relocation Agent
              </h2>
              <p className="mt-2 text-slate-300 text-sm leading-relaxed">
                You can do all of this yourself. Many owners choose not to, because the permit, the official vet appointment and the cargo booking each have their own time limit and have to line up. Whoever you approach, ask three questions: is the quote itemised, who is the official vet signing the certificate, and will they advise on the return leg as well as the outbound one.
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Disclosure: these are plain editorial links, listed for reference. We do not recommend particular firms, have no commercial relationship with any of the companies below and earn nothing if you use them.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {PARTNERS.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C9A84C]/80 hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold text-[#0A1628] group-hover:text-[#C9A84C] transition">
                        {partner.name}
                      </h3>
                      {partner.badge && (
                        <span className="flex-shrink-0 rounded-full bg-[#C9A84C]/15 px-2 py-0.5 text-xs font-semibold text-[#0A1628]">
                          {partner.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {partner.description}
                    </p>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[#C9A84C]">
                    Visit website →
                  </p>
                </a>
              ))}
            </div>

            <p className="text-xs text-slate-400 text-center">
              Are you a pet relocation specialist working with UK expats moving to Dubai?{" "}
              <a href="mailto:hello@dubaiexpat.co.uk" className="underline hover:text-[#0A1628]">
                Get in touch.
              </a>
            </p>
          </section>

          {/* Official sources */}
          <section className="rounded-2xl border-l-4 border-[#C9A84C] bg-slate-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C]">
              Official sources
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {OFFICIAL_SOURCES.map((s) => (
                <li key={s.href}>{extLink(s.href, s.label)}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              UK-side rules are taken from GOV.UK and APHA documents as checked on {UPDATED_AT_LABEL}. UAE import conditions are described as they appear on UK export health certificate 3926 (version 8) and its notes for guidance; any permit fee, the permit&apos;s validity and any arrival charges are set by the UAE authorities and are not quoted here. Rules change. Confirm the current position with your official vet and with MOCCAE before you travel.
            </p>
          </section>

          {/* Related guides */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#0A1628]">Related Guides</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { href: "/guides/housing", label: "Finding a Home", sub: "Pet-friendly areas & apartments" },
                { href: "/guides/community", label: "Community & Life", sub: "Vets, parks & expat life" },
                { href: "/guides/removals", label: "Removals & Shipping", sub: "Moving all your belongings" },
              ].map((g) => (
                <Link
                  key={g.href}
                  href={g.href}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#C9A84C]/60 hover:shadow-md"
                >
                  <p className="font-semibold text-[#0A1628]">{g.label}</p>
                  <p className="mt-1 text-xs text-slate-500">{g.sub}</p>
                </Link>
              ))}
            </div>
          </section>

        </main>

        <RelatedGuides items={RELATED} />

        <footer className="mt-12 border-t border-slate-200 pt-4">
          <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 Dubai Expat. All rights reserved.</p>
            <Link href="/" className="flex items-center gap-1 font-medium text-[#0A1628] hover:underline">
              ← Back to home
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
