import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/site-layout";
import { PageHero } from "@/components/site/page-hero";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FAQSection } from "@/components/site/faq-section";
import { CtaStrip } from "@/components/site/cta-strip";
import {
  Landmark,
  LineChart,
  Megaphone,
  Users2,
  Building2,
  Package,
  Cpu,
  Lightbulb,
  Scale,
  GraduationCap,
  FlaskConical,
  Layers,
} from "lucide-react";

export const Route = createFileRoute("/aims-scope")({
  head: () => ({
    meta: [
      { title: "Focus & Scope — EJFFABLS" },
      {
        name: "description",
        content:
          "EJFFABLS publishes original research across food science, fashion technology, biotechnology, nutrition, health sciences, and allied disciplines.",
      },
      { property: "og:title", content: "Focus & Scope — EJFFABLS" },
      {
        property: "og:description",
        content:
          "Subject areas, methodological standards, and manuscript types accepted by EJFFABLS.",
      },
    ],
    links: [{ rel: "canonical", href: "/aims-scope" }],
  }),
  component: AimsScope,
});

// 10 subject areas straight from the policy document (Section 5.1–5.10).
const AREAS = [
  {
    icon: Landmark,
    title: "Food Science & Technology",
    body: "Food chemistry, food engineering, food processing, food microbiology, food packaging, quality control, food safety, sensory analysis, food preservation, functional foods, novel food products, post-harvest technology.",
  },
  {
    icon: Building2,
    title: "Nutrition & Dietetics",
    body: "Human nutrition, clinical nutrition, diet therapy, nutraceuticals, public health nutrition, sports nutrition, nutritional biochemistry, dietary supplements, community nutrition, pediatric nutrition.",
  },
  {
    icon: LineChart,
    title: "Fashion Technology & Design",
    body: "Textile engineering, apparel manufacturing, fashion design, wearable technology, smart textiles, sustainable fashion, textile chemistry, fashion merchandising, technical textiles, garment production.",
  },
  {
    icon: Megaphone,
    title: "Biotechnology & Bioengineering",
    body: "Agricultural biotechnology, industrial biotechnology, medical biotechnology, genetic engineering, bioinformatics, bioprocess engineering, synthetic biology, enzymology, biomaterials, bioremediation.",
  },
  {
    icon: Users2,
    title: "Life Sciences & Biology",
    body: "Molecular biology, genetics, microbiology, botany, zoology, marine biology, immunology, cell biology, physiology, ecology, evolutionary biology, developmental biology, neurobiology.",
  },
  {
    icon: Scale,
    title: "Environmental Sustainability",
    body: "Circular economy, green manufacturing, waste management, environmental impact assessment, sustainable agriculture, renewable energy, climate change adaptation, pollution control, eco-friendly materials, sustainable development.",
  },
  {
    icon: Lightbulb,
    title: "Health Sciences & Medicine",
    body: "Public health, pharmacology, toxicology, epidemiology, healthcare management, biomedical sciences, alternative medicine, personalized medicine, pathology, regenerative medicine.",
  },
  {
    icon: Cpu,
    title: "Precision Agriculture",
    body: "Agri-tech, smart farming, crop science, soil science, plant breeding, hydroponics, agricultural economics, agro-informatics, pest management, agricultural machinery.",
  },
  {
    icon: FlaskConical,
    title: "Interdisciplinary Bio-Life Sciences",
    body: "Biophysics, biochemistry, computational biology, bio-based materials, ethnobotany, biomimetics, nanobiotechnology, astrobiology, synthetic ecology, systems biology.",
  },
  {
    icon: GraduationCap,
    title: "Textile Innovation & Management",
    body: "Textile recycling, natural fibers, synthetic fibers, dyeing and printing, textile testing, supply chain in fashion, fashion marketing, retail management, eco-textiles, textile economics.",
  },
];

const MANUSCRIPT_TYPES = [
  "Original Research Papers",
  "Review Articles",
  "Technical Notes",
  "Case Studies",
  "Conceptual Papers",
  "Theoretical Papers",
  "Thesis Notes",
  "Book Notes",
];

const FAQS = [
  {
    q: "Do you accept qualitative research?",
    a: "Yes. EJFFABLS welcomes theoretical, empirical, conceptual, qualitative, quantitative and mixed-method studies that make a meaningful contribution.",
  },
  {
    q: "Are interdisciplinary papers welcome?",
    a: "Yes, provided the paper clearly establishes its connection with food, fashion, or bio-life sciences and its academic, professional, policy, or societal value.",
  },
  {
    q: "Can I submit a case study?",
    a: "Yes. Case studies are one of the accepted manuscript categories alongside original research, reviews, technical notes, conceptual and theoretical papers, thesis notes, and book notes.",
  },
  {
    q: "Are country- or region-specific studies welcome?",
    a: "Absolutely — provided the findings are of broader theoretical, empirical, methodological, policy-based, or practical relevance.",
  },
];

function AimsScope() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Focus & Scope"
        title="What EJFFABLS publishes"
        intro="EJFFABLS focuses on the publication of original, authentic, and high-quality research in food science, food technology, nutrition, biotechnology, fashion technology, textile innovation, life sciences, environmental sustainability, bioengineering, healthcare, and interdisciplinary biological sciences."
      />
      <div className="container-page py-12">
        <Breadcrumbs trail={[{ label: "About", to: "/about" }, { label: "Focus & Scope" }]} />

        <section className="grid gap-8 lg:grid-cols-3">
          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-6">
              <div className="text-xs uppercase tracking-[0.2em] text-brand font-semibold">
                Focus of the journal
              </div>
              <p className="mt-2 font-serif text-lg leading-snug">
                Theoretical and practice-oriented research that contributes to academic knowledge,
                professional understanding, institutional development, policy formulation, business
                decision-making, and contemporary managerial practices.
              </p>
              <div className="mt-6 rule-gold" />
              <div className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">
                Manuscripts accepted
              </div>
              <ul className="mt-3 space-y-1.5 text-sm">
                {MANUSCRIPT_TYPES.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <Layers className="mt-0.5 h-3.5 w-3.5 flex-none text-brand" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl font-semibold">Scope of the journal</h2>
            <div className="mt-2 rule-gold" />
            <p className="mt-4 text-sm text-muted-foreground">
              EJFFABLS welcomes submissions across the following ten subject areas.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {AREAS.map((a) => (
                <article
                  key={a.title}
                  className="rounded-xl border border-border bg-card p-5 transition hover:border-brand/40 hover:shadow-elev"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-muted text-brand">
                    <a.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-serif text-base font-semibold">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{a.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-brand/30 bg-brand-muted/20 p-8">
          <h2 className="font-serif text-2xl font-semibold">Scope disclaimer</h2>
          <div className="mt-2 rule-gold" />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            A manuscript must make a clear contribution to food science, fashion technology,
            biotechnology, nutrition, health sciences, or an allied discipline. Interdisciplinary
            papers may be considered when their connection with the journal's scope is adequately
            established.
          </p>
        </section>

        <div className="mt-16">
          <FAQSection items={FAQS} />
        </div>

        <CtaStrip
          eyebrow="Match our scope?"
          title="Start your submission"
          intro="If your work fits our aims, submit today. Manuscripts are evaluated through external double-blind peer review."
          actions={[
            { label: "Submit a manuscript", to: "/submit", primary: true },
            { label: "Read author guidelines", to: "/author-guidelines" },
          ]}
        />
      </div>
    </SiteLayout>
  );
}
