import type { Metadata, Route } from "next";
import Link from "next/link";
import { SiteTopbar } from "@/app/components/SiteTopbar";
import { OfficialSourceLink } from "@/app/components/OfficialSourceLink";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getPositionById, positions } from "@/lib/positions";
import { absoluteUrl, jsonLd, truncateText } from "@/lib/seo";
import { meaningfulRequirements } from "@/lib/requirements.mjs";
import { positionMetadataTitle } from "@/lib/position-metadata-title.mjs";
import { positionAmountLabel } from "@/lib/position-amount";
import { positionTitleContext } from "@/lib/position-title-context.mjs";
import { positionCardPresentation } from "@/lib/position-card-copy.mjs";
import { doctoralCallUrl, doctoralCourses, doctoralIntake, positionTopicPresentation } from "@/lib/position-topic.mjs";
import { relatedPositions } from "@/lib/related-positions";
import { seoLandingPages } from "@/lib/seo-landing-pages";
import { italyToday, isOpenPosition } from "@/lib/opportunity-status";

const openPositions = positions.filter((position) => isOpenPosition(position));

export function generateStaticParams() {
  return positions.map((position) => ({ id: position.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const position = getPositionById(params.id);

  if (!position) {
    return {
      title: "Posizione non trovata",
      robots: { index: false, follow: false }
    };
  }

  const titleContext = positionTitleContext(position, openPositions);
  const title = positionMetadataTitle(truncateText(titleContext.metadataSubject, 100), position.institution, position.id);
  const description = truncateText(
    `${position.title}. ${position.discipline}${position.ssd ? `, ${position.ssd}` : ""}. Scadenza: ${formatDate(position.deadline)}. Fonte: ${position.sourceName}.`
  );
  const url = `/positions/${position.id}`;
  const expired = !isOpenPosition(position);
  const modifiedTime = validModifiedTime(position.publishedAt, position.updatedAt);

  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(url) },
    robots: expired ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      title,
      description,
      url,
      publishedTime: position.publishedAt,
      ...(modifiedTime ? { modifiedTime } : {})
    },
    twitter: {
      card: "summary_large_image",
      title,
      description
    }
  };
}

export default function PositionDetail({ params }: { params: { id: string } }) {
  const position = getPositionById(params.id);

  if (!position) {
    notFound();
  }

  const categoryPage = seoLandingPages.find((page) =>
    page.kind === "positions" && page.filter.type === position.positionType
  );
  const requirements = meaningfulRequirements(position.requirements);
  const amountLabel = positionAmountLabel(position);
  const related = relatedPositions(position, positions, italyToday());
  const modifiedTime = validModifiedTime(position.publishedAt, position.updatedAt);
  const titleContext = positionTitleContext(position, openPositions);
  const active = isOpenPosition(position);
  const topic = positionTopicPresentation(position.title, position.summary, active);
  const callUrl = active ? doctoralCallUrl(position) : null;
  const courses = active ? doctoralCourses(position) : null;
  const intake = active ? doctoralIntake(position) : null;
  const submission = position.submission;
  const closingTime = submission?.time ?? intake?.time;
  const verificationUrl = intake?.url ?? position.verificationUrl;

  // These records contain short source extracts, not complete job descriptions.
  // Use WebPage until the requirements for truthful JobPosting markup are met.
  const opportunityPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absoluteUrl(`/positions/${position.id}#page`),
    name: titleContext.heading,
    description: position.summary,
    inLanguage: "it-IT",
    datePublished: position.publishedAt,
    ...(modifiedTime ? { dateModified: modifiedTime } : {}),
    citation: verificationUrl ? [position.sourceUrl, verificationUrl] : position.sourceUrl,
    about: { "@type": "Organization", name: position.institution },
    url: absoluteUrl(`/positions/${position.id}`),
    sameAs: position.sourceUrl,
    isPartOf: { "@id": absoluteUrl("/#website") }
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Posizioni", item: absoluteUrl("/posizioni") },
      { "@type": "ListItem", position: 3, name: titleContext.heading, item: absoluteUrl(`/positions/${position.id}`) }
    ]
  };
  const structuredData = !isOpenPosition(position)
    ? breadcrumbs
    : {
        "@context": "https://schema.org",
        "@graph": [opportunityPage, breadcrumbs]
      };

  return (
    <main className="shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <SiteTopbar />

      <section className="detail-shell">
        <Link className="back-link" href="/posizioni">
          <ArrowLeft size={17} />
          Torna alle posizioni aperte
        </Link>
        <article className="detail-card">
          {!active ? <p role="status"><strong>Opportunità archiviata.</strong> La scadenza è trascorsa oppure il bando non compare più nell'ultima raccolta della fonte. Verifica eventuali aggiornamenti sulla fonte ufficiale.</p> : null}
          <div className="badges">
            <span className="badge type">{position.positionType}</span>
            <span className="badge">{position.discipline}</span>
          </div>
          <h1>{titleContext.murReference ? position.title : titleContext.heading}</h1>
          <div className="job-meta">
            {titleContext.murReference ? <span>{titleContext.murReference}</span> : null}
            <span>{position.institution}</span>
            <span>{position.department}</span>
            <span>{courses ? "Sede amministrativa: " : ""}{position.location}</span>
          </div>

          <div className="detail-grid">
            <DetailItem label={closingTime ? "Scadenza" : "Deadline"} value={formatDate(position.deadline) + (closingTime ? ` · ore ${closingTime} (ora italiana)` : "")} />
            <DetailItem label="Pubblicato" value={formatDate(position.publishedAt)} />
            {position.updatedAt ? <DetailItem label="Aggiornamento scheda" value={formatDate(position.updatedAt)} /> : null}
            <DetailItem label="Settore scientifico-disciplinare (SSD)" value={position.ssd} />
            {position.gsd ? <DetailItem label="Gruppo scientifico-disciplinare (GSD)" value={position.gsd} /> : null}
            <DetailItem label="Durata" value={intake ? "3 anni" : position.duration} />
            {!intake && amountLabel !== null ? <DetailItem label="Importo" value={amountLabel} /> : null}
            <DetailItem label="Lingua" value={intake?.language ?? position.language} />
          </div>

          {submission ? (
            <p className="summary">
              <strong>Termine perentorio: <time dateTime={submission.closesAt}>31 dicembre 2026 alle {submission.time} (ora italiana)</time>.</strong>{" "}
              L’art. 3 del bando del Conservatorio (pagine 7–8) richiede l’invio prima dell’orario indicato dal MUR (23:59).
              Invia la domanda firmata (Allegato A) via PEC a <span style={{ overflowWrap: "anywhere" }}>{submission.pec}</span>{" "}
              con gli allegati richiesti, inclusa la ricevuta PagoPA.
            </p>
          ) : null}
          {callUrl ? (
            <p className="summary">
              Il <a href={callUrl}>3° bando del Politecnico di Milano (42° ciclo)</a> indica come termine
              le <strong>14:00 del 14 gennaio 2027</strong> (ora italiana). Verifica l’orario e gli allegati sul sito dell’ateneo prima di candidarti.
            </p>
          ) : null}
          {intake ? <>
            <p className="summary">{intake.note}</p>
            <h2>{intake.heading}</h2>
            <ul className="summary">
              {intake.options.map(option => <li key={option}>{option}</li>)}
            </ul>
            <p className="summary">{intake.funding}</p>
          </> : courses ? <>
            <h2>Posti per corso</h2>
            <ul className="summary">
              {courses.map(({ code, name, places }) => (
                <li key={code}><strong>{name}</strong> ({code}): {places} {places === 1 ? "posto" : "posti"}</li>
              ))}
            </ul>
            <p className="summary">Per Medicina clinica e molecolare, la borsa sul monitoraggio della leucemia linfatica cronica dipende dalla stipula della convenzione di finanziamento.</p>
            <p className="summary">Se scegli più corsi, presenta una domanda distinta per ciascuno. Verifica requisiti, sedi e prove nell’Allegato 1 del bando UniPG (D.R. 3117/2026).</p>
          </> : <>
            <h2>{topic.label}</h2>
            <p className="summary">{topic.text}</p>
          </>}

          {!intake && topic.text !== position.summary ? <>
            <h2>Descrizione del bando</h2>
            <p className="summary">{position.summary}</p>
          </> : null}

          <h2>Requisiti principali</h2>
          {requirements.length > 0 ? <ul className="summary">
            {requirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul> : <p className="summary">Consulta la fonte ufficiale per i requisiti completi.</p>}

          <div className="topbar-actions">
            <OfficialSourceLink className="button primary" href={submission && verificationUrl ? verificationUrl : position.sourceUrl}>
              <ExternalLink size={17} />
              {submission ? "Bando del Conservatorio (PDF)" : "Apri fonte ufficiale"}
            </OfficialSourceLink>
            {verificationUrl ? (
              <OfficialSourceLink className="button secondary" href={submission ? position.sourceUrl : verificationUrl}>
                <ExternalLink size={17} />
                {submission ? "Scheda MUR" : intake ? "Bando e allegati dell’istituzione" : "Apri il bando completo dell’ateneo"}
              </OfficialSourceLink>
            ) : null}
          </div>
          {related.length > 0 ? (
            <section aria-labelledby="related-opportunities-title">
              <h2 id="related-opportunities-title">Opportunità correlate</h2>
              <ul className="summary">
                {related.map((item) => <li key={item.id}>
                  <Link href={`/positions/${item.id}/`}>{positionCardPresentation(item, positionTitleContext(item, openPositions).heading).title} — {item.institution}</Link>
                  {" · Scadenza: "}{formatDate(item.deadline)}
                  {item.submission ? ` alle ${item.submission.time} (ora italiana)` : null}
                </li>)}
              </ul>
            </section>
          ) : null}
          <Link className="back-link" href={categoryPage ? `${categoryPage.path}/` as Route : "/posizioni/indice/"}>
            {categoryPage ? `Altre opportunità: ${categoryPage.shortLabel}` : "Esplora altre opportunità aperte"}
          </Link>
        </article>
      </section>
    </main>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="detail-item">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function formatDate(value: string) {
  if (!value || !Number.isFinite(new Date(value).getTime())) return "Da verificare sulla fonte ufficiale";
  return new Intl.DateTimeFormat("it-IT", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(new Date(value));
}

function validModifiedTime(publishedAt: string, updatedAt?: string) {
  return updatedAt && updatedAt >= `${publishedAt}T00:00:00` ? updatedAt : undefined;
}
