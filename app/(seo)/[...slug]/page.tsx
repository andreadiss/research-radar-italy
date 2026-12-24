import type { Metadata, Route } from "next";
import Link from "next/link";
import { SiteTopbar } from "@/app/components/SiteTopbar";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { grants } from "@/lib/grants";
import { positions } from "@/lib/positions";
import { isAvailableGrant, isOpenPosition } from "@/lib/opportunity-status";
import { absoluteUrl, jsonLd } from "@/lib/seo";
import { getSeoLandingPage, seoLandingPages, type SeoLandingPage } from "@/lib/seo-landing-pages";
import { doctoralCourses, doctoralIntake } from "@/lib/position-topic.mjs";
import { positionTitleContext } from "@/lib/position-title-context.mjs";
import { positionCardPresentation, reviewedPositionCardSummary } from "@/lib/position-card-copy.mjs";

type PageProps = { params: { slug: string[] } };
const openPositions = positions.filter((position) => isOpenPosition(position));

export const dynamicParams = false;

export function generateStaticParams() {
  return seoLandingPages.map((page) => ({ slug: page.segments }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const page = getSeoLandingPage(params.slug);
  if (!page) return { title: "Pagina non trovata", robots: { index: false, follow: false } };

  return {
    title: page.metaTitle,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: absoluteUrl(page.path),
      languages: { "it-IT": absoluteUrl(page.path) }
    },
    openGraph: {
      type: "website",
      locale: "it_IT",
      url: absoluteUrl(page.path),
      title: page.metaTitle,
      description: page.description
    },
    twitter: { card: "summary_large_image", title: page.metaTitle, description: page.description }
  };
}

export default function SeoLandingRoute({ params }: PageProps) {
  const page = getSeoLandingPage(params.slug);
  if (!page) notFound();

  const items = landingItems(page);
  const disciplines = landingDisciplines(page);
  const disciplineSection = landingDisciplineSection(page);
  const positionTypes = landingPositionTypes(page);
  const regions = landingRegions(page);
  const regionSection = landingRegionSection(page);
  const structuredData = buildStructuredData(page, items);

  return (
    <main className="shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <SiteTopbar />

      <section className="detail-shell seo-landing-shell">
        <nav className="seo-breadcrumbs" aria-label="Percorso">
          <Link href="/">Home</Link>
          <span>/</span>
          {page.kind === "positions" ? <Link href="/posizioni/">Posizioni</Link> : <span>Funding</span>}
          <span>/</span>
          <strong>{page.shortLabel}</strong>
        </nav>

        <article className="seo-landing-card">
          <header className="seo-landing-hero">
            <p className="legal-kicker">Research Radar Italy</p>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
            <div className="seo-count-line">
              <strong>{items.length} opportunita nel radar</strong>
              <Link className="button primary" href={page.primaryHref as Route}>
                {page.primaryLabel}
                <ArrowRight size={17} />
              </Link>
            </div>
          </header>

          <div className="seo-content-grid">
            <section className="seo-opportunity-list">
              <h2>Opportunita disponibili</h2>
              {items.slice(0, 8).map((item) => (
                <Link className="seo-result-link" href={item.href as Route} key={item.href}>
                  <strong>{item.title}</strong>
                  {item.summary ? (
                    <span className={page.path === "/posizioni/dottorati" ? "seo-result-summary phd-summary" : "seo-result-summary"}>
                      {item.summary}
                    </span>
                  ) : null}
                  <small>{item.meta}</small>
                </Link>
              ))}
              {items.length === 0 ? (
                <p className="summary">Non ci sono call aperte in questa categoria. Il radar continua a monitorare le fonti ufficiali.</p>
              ) : null}
              <Link className="back-link" href={page.primaryHref as Route}>
                Esplora la vista completa
                <ExternalLink size={15} />
              </Link>
            </section>

            <section className="seo-copy-block">
              <h2>{page.guideTitle}</h2>
              {page.guide.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p><strong>Nota:</strong> Research Radar facilita la scoperta e il confronto. La fonte ufficiale resta il riferimento per requisiti, allegati e candidatura.</p>
              {page.kind === "positions" ? (
                <p>Hai trovato un’opportunità pertinente? <Link href="/guide/leggere-bando-ricerca"><u>Otto controlli prima di candidarti</u></Link>.</p>
              ) : null}
            </section>
          </div>

          {disciplines.length > 0 && disciplineSection ? (
            <section className="seo-faq" aria-labelledby="disciplines-title">
              <h2 id="disciplines-title">{disciplineSection.title}</h2>
              <p>{disciplineSection.description}</p>
              <nav className="seo-related-links" aria-label={disciplineSection.ariaLabel}>
                {disciplines.map((discipline) => (
                  <Link href={discipline.href as Route} key={discipline.name}>
                    {discipline.name} ({discipline.count})
                  </Link>
                ))}
              </nav>
            </section>
          ) : null}

          {positionTypes.length > 0 ? (
            <section className="seo-faq" aria-labelledby="position-types-title">
              <h2 id="position-types-title">Opportunità in Psicologia per tipo</h2>
              <p>Scegli il tipo di posizione per restringere la ricerca senza perdere il filtro Psicologia.</p>
              <nav className="seo-related-links" aria-label="Tipi di posizione in Psicologia">
                {positionTypes.map((positionType) => (
                  <Link href={positionType.href as Route} key={positionType.name}>
                    {positionType.name} ({positionType.count})
                  </Link>
                ))}
              </nav>
            </section>
          ) : null}

          {regions.length > 0 && regionSection ? (
            <section className="seo-faq" aria-labelledby="regions-title">
              <h2 id="regions-title">{regionSection.title}</h2>
              <p>{regionSection.description}</p>
              <nav className="seo-related-links" aria-label={regionSection.ariaLabel}>
                {regions.map((region) => (
                  <Link href={region.href as Route} key={region.name}>
                    {region.name} ({region.count})
                  </Link>
                ))}
              </nav>
            </section>
          ) : null}

          <section className="seo-faq">
            <h2>Domande frequenti</h2>
            {page.faqs.map((faq) => (
              <div className="seo-faq-item" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </section>

          <nav className="seo-related-links" aria-label="Altre ricerche utili">
            {seoLandingPages.filter((related) => related.path !== page.path).map((related) => (
              <Link href={related.path as Route} key={related.path}>{related.shortLabel}</Link>
            ))}
          </nav>
        </article>
      </section>
    </main>
  );
}

function landingRegions(page: SeoLandingPage) {
  const positionType = page.path === "/posizioni/postdoc"
    ? "Postdoc"
    : page.path === "/posizioni/dottorati"
      ? "PhD"
      : page.path === "/posizioni/contratti-di-ricerca"
        ? "Contratto di ricerca"
        : null;
  if (!positionType) return [];

  const counts = positions
    .filter((position) => position.positionType === positionType && isOpenPosition(position))
    .filter((position) => position.region && position.region !== "Italia")
    .reduce((byRegion, position) => {
      byRegion.set(position.region, (byRegion.get(position.region) ?? 0) + 1);
      return byRegion;
    }, new Map<string, number>());

  return Array.from(counts, ([name, count]) => ({
    name,
    count,
    href: `/posizioni/?type=${encodeURIComponent(positionType)}&region=${encodeURIComponent(name)}`
  })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "it"));
}

function landingRegionSection(page: SeoLandingPage) {
  if (page.path === "/posizioni/postdoc") return {
    title: "Postdoc per regione",
    description: "Scegli una regione per vedere le posizioni postdoc attualmente disponibili nel radar.",
    ariaLabel: "Regioni con posizioni postdoc aperte"
  };
  if (page.path === "/posizioni/dottorati") return {
    title: "Dottorati per regione",
    description: "Scegli una regione per vedere i bandi di dottorato attualmente disponibili nel radar.",
    ariaLabel: "Regioni con bandi di dottorato aperti"
  };
  if (page.path === "/posizioni/contratti-di-ricerca") return {
    title: "Contratti di ricerca per regione",
    description: "Scegli una regione per vedere i contratti di ricerca attualmente disponibili nel radar.",
    ariaLabel: "Regioni con contratti di ricerca aperti"
  };
  return null;
}

function landingDisciplines(page: SeoLandingPage) {
  const positionType = page.path === "/posizioni/postdoc"
    ? "Postdoc"
    : page.path === "/posizioni/dottorati"
      ? "PhD"
      : page.path === "/posizioni/contratti-di-ricerca"
        ? "Contratto di ricerca"
        : null;
  if (!positionType) return [];

  const counts = positions
    .filter((position) => position.positionType === positionType && isOpenPosition(position))
    .filter((position) => positionType === "Postdoc" || position.discipline !== "Altro / interdisciplinare")
    .reduce((byDiscipline, position) => {
      byDiscipline.set(position.discipline, (byDiscipline.get(position.discipline) ?? 0) + 1);
      return byDiscipline;
    }, new Map<string, number>());

  return Array.from(counts, ([name, count]) => ({
    name,
    count,
    href: `/posizioni/?type=${encodeURIComponent(positionType)}&discipline=${encodeURIComponent(name)}`
  })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "it"));
}

function landingDisciplineSection(page: SeoLandingPage) {
  if (page.path === "/posizioni/postdoc") return {
    title: "Postdoc per area disciplinare",
    description: "Scegli un’area per vedere le posizioni postdoc attualmente disponibili nel radar.",
    ariaLabel: "Aree disciplinari postdoc"
  };
  if (page.path === "/posizioni/dottorati") return {
    title: "Dottorati per area disciplinare",
    description: "Scegli un’area per vedere i bandi di dottorato attualmente disponibili nel radar.",
    ariaLabel: "Aree disciplinari dottorati"
  };
  if (page.path === "/posizioni/contratti-di-ricerca") return {
    title: "Contratti di ricerca per area disciplinare",
    description: "Scegli un’area per vedere i contratti di ricerca attualmente disponibili nel radar.",
    ariaLabel: "Aree disciplinari dei contratti di ricerca"
  };
  return null;
}

function landingPositionTypes(page: SeoLandingPage) {
  if (page.filter.discipline !== "Psicologia") return [];

  const counts = positions
    .filter((position) => position.discipline === page.filter.discipline && isOpenPosition(position))
    .reduce((byType, position) => {
      byType.set(position.positionType, (byType.get(position.positionType) ?? 0) + 1);
      return byType;
    }, new Map<string, number>());

  return Array.from(counts, ([name, count]) => ({
    name,
    count,
    href: `/posizioni/?type=${encodeURIComponent(name)}&discipline=${encodeURIComponent(page.filter.discipline ?? "")}`
  })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "it"));
}

function doctoralSectorPreview(ssd: string) {
  const entries = ssd.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (!entries.every(line => /^-\s+\S/.test(line))) return ssd;
  const sectors = [...new Set(entries.map(line => line.replace(/^-\s+/, "")))];
  return sectors.length > 3 ? `${sectors.length} settori nella scheda` : sectors.join(", ");
}

function doctoralSummary(position: (typeof positions)[number]) {
  const intake = doctoralIntake(position);
  if (intake) return intake.preview;
  const courses = doctoralCourses(position);
  if (courses) return courses.map(({ name, places }) => `${name} (${places})`).join(" · ");
  // Many PhD source summaries describe the admissions process, not the research.
  const text = reviewedPositionCardSummary(position)?.trim();
  return text && text !== positionCardPresentation(position).title.trim() ? text : null;
}

function landingItems(page: SeoLandingPage) {
  if (page.kind === "positions") {
    return positions
      .filter((position) => (!page.filter.type || position.positionType === page.filter.type)
        && (!page.filter.discipline || position.discipline === page.filter.discipline)
        && isOpenPosition(position))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .map((position) => ({
        href: `/positions/${position.id}`,
        title: positionCardPresentation(position, positionTitleContext(position, openPositions).heading).title,
        summary: page.path === "/posizioni/dottorati"
          ? doctoralSummary(position)
          : page.path === "/posizioni/postdoc" && position.summary.trim() !== position.title.trim()
            ? positionCardPresentation(position).summary
            : null,
        meta: [
          position.institution,
          position.discipline,
          position.ssd && position.ssd !== "-"
            ? page.path === "/posizioni/dottorati" ? doctoralSectorPreview(position.ssd) : position.ssd
            : null,
          `scadenza ${formatDate(position.deadline)}` + (position.submission ? ` alle ${position.submission.time} (ora italiana)` : "")
        ].filter(Boolean).join(" - ")
      }));
  }

  return grants
    .filter((grant) => grant.program === page.filter.program && isAvailableGrant(grant))
    .map((grant) => ({
      href: `/grants/${grant.id}`,
      title: grant.title,
      summary: null,
      meta: `${grant.funder} - ${grant.discipline} - scadenza ${formatDate(grant.deadline)}`
    }));
}

function buildStructuredData(page: SeoLandingPage, items: ReturnType<typeof landingItems>) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl(`${page.path}#page`),
        url: absoluteUrl(page.path),
        name: page.title,
        description: page.description,
        inLanguage: "it-IT",
        isPartOf: { "@id": absoluteUrl("/#website") },
        mainEntity: { "@id": absoluteUrl(`${page.path}#items`) }
      },
      {
        "@type": "ItemList",
        "@id": absoluteUrl(`${page.path}#items`),
        numberOfItems: items.length,
        itemListElement: items.slice(0, 8).map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          url: absoluteUrl(item.href)
        }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: page.shortLabel, item: absoluteUrl(page.path) }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer }
        }))
      }
    ]
  };
}

function formatDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return new Intl.DateTimeFormat("it-IT", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${value}T00:00:00`));
}

function isPast(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  return new Date(`${value}T23:59:59`).getTime() < Date.now();
}
