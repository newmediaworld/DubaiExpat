import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import SchemaJsonLd from "@/components/SchemaJsonLd";
import { pageMetadata } from "@/lib/metadata";
export const metadata: Metadata = pageMetadata({
  title: "Dubai Visa for UK Expats 2026: Golden vs Green vs Work Visa",
  description: "Which Dubai visa should a UK expat apply for in 2026? Golden (10 years), Green (5 years), employment, freelance and retirement compared on cost and salary.",
  path: "/guides/visa-residency",
});
const SCHEMA_URL = "https://www.dubaiexpat.co.uk/guides/visa-residency";
const BREADCRUMBS = [
  { name: "Home", url: "https://www.dubaiexpat.co.uk/" },
  { name: "Guides", url: "https://www.dubaiexpat.co.uk/#categories" },
  { name: "Visa & Residency", url: SCHEMA_URL },
];

// SafetyWing Ambassador link — referenceID 26507814, placement-tracked
const SAFETYWING_VISA =
  "https://safetywing.com/?referenceID=26507814&utm_source=26507814&utm_medium=Ambassador&utm_campaign=dx-visa-residency-freelancer";

export default function VisaResidencyGuide() {
  return (
    <>
      <SchemaJsonLd
        type="Article"
        title="Dubai Visa for UK Expats 2026: Golden vs Green vs Work Visa"
        description="Which Dubai visa should a UK expat apply for in 2026? Golden (10 years), Green (5 years), employment, freelance and retirement compared on cost and salary."
        url={SCHEMA_URL}
        dateModified="2026-12-17"
        breadcrumbs={BREADCRUMBS}
      />
      <div className="bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <Header />
          <div className="flex items-center gap-2 py-3 text-sm text-slate-500">
            <Link href="/" className="flex items-center gap-1 hover:text-[#0A1628]">
              <span>←</span><span>Home</span>
            </Link>
            <span>/</span>
            <Link href="/#categories" className="hover:text-[#0A1628]">Guides</Link>
            <span>/</span>
            <span className="font-medium text-[#0A1628]">Visa &amp; Residency</span>
          </div>
        </div>
      </div>
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-2xl mx-4 md:mx-8 mt-6 md:mt-8 mb-12">
          <img
            src="https://images.unsplash.com/photo-1546412414-e1885259563a?w=1200&h=500&fit=crop&auto=format"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/90 via-[#0A1628]/70 to-[#0A1628]/40" />
          <div className="relative z-10 px-6 py-14 sm:px-10 sm:py-20 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#C9A84C]/20 px-3 py-1 text-xs font-semibold text-[#C9A84C] mb-4 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
              Visas & Residency
            </div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight max-w-3xl">
              Visa & Residency in Dubai: A Complete Guide for UK Expats (2026)
            </h1>
            <p className="mt-4 max-w-2xl text-slate-200 leading-relaxed text-base sm:text-lg">
              Navigate the UAE's modern visa system with confidence. Whether
              you're coming for work, investment, or retirement, we break down
              every option available to you.
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-4 py-12 md:px-8 border-t" style={{ borderColor: "#E5E7EB" }}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              Why Your Visa Choice Matters
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Choosing the right visa is one of the most important decisions
                you'll make as an expat coming to Dubai. Your visa type determines
                not only how long you can stay in the UAE, but also your rights,
                flexibility in the job market, ability to sponsor family members,
                and eligibility for certain benefits like healthcare and banking
                services.
              </p>
              <p>
                The UAE has transformed its visa landscape dramatically over the
                past five years. What was once a fairly rigid employment-visa system
                has evolved into a sophisticated ecosystem offering multiple pathways
                for different stages of career and life. The introduction of the Green
                Visa in 2021, the expansion of the Golden Visa, and the creation of
                specialized permits for freelancers and remote workers reflect the
                country's commitment to attracting global talent beyond traditional
                corporate employment.
              </p>
              <p>
                This guide will walk you through every visa option available to UK
                expats, explaining the requirements, costs, timelines, and the
                practical implications of each choice. By the end, you'll have the
                information you need to determine which path is right for your
                situation.
              </p>
            </div>
          </div>
        </section>

        {/* Employment Visa */}
        <section className="px-4 py-12 md:px-8 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              The Employment Visa
            </h2>
            <p className="text-gray-600 mb-4">
              <span className="font-semibold" style={{ color: "#0A1628" }}>
                Best for:
              </span>{" "}
              UK expats with a confirmed job offer in Dubai
            </p>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                The employment visa remains the most common pathway for UK expats
                relocating to Dubai. This is a sponsored visa, meaning your employer
                takes on the responsibility of sponsoring your residency with the UAE
                authorities. If you've been offered a job in Dubai, this is almost
                certainly the visa you'll be using.
              </p>
              <p>
                The visa is typically issued for a period of two to three years, after
                which it can be renewed. The critical thing to understand is that an
                employment visa is tied to your employer. This doesn't mean you're
                locked in forever — you can transfer your sponsorship to a new employer
                if you change jobs — but you cannot simply resign and remain in the UAE
                without securing a new sponsoring employer or switching to a different
                visa category.
              </p>
              <p>
                Your employer will handle most of the paperwork and administrative work.
                What you'll need to provide includes a valid passport, a medical fitness
                certificate, and your degree certificate (if applicable). Once your
                sponsorship is approved, you'll receive an entry permit, complete your
                medical examination in the UAE, obtain your Emirates ID, and finally have
                your residence visa stamped into your passport. In most cases, your
                employer covers the visa costs, so there's no direct expense to you, though
                some employers may deduct a portion of these costs from your salary.
              </p>
            </div>
          </div>
        </section>

        {/* Green Visa */}
        <section className="px-4 py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              The Green Visa (Self-Sponsored)
            </h2>
            <p className="text-gray-600 mb-4">
              <span className="font-semibold" style={{ color: "#0A1628" }}>
                Best for:
              </span>{" "}
              Skilled professionals, freelancers, and entrepreneurs
            </p>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Introduced in 2021, the Green Visa is a game-changer for many expats.
                Unlike the employment visa, the Green Visa is self-sponsored, meaning
                you don't need an employer to sponsor you. This opens up significant
                flexibility for talented professionals who want independence, for
                freelancers operating across multiple clients, and for entrepreneurs
                setting up their own ventures.
              </p>
              <p>
                To qualify for a Green Visa as a skilled employee you must meet all three
                criteria, not just one of them. You must hold a bachelor's degree or higher
                from a recognised institution; your job must be classified at MOHRE
                occupational skill level 1, 2 or 3 (managerial, professional or technician);
                and your monthly basic salary must be at least AED 15,000 — basic salary only,
                with housing and transport allowances excluded. You also need a valid
                employment contract with a UAE company (or a freelance/business licence if
                you're self-employed), UAE health insurance, and a criminal record certificate
                from your home country.
              </p>
              <p>
                The Green Visa is valid for five years and can be renewed. It grants you
                the freedom to work for multiple employers, switch jobs freely, or
                operate your own freelance business without needing separate permission.
                The cost is approximately AED 3,500 to AED 5,000 (roughly £750 to £1,100),
                which you pay directly. This is a modest investment in exchange for the
                independence this visa category provides.
              </p>
            </div>
          </div>
        </section>

        {/* Golden Visa */}
        <section className="px-4 py-12 md:px-8 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              The Golden Visa (Long-Term Residency)
            </h2>
            <p className="text-gray-600 mb-4">
              <span className="font-semibold" style={{ color: "#0A1628" }}>
                Best for:
              </span>{" "}
              Investors, senior professionals, and highly qualified individuals
            </p>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                The Golden Visa is the UAE's long-term residence permit. It is valid for
                10 years, can be extended if you still meet the conditions, and does not
                need an employer to sponsor it.
              </p>
              <p>
                There are several pathways, and you need to qualify through just one of
                them. Property investors need UAE property worth AED 2 million or more.
                Skilled professionals need a monthly salary of at least AED 30,000, a
                bachelor's degree and a role at occupational level one or two in the UAE
                classification. Entrepreneurs, scientists, healthcare specialists, artists
                and athletes generally need a nomination or recommendation from the
                relevant authority. Recent graduates need a degree from a top-100 university
                and a GPA of at least 3.5 or its equivalent.
              </p>
              <p>
                Check what keeps the permit valid. On the salary route, the Dubai immigration
                authority (GDRFA) states that the permit will be cancelled if your salary
                falls below AED 30,000 or your contract is cancelled. On the property and
                deposit routes, you must keep the investment for the full ten years. Dubai
                Land Department lists total fees of AED 9,884.75 for the property route;
                other categories have a different fee structure. Our{" "}
                <Link
                  href="/articles/dubai-golden-visa-pathways-uk-expats-2026"
                  className="text-[#c8102e] underline hover:text-[#0A1628]"
                >
                  Golden Visa pathways article
                </Link>{" "}
                sets out each route. Checked against ICP, GDRFA and Dubai Land Department on
                17 December 2026.
              </p>
            </div>
          </div>
        </section>

        {/* Freelancer/Creative Visa */}
        <section className="px-4 py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              The Freelancer & Creative Visa
            </h2>
            <p className="text-gray-600 mb-4">
              <span className="font-semibold" style={{ color: "#0A1628" }}>
                Best for:
              </span>{" "}
              Remote workers, content creators, and self-employed professionals
            </p>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                If you work for yourself or operate as a remote worker for international
                clients, the Freelancer Visa is specifically designed for you. This visa
                allows you to legally work as a self-employed professional without needing
                an employer sponsor, while also giving you the flexibility to operate your
                own business in Dubai.
              </p>
              <p>
                To obtain a Freelancer Visa, you must register for a freelance permit
                through one of Dubai's free zones. The most popular among creatives and
                digital professionals are TECOM (Technology and Media Free Zone), Dubai
                Media City, and twofour54 (Abu Dhabi's media free zone). Each free zone
                specializes in different sectors — TECOM covers IT, media, and tech;
                Dubai Media City specializes in media, entertainment, and creative
                industries; twofour54 focuses on film, television, and digital media
                production.
              </p>
              <p>
                The cost of the Freelancer Visa varies depending on which free zone you
                choose and which service packages you select, typically ranging from AED
                7,000 to AED 15,000 (approximately £1,500 to £3,200) per year. This covers
                your visa sponsorship, business licence, and access to the free zone's
                facilities and networks. It's a straightforward pathway for digital
                nomads, consultants, designers, writers, and other creative professionals
                who want to formalize their work in Dubai while retaining flexibility.
              </p>
              <p>
                One thing to be aware of: freelancer health insurance packages from free
                zones can be basic. Many digital nomads and remote workers supplement with{" "}
                <a
                  href={SAFETYWING_VISA}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="text-[#c8102e] underline hover:text-[#0A1628]"
                >
                  SafetyWing Nomad Insurance
                </a>
                , which is designed specifically for remote workers and covers you globally
                — including medical, travel, and emergency evacuation — from around $45/month.
                It's particularly useful during the initial setup period before your UAE
                health cover is fully active.
              </p>
            </div>
          </div>
        </section>

        {/* Retirement Visa */}
        <section className="px-4 py-12 md:px-8 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              The Retirement Visa
            </h2>
            <p className="text-gray-600 mb-4">
              <span className="font-semibold" style={{ color: "#0A1628" }}>
                Best for:
              </span>{" "}
              UK expats aged 55 and above
            </p>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                The UAE's Retirement Visa is an attractive option for UK expats who have
                decided to retire in Dubai or the wider UAE. Available to individuals aged
                55 and above, it provides a pathway to long-term residency without the
                need for employment or a business venture, though there are financial
                requirements you must meet.
              </p>
              <p>
                To qualify you need to be at least 55 and to have worked for no fewer than
                15 years, in the UAE or elsewhere. You then have to meet at least one of the
                financial tests. The first is income: an annual income of at least AED 180,000
                — that is AED 20,000 a month, though Dubai's own &ldquo;Retire in Dubai&rdquo;
                programme sets the monthly figure at AED 15,000. The second is liquid savings
                of at least AED 1 million. The third is property ownership: UAE property worth
                at least AED 1 million (not AED 2 million — that is the Golden Visa threshold,
                and the two are frequently conflated). Dubai also allows applicants to combine
                property and savings to reach the threshold.
              </p>
              <p>
                The Retirement Visa is issued for a five-year period and is renewable. It
                provides peace of mind for retirees who want to enjoy their later years in
                Dubai's year-round sunshine, with world-class healthcare facilities and a
                thriving expat community. The cost is similar to the Green Visa at
                approximately AED 3,500 to AED 5,000 (£750 to £1,100).
              </p>
            </div>
          </div>
        </section>

        {/* Family Sponsorship */}
        <section className="px-4 py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              Family Sponsorship
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Once you've secured your own residency in Dubai, you may want to bring
                your family with you. The UAE allows primary visa sponsors to bring their
                spouse, unmarried children, and in some cases, parents, under family
                sponsorship visas. Understanding the eligibility criteria and process is
                crucial if you're planning to reunite with loved ones.
              </p>
              <p>
                To sponsor your spouse, you must have a confirmed monthly salary of AED
                4,000 or above, or AED 3,000 or above where your employer provides
                accommodation (a housing allowance does not count — the employer has to
                certify that housing itself is provided). Female sponsors bringing a husband
                and children face a higher bar, currently AED 10,000 a month or AED 8,000
                plus accommodation. Your spouse's visa is valid for the same period as your
                own and is renewed together with yours. The process requires documentation
                of your marriage, your spouse's passport, medical fitness certificate, and
                proof of your salary and employment.
              </p>
              <p>
                Children can be sponsored if they are under 18 years of age, or up to the
                age of 25 if they are enrolled full-time in recognized education
                institutions. You'll need to provide birth certificates, school
                enrollment documentation, and medical records. The salary requirements
                increase with each dependent: AED 4,000 for one dependent, with additional
                increments for each family member added.
              </p>
              <p>
                Sponsoring parents is also possible, though with much stricter requirements.
                You need a monthly salary of at least AED 20,000, or AED 19,000 plus
                employer-provided two-bedroom accommodation, and you must post a refundable
                bank guarantee of AED 5,000 per parent. You also have to sponsor both parents
                together unless one is deceased or the parents are divorced. Parent visas are
                issued for one year and renewed annually against fresh proof that you still
                clear the salary threshold.
                Sponsoring parents is becoming increasingly common as expats decide to
                retire in the UAE alongside their adult children.
              </p>
            </div>
          </div>
        </section>

        {/* The Process */}
        <section className="px-4 py-12 md:px-8 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              The Visa Process: Step by Step
            </h2>
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: "#0A1628" }}>
                  1. Entry Permit Application
                </h3>
                <p>
                  Your sponsor (employer or the free zone authority) submits your visa
                  application to the UAE authorities. You'll need to provide your passport,
                  degree certificate, and other required documents.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: "#0A1628" }}>
                  2. Entry Permit Approval
                </h3>
                <p>
                  Once approved, you'll receive an entry permit number. This allows you to
                  travel to the UAE and complete the next steps.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: "#0A1628" }}>
                  3. Medical Examination
                </h3>
                <p>
                  Upon arrival in Dubai, you must undergo a medical fitness examination at
                  an approved clinic or hospital. This is a standard health check that all
                  new residents must complete.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: "#0A1628" }}>
                  4. Emirates ID Application
                </h3>
                <p>
                  After passing the medical examination, you apply for your Emirates ID,
                  the UAE's national identification card. This typically takes a few days to
                  a week.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: "#0A1628" }}>
                  5. Residence Visa Stamping
                </h3>
                <p>
                  Once your Emirates ID is ready, your residence visa is stamped into your
                  passport. You're now officially a UAE resident.
                </p>
              </div>
              <p className="mt-6 pt-6 border-t" style={{ borderColor: "#E5E7EB" }}>
                The entire process from entry permit approval to residence visa stamping
                typically takes four to eight weeks, depending on how quickly documents are
                processed and medical examinations are scheduled. In practice, the most
                common delay occurs at the medical examination stage, which can take longer
                during peak seasons.
              </p>
            </div>
          </div>
        </section>

        {/* Documents Checklist */}
        <section className="px-4 py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              Essential Documents Checklist
            </h2>
            <div className="space-y-3 text-gray-700">
              <div className="flex items-start">
                <span
                  className="mr-3 mt-1 font-bold"
                  style={{ color: "#0A1628" }}
                >
                  ✓
                </span>
                <span>
                  <span className="font-semibold">Valid Passport:</span> Must be valid
                  for at least six months beyond your intended stay
                </span>
              </div>
              <div className="flex items-start">
                <span
                  className="mr-3 mt-1 font-bold"
                  style={{ color: "#0A1628" }}
                >
                  ✓
                </span>
                <span>
                  <span className="font-semibold">Passport Photographs:</span> Typically
                  4–6 color photographs (specification varies by authorities)
                </span>
              </div>
              <div className="flex items-start">
                <span
                  className="mr-3 mt-1 font-bold"
                  style={{ color: "#0A1628" }}
                >
                  ✓
                </span>
                <span>
                  <span className="font-semibold">Degree Certificate:</span> Original or
                  attested copy from a recognized university
                </span>
              </div>
              <div className="flex items-start">
                <span
                  className="mr-3 mt-1 font-bold"
                  style={{ color: "#0A1628" }}
                >
                  ✓
                </span>
                <span>
                  <span className="font-semibold">Bank Statements:</span> Proof of
                  financial capacity and funds for initial settlement
                </span>
              </div>
              <div className="flex items-start">
                <span
                  className="mr-3 mt-1 font-bold"
                  style={{ color: "#0A1628" }}
                >
                  ✓
                </span>
                <span>
                  <span className="font-semibold">Health Insurance:</span> Proof of
                  valid health insurance coverage accepted in the UAE
                </span>
              </div>
              <div className="flex items-start">
                <span
                  className="mr-3 mt-1 font-bold"
                  style={{ color: "#0A1628" }}
                >
                  ✓
                </span>
                <span>
                  <span className="font-semibold">Job Offer Letter:</span> For employment
                  visa applicants, an official offer letter on company letterhead
                </span>
              </div>
              <div className="flex items-start">
                <span
                  className="mr-3 mt-1 font-bold"
                  style={{ color: "#0A1628" }}
                >
                  ✓
                </span>
                <span>
                  <span className="font-semibold">Business Documents:</span> For
                  freelancers and self-employed, business licence and proof of clients
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Costs Overview */}
        <section className="px-4 py-12 md:px-8 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#0A1628" }}>
              Visa Costs at a Glance
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-gray-700 text-sm md:text-base">
                <thead>
                  <tr style={{ borderColor: "#E5E7EB" }} className="border-b-2">
                    <th className="text-left py-3 px-4 font-semibold" style={{ color: "#0A1628" }}>
                      Visa Type
                    </th>
                    <th className="text-left py-3 px-4 font-semibold" style={{ color: "#0A1628" }}>
                      Duration
                    </th>
                    <th className="text-left py-3 px-4 font-semibold" style={{ color: "#0A1628" }}>
                      Cost
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b" style={{ borderColor: "#E5E7EB" }}>
                    <td className="py-3 px-4">Employment Visa</td>
                    <td className="py-3 px-4">2–3 years</td>
                    <td className="py-3 px-4">Usually free to employee</td>
                  </tr>
                  <tr className="border-b" style={{ borderColor: "#E5E7EB" }}>
                    <td className="py-3 px-4">Green Visa</td>
                    <td className="py-3 px-4">5 years</td>
                    <td className="py-3 px-4">£750–£1,100</td>
                  </tr>
                  <tr className="border-b" style={{ borderColor: "#E5E7EB" }}>
                    <td className="py-3 px-4">Golden Visa</td>
                    <td className="py-3 px-4">10 years (renewable)</td>
                    <td className="py-3 px-4">AED 9,884.75 (Dubai property route)</td>
                  </tr>
                  <tr className="border-b" style={{ borderColor: "#E5E7EB" }}>
                    <td className="py-3 px-4">Freelancer Visa</td>
                    <td className="py-3 px-4">1 year</td>
                    <td className="py-3 px-4">£1,500–£3,200</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">Retirement Visa</td>
                    <td className="py-3 px-4">5 years (renewable)</td>
                    <td className="py-3 px-4">£750–£1,100</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              * Costs are approximate and based on exchange rates at the time of publication.
              Actual fees in AED may vary by sponsor authority and include service charges.
            </p>
          </div>
        </section>

        {/* Patrick's Tip */}
        <section className="px-4 py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div
              className="p-6 md:p-8 rounded-lg border-l-4"
              style={{ backgroundColor: "#F9FAFB", borderColor: "#E5E7EB" }}
            >
              <h3 className="text-xl font-bold mb-4" style={{ color: "#0A1628" }}>
                Patrick's Tip
              </h3>
              <p className="text-gray-700 leading-relaxed">
                The most common mistake UK expats make is waiting until they arrive to sort
                their visa documents. Get your degree attested and your medical paperwork in
                order before you board the plane. This can save you weeks of delays and
                frustration once you're in Dubai. Start the attestation process at least two
                months before your planned departure date, and keep all original documents
                safe until your residence visa is fully stamped.
              </p>
            </div>
          </div>
        </section>

        {/* Recommended visa specialists */}
        <section className="px-4 py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-3" style={{ color: "#0A1628" }}>
              Need help with your visa application?
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              UAE visa rules can be complex, especially if your situation doesn&apos;t fit neatly
              into one category. We recommend speaking to a specialist before you apply — a
              small upfront fee for advice can save weeks of delays and rejected applications.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Look for a licensed UAE PRO (public relations officer) service or an immigration
              consultancy registered with the relevant free zone or the GDRFA. Most offer a short
              paid consultation, and many employers&apos; own PRO teams will handle the process for
              you if you ask.
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="px-4 py-12 md:px-8 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
              Next Steps
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link
                href="/visa-checker"
                className="block p-6 rounded-lg text-center font-semibold transition-transform hover:scale-105"
                style={{ backgroundColor: "#C9A84C", color: "#0A1628" }}
              >
                Check Which Visa You Qualify For
              </Link>
              <Link
                href="/guides/housing"
                className="block p-6 rounded-lg text-center font-semibold transition-transform hover:scale-105"
                style={{ backgroundColor: "#FDF8ED", color: "#C9A84C", border: "2px solid #C9A84C" }}
              >
                Read Our Housing Guide
              </Link>
            </div>
          </div>
        </section>

        {/* Related Guides */}
        <section className="px-4 py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-8" style={{ color: "#0A1628" }}>
              Related Guides
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Link
                href="/guides/housing"
                className="p-6 rounded-lg hover:bg-gray-800 transition"
                style={{ backgroundColor: "rgba(201, 168, 76, 0.05)", borderLeft: "4px solid #C9A84C" }}
              >
                <h4 className="font-bold mb-2" style={{ color: "#0A1628" }}>
                  Finding a Home in Dubai
                </h4>
                <p className="text-gray-500 text-sm">
                  Navigate the rental and property market as a UK expat
                </p>
              </Link>
              <Link
                href="/guides/banking"
                className="p-6 rounded-lg hover:bg-gray-800 transition"
                style={{ backgroundColor: "rgba(201, 168, 76, 0.05)", borderLeft: "4px solid #C9A84C" }}
              >
                <h4 className="font-bold mb-2" style={{ color: "#0A1628" }}>
                  Banking & Finance
                </h4>
                <p className="text-gray-500 text-sm">
                  Open a bank account and manage your money in the UAE
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer style={{ backgroundColor: "#F9FAFB", borderTop: "1px solid #E5E7EB" }}>
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-8 flex flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 Dubai Expat. All rights reserved.</p>
          <Link href="/" className="font-medium text-[#C9A84C] hover:underline">
            ← Back to home
          </Link>
        </div>
      </footer>
    </>
  );
}
