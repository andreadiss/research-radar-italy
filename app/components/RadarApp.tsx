"use client";

import Link from "next/link";
import { SiteTopbar } from "@/app/components/SiteTopbar";
import type { Route } from "next";
import { CalendarClock, FileText, MapPin, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { isAvailableGrant, isOpenPosition, italyToday } from "@/lib/opportunity-status";
import { FloatingIntentMenu } from "@/app/components/FloatingIntentMenu";
import { HomeFavoritesPreview } from "@/app/components/HomeFavoritesPreview";
import { NextBestActions } from "@/app/components/NextBestActions";
import { GuidesLink, HomeEditorialLinks } from "@/app/components/EditorialArticle";
import { latestInsight } from "@/lib/insight-editions";
import { OpportunityActions } from "@/app/components/OpportunityActions";
import { OpportunityPreview } from "@/app/components/OpportunityPreview";
import { TrackedLink } from "@/app/components/TrackedLink";
import { positionTypes } from "@/lib/filters";
import { grants } from "@/lib/grants";
import { positions } from "@/lib/positions";
import editorialAdditions from "@/lib/generated/editorial-additions.json";
import { isNewPosition, positionDiscoveryDate, positionFreshnessLabel, positionFreshnessSummary } from "@/lib/position-freshness.mjs";
import { positionTitleContext } from "@/lib/position-title-context.mjs";
import { positionCardPresentation } from "@/lib/position-card-copy.mjs";
import { deadlineClass, deadlineLabel, daysUntil } from "@/lib/deadline-status.mjs";
import type { GrantOpportunity } from "@/lib/types";

type SearchParams = {
  q?: string;
  type?: string;
  discipline?: string;
  region?: string;
  funding?: string;
  program?: string;
  sort?: string;
  telematic?: string;
  intent?: string;
};

type Intent = "home" | "posizioni" | "bandi";
type SortOrder = "recenti" | "meno-recenti";

type SubjectChip = {
  label: string;
  filters: Pick<SearchParams, "q" | "discipline">;
};

const subjectChips: SubjectChip[] = [
  { label: "Medicina e salute", filters: { discipline: "Medicina e salute" } },
  { label: "Biologia, biotech e farmacia", filters: { discipline: "Biologia, biotech e farmacia" } },
  { label: "Ingegneria, informatica e AI", filters: { discipline: "Ingegneria, informatica e AI" } },
  { label: "Matematica, fisica e chimica", filters: { discipline: "Matematica, fisica e chimica" } },
  { label: "Ambiente, agraria e veterinaria", filters: { discipline: "Ambiente, agraria e veterinaria" } },
  { label: "Architettura, design e territorio", filters: { discipline: "Architettura, design e territorio" } },
  { label: "Economia, diritto e politica", filters: { discipline: "Economia, diritto e politica" } },
  {
    label: "Psicologia",
    filters: { discipline: "Psicologia" }
  },
  {
    label: "Filosofia, storia, lingue e pedagogia",
    filters: { discipline: "Filosofia, storia, lingue e pedagogia" }
  }
];

const popularSearches = [
  { path: "/posizioni/psicologia", label: "Psicologia" },
  { path: "/posizioni/dottorati", label: "Dottorati" },
  { path: "/posizioni/postdoc", label: "Postdoc" },
  { path: "/posizioni/contratti-di-ricerca", label: "Contratti di ricerca" },
  { path: "/posizioni/ricercatori-tempo-determinato", label: "Ricercatori RTT" },
  { path: "/funding/prin", label: "Bandi PRIN" },
  { path: "/funding/msca", label: "MSCA" },
  { path: "/funding/erc", label: "ERC" }
] as const;

export function RadarApp({ initialIntent = "home" }: { initialIntent?: Intent } = {}) {
  const [searchParams, setSearchParams] = useState<SearchParams>({});
  const [today, setToday] = useState(process.env.NEXT_PUBLIC_BUILD_DATE ?? italyToday());
  useEffect(() => {
    const refreshDay = () => setToday(italyToday());
    refreshDay();
    window.addEventListener("focus", refreshDay);
    return () => window.removeEventListener("focus", refreshDay);
  }, []);
  const openPositions = useMemo(
    () => positions.filter((position) => isOpenPosition(position, today)),
    [today]
  );
  const positionTitles = useMemo(
    () => new Map(openPositions.map((position) => [position.id, positionCardPresentation(position, positionTitleContext(position, openPositions).heading).title])),
    [openPositions]
  );
  const recentPositions = sortPositions(
    openPositions.filter((position) => position.publishedAt <= today),
    "recenti"
  ).slice(0, 6);
  const visibleGrants = grants.filter((grant) => isAvailableGrant(grant, today));
  const grantPrograms = Array.from(new Set(visibleGrants.map((grant) => grant.program))).sort();
  const savedPreview = { count: 0, items: [] };
  const intent: Intent =
    searchParams.intent === "bandi" ? "bandi" : searchParams.intent === "posizioni" ? "posizioni" : initialIntent;
  const sortOrder = normalizeSortOrder(searchParams.sort);
  const intentPositions = openPositions;
  const filtered = sortPositions(
    intentPositions.filter((position) => matchesFilters(position, searchParams)),
    sortOrder
  );
  const filteredGrants = sortGrants(
    visibleGrants.filter((grant) => matchesGrantFilters(grant, searchParams)),
    sortOrder
  );
  const closingSoon = filtered.filter((position) => daysUntil(position.deadline, today) <= 14).length;
  const { homeLabel: homeFreshnessLabel } = useMemo(
    () => positionFreshnessSummary(intentPositions, today, editorialAdditions),
    [intentPositions, today]
  );
  const newGrantsToday = visibleGrants.filter((grant) => grant.firstSeenAt && isToday(grant.firstSeenAt, today)).length;
  const canShowPositionResults =
    selectedValues(searchParams.type).length > 0 ||
    selectedValues(searchParams.discipline).length > 0 ||
    isTelematicFilterActive(searchParams);
  const heroTitle =
    intent === "home"
      ? "Trova opportunità accademiche in Italia."
      : intent === "posizioni"
        ? "Tutte le opportunità di lavoro"
        : "Grants & Funding";
  return (
    <main className="shell">
      <Suspense fallback={null}>
        <RadarQuerySync onChange={setSearchParams} />
      </Suspense>
      <SiteTopbar />

      <section className={heroClass(intent)}>
        <div className="hero-main">
          <h1>{heroTitle}</h1>
          {intent === "home" ? (
            <div className="entry-points" aria-label="Scegli percorso">
              <TrackedLink
                className="entry-point"
                event="home_intent_clicked"
                href="/posizioni"
                properties={{ intent: "posizioni", count: openPositions.length }}
              >
                <Search size={20} />
                <span>
                  <strong>Posizioni aperte</strong>
                  <small>Dottorati, RTT, postdoc, professori e contratti</small>
                  {homeFreshnessLabel ? <span className="fresh-badge position-freshness-summary">{homeFreshnessLabel}</span> : null}
                </span>
                <em>{openPositions.length}</em>
              </TrackedLink>
              <TrackedLink
                className="entry-point"
                event="home_intent_clicked"
                href="/funding"
                properties={{ intent: "bandi", count: visibleGrants.length }}
              >
                <FileText size={20} />
                <span>
                  <strong>Grants & Funding</strong>
                  <small>PRIN/PNRR, ERC e funding calls</small>
                </span>
                {newGrantsToday > 0 ? <span className="fresh-badge">{newGrantsToday} nuovi oggi</span> : null}
                <em>{visibleGrants.length}</em>
              </TrackedLink>
            </div>
          ) : null}
          {intent === "home" ? <HomeEditorialLinks /> : null}
          {intent === "home" ? (
            <nav className="popular-searches" aria-label="Ricerche accademiche popolari">
              <span>Ricerche popolari</span>
              <div>
                {popularSearches.map((page) => (
                  <Link href={page.path as Route} key={page.path}>
                    {page.label}
                  </Link>
                ))}
              </div>
            </nav>
          ) : null}
          {intent === "home" ? (
            <HomeFavoritesPreview count={savedPreview?.count ?? 0} items={savedPreview?.items ?? []} />
          ) : null}
          {intent === "home" ? <NextBestActions /> : null}
        </div>
      </section>

      {intent === "home" && recentPositions.length > 0 ? (
        <section className="home-recent" aria-labelledby="home-recent-title">
          <div className="home-recent-heading">
            <div>
              <span>Dal catalogo MUR</span>
              <h2 id="home-recent-title">Ultime opportunità sul sito</h2>
            </div>
            <Link className="back-link" href={"/posizioni/?sort=recenti" as Route}>
              Vedi tutte le posizioni
            </Link>
          </div>
          <div className="home-recent-grid">
            {recentPositions.map((position) => {
              const presentation = positionCardPresentation(position);
              const freshnessLabel = positionFreshnessLabel(position, today, editorialAdditions);
              return (
              <Link className="home-recent-card" href={`/positions/${position.id}` as Route} key={position.id}>
                <div className="badges"><span className="badge type">{position.positionType}</span>
                  {freshnessLabel ? <span className="badge">{freshnessLabel}</span> : null}</div>
                <h3>{positionTitles.get(position.id) ?? position.title}</h3>
                <p className="home-recent-summary">{presentation.summary}</p>
                <p>{position.institution}</p>
                <div>
                  <span><MapPin size={14} />{position.location}</span>
                  <span><CalendarClock size={14} />{deadlineLabel(position.deadline, today)}</span>
                </div>
              </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      {intent !== "home" ? (
        <FloatingIntentMenu
          grantsCount={visibleGrants.length}
          grantsHref={intentHref(searchParams, "bandi")}
          intent={intent}
          positionsCount={openPositions.length}
          positionsHref={intentHref(searchParams, "posizioni")}
        />
      ) : null}

      {intent === "posizioni" ? (
      <section className="workspace">
        <div className="results">
          <div className="results-chips" aria-label="Filtri rapidi per posizioni aperte">
              <div className="quick-filter-group">
                <span className="quick-filter-label">Tipo</span>
                <div className="chip-row">
                  {positionTypes.map((type) => {
                    const count = filterCount(intentPositions, searchParams, { type });
                    const freshCount = freshPositionCount(intentPositions, searchParams, { type }, today);

                    return (
                      <TrackedLink
                        className={chipClass(paramHasValue(searchParams.type, type))}
                        event="position_filter_clicked"
                        href={filterHref(searchParams, "type", type, intent)}
                        key={type}
                        properties={{ filter_group: "type", filter_value: type, result_count: count }}
                      >
                        {type}
                        <small>{count}</small>
                        {freshCount > 0 ? (
                          <span className="fresh-chip-badge" aria-label={freshLabel(freshCount)} title={freshLabel(freshCount)} />
                        ) : null}
                      </TrackedLink>
                    );
                  })}
                </div>
              </div>
              <div className="quick-filter-group subject-picker">
                <span className="quick-filter-label">Materia</span>
                <div className="chip-row subject-chip-row">
                  {subjectChips.map((chip) => {
                    const freshCount = freshPositionCount(intentPositions, searchParams, chip.filters, today);

                    return (
                      <TrackedLink
                        className={chipClass(subjectActive(searchParams, chip.filters))}
                        event="position_filter_clicked"
                        href={subjectHref(searchParams, chip.filters, intent)}
                        key={chip.label}
                        properties={{
                          filter_group: "discipline",
                          filter_value: chip.label,
                          result_count: subjectCount(intentPositions, searchParams, chip.filters)
                        }}
                      >
                        {chip.label}
                        <small>{subjectCount(intentPositions, searchParams, chip.filters)}</small>
                        {freshCount > 0 ? (
                          <span className="fresh-chip-badge" aria-label={freshLabel(freshCount)} title={freshLabel(freshCount)} />
                        ) : null}
                      </TrackedLink>
                    );
                  })}
                </div>
              </div>
              <div className="quick-filter-group">
                <span className="quick-filter-label">Modalità</span>
                <div className="chip-row">
                  {(() => {
                    const count = filterCount(intentPositions, searchParams, { telematic: "true" });
                    const freshCount = freshPositionCount(intentPositions, searchParams, { telematic: "true" }, today);

                    return (
                      <TrackedLink
                        className={chipClass(isTelematicFilterActive(searchParams))}
                        event="position_filter_clicked"
                        href={filterHref(searchParams, "telematic", "true", intent)}
                        properties={{ filter_group: "telematic", filter_value: "true", result_count: count }}
                      >
                        Università telematiche
                        <small>{count}</small>
                        {freshCount > 0 ? (
                          <span className="fresh-chip-badge" aria-label={freshLabel(freshCount)} title={freshLabel(freshCount)} />
                        ) : null}
                      </TrackedLink>
                    );
                  })()}
                </div>
              </div>
          </div>
          <nav className="editorial-nav position-resources" aria-label="Guide e insight per la ricerca">
            <Link href="/guide/cercare-opportunita-ricerca">Guida: ruoli, requisiti e stipendi</Link>
            <Link href={latestInsight.path}>Insights: {latestInsight.month}</Link>
            <GuidesLink />
          </nav>
          {canShowPositionResults ? (
            <>
              <div className="results-header">
                <div>
                  <h2>
                    Posizioni aperte
                    <span className="results-count">{filtered.length} su {intentPositions.length}</span>
                    <span className="results-deadline-count">{closingSoon} scadenze entro 14 giorni</span>
                  </h2>
                </div>
                <SortControls intent={intent} searchParams={searchParams} />
              </div>
            </>
          ) : null}
          {!canShowPositionResults ? (
            <div className="empty-state guided-filter-state">
              <Search size={24} />
              <h3>Scegli un filtro per vedere le posizioni</h3>
              <Link href="/posizioni/indice" className="back-link">Esplora tutte le opportunità per scadenza</Link>
              <p>
                Parti da un tipo di posizione o da una materia: mostreremo solo opportunità rilevanti, senza affollare la pagina.
              </p>
            </div>
          ) : filtered.length > 0 ? (
            <div className="jobs-list">
              {filtered.map((position) => {
                const { topic, summary: previewSummary } = positionCardPresentation(position);
                const freshnessLabel = positionFreshnessLabel(position, today, editorialAdditions);
                return (
                  <article className="job-card" key={position.id}>
                  <div className="job-card-top">
                    <div className="badges">
                      <span className="badge type">{position.positionType}</span>
                      {freshnessLabel ? <span className="badge">{freshnessLabel}</span> : null}
                    </div>
                    <div className="card-side-actions">
                      <span className={deadlineClass(position.deadline, today)}>
                        <CalendarClock size={15} />
                        {deadlineLabel(position.deadline, today)}
                      </span>
                      <OpportunityActions
                        detailHref={`/positions/${position.id}`}
                        opportunityId={position.id}
                        opportunityType="position"
                        title={positionTitles.get(position.id) ?? position.title}
                      />
                    </div>
                  </div>
                  <OpportunityPreview
                    detailHref={`/positions/${position.id}` as Route}
                    meta={`${position.institution} / ${position.ssd} / ${position.location}`}
                    sourceHref={position.sourceUrl}
                    summary={previewSummary}
                    title={positionTitles.get(position.id) ?? position.title}
                    triggerClassName="card-main-link preview-title-button"
                  >
                    <h3 className="job-title">{positionTitles.get(position.id) ?? position.title}</h3>
                  </OpportunityPreview>
                  <div className="job-primary-meta" aria-label="Ente e località">
                    <strong>{position.institution}</strong>
                    <span><MapPin size={14} />{position.location}</span>
                  </div>
                  <div className="job-research-context" aria-label="Ambito della posizione">
                    <p>
                      <span>Area disciplinare</span>
                      <strong>{position.discipline}</strong>
                    </p>
                    <p>
                      <span>Settore scientifico</span>
                      <strong>{position.ssd && position.ssd !== "-" ? position.ssd : "Non disponibile nella scheda"}</strong>
                    </p>
                  </div>
                  <div className="job-topic">
                    <span>{topic.label}</span>
                    <p className="job-summary">{topic.text}</p>
                  </div>
                  <Link href={`/positions/${position.id}`} className="back-link">Dettagli e fonte ufficiale</Link>
                  <div className="job-meta">
                    <span>Pubblicato {formatDate(position.publishedAt)}</span>
                    <span>{position.sourceName}</span>
                  </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={24} />
              <h3>Nessun bando trovato</h3>
              <p>
                Non ci sono opportunità aperte con questi filtri.
                Rimuovi un filtro o scegli un'altra categoria.
              </p>
              <div className="empty-actions">
                <Link className="button secondary" href="/posizioni">
                  Mostra tutte le posizioni
                </Link>
                <Link className="button secondary" href="/posizioni?type=Contratto+di+ricerca">
                  Contratti di ricerca
                </Link>
                <Link className="button secondary" href="/posizioni?type=PhD">
                  PhD
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
      ) : null}


      {intent === "bandi" ? (
      <section className="workspace">
        <div className="results">
          <div className="results-chips" aria-label="Filtri rapidi per grants">
            <div className="quick-filter-group">
              <span className="quick-filter-label">Programma</span>
              <div className="chip-row">
                {grantPrograms.map((program) => {
                  const count = grantCount(visibleGrants, searchParams, { program });

                  return (
                    <TrackedLink
                      className={chipClass(searchParams.program === program)}
                      event="grant_filter_clicked"
                      href={filterHref(searchParams, "program", program, intent)}
                      key={program}
                      properties={{ filter_group: "program", filter_value: program, result_count: count }}
                    >
                      {program}
                      <small>{count}</small>
                    </TrackedLink>
                  );
                })}
              </div>
            </div>
            <div className="quick-filter-group">
              <span className="quick-filter-label">Materia</span>
              <div className="chip-row subject-chip-row">
                {subjectChips.map((chip) => (
                  <TrackedLink
                    className={chipClass(subjectActive(searchParams, chip.filters))}
                    event="grant_filter_clicked"
                    href={subjectHref(searchParams, chip.filters, intent)}
                    key={chip.label}
                    properties={{
                      filter_group: "discipline",
                      filter_value: chip.label,
                      result_count: grantCount(visibleGrants, searchParams, chip.filters)
                    }}
                  >
                    {chip.label}
                    <small>{grantCount(visibleGrants, searchParams, chip.filters)}</small>
                  </TrackedLink>
                ))}
              </div>
            </div>
          </div>
          <div className="results-header">
            <div>
              <h2>
                Grants & Funding
                <span className="results-count">{filteredGrants.length} su {visibleGrants.length}</span>
              </h2>
            </div>
            <SortControls intent={intent} searchParams={searchParams} />
          </div>
          {filteredGrants.length > 0 ? (
            <div className="jobs-list">
              {filteredGrants.map((grant) => (
                <GrantCard grant={grant} key={grant.id} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <FileText size={24} />
              <h3>Nessun grant trovato</h3>
              <p>Rimuovi un filtro o prova uno dei programmi principali.</p>
              <div className="empty-actions">
                <Link className="button secondary" href="/funding">
                  Tutti i grants
                </Link>
                <Link className="button secondary" href="/funding?program=PRIN">
                  PRIN
                </Link>
                <Link className="button secondary" href="/funding?program=MSCA">
                  MSCA
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
      ) : null}
      <footer className="site-footer" aria-label="Informazioni sul sito">
        <Link href="/posizioni/indice">Indice delle opportunità</Link>
        <Link href="/about">About</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/cookie">Cookie</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/contact">Contatti</Link>
      </footer>
    </main>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
}

function isToday(value: string, today: string) {
  return value.slice(0, 10) === today;
}

function grantStatusLabel(grant: GrantOpportunity) {
  if (grant.status === "open") {
    return "Aperto";
  }

  if (grant.status === "upcoming") {
    return "In apertura";
  }

  if (grant.status === "closed") {
    return "Chiuso";
  }

  return "Da verificare";
}

function GrantCard({ grant }: { grant: GrantOpportunity }) {
  return (
    <article className="job-card grant-card">
      <div className="job-card-top">
        <div className="badges">
          <span className="badge type">{grant.program}</span>
          <span className="badge funding">{grant.funder}</span>
          <span className="badge">{grant.discipline}</span>
        </div>
        <div className="card-side-actions">
          <span className="deadline-pill grant-status">
            <FileText size={15} />
            {grantStatusLabel(grant)}
          </span>
          <OpportunityActions
            detailHref={`/grants/${grant.id}`}
            opportunityId={grant.id}
            opportunityType="grant"
            title={grant.title}
          />
        </div>
      </div>
      <Link className="card-main-link" href={`/grants/${grant.id}`}>
        <h3 className="job-title">{grant.title}</h3>
      </Link>
      <p className="job-summary">{grant.summary}</p>
      <div className="grant-facts" aria-label="Informazioni grant">
        <span>
          <strong>Scadenza</strong>
          {formatGrantDeadline(grant.deadline)}
        </span>
        <span>
          <strong>Budget</strong>
          {grant.amount ?? "Da fonte ufficiale"}
        </span>
        <span>
          <strong>Eligibility</strong>
          {grant.eligibility}
        </span>
      </div>
      <div className="job-meta">
        <span>{grant.sourceName}</span>
        <span>{grant.sourceType === "official_call" ? "Call ufficiale" : "Fonte ufficiale"}</span>
      </div>
    </article>
  );
}

function SortControls({ intent, searchParams }: { intent: Intent; searchParams: SearchParams }) {
  const sortOrder = normalizeSortOrder(searchParams.sort);

  return (
    <div className="sort-controls" aria-label="Ordina risultati">
      <span>Ordina</span>
      <div className="chip-row">
        <TrackedLink
          className={chipClass(sortOrder === "recenti")}
          event={intent === "bandi" ? "grant_sort_clicked" : "position_sort_clicked"}
          href={filterHref(searchParams, "sort", "recenti", intent)}
          properties={{ sort_order: "recenti" }}
        >
          Più recenti
        </TrackedLink>
        <TrackedLink
          className={chipClass(sortOrder === "meno-recenti")}
          event={intent === "bandi" ? "grant_sort_clicked" : "position_sort_clicked"}
          href={filterHref(searchParams, "sort", "meno-recenti", intent)}
          properties={{ sort_order: "meno-recenti" }}
        >
          Meno recenti
        </TrackedLink>
      </div>
    </div>
  );
}

function formatGrantDeadline(value: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Intl.DateTimeFormat("it-IT", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(new Date(`${value}T00:00:00`));
  }

  return value;
}

function filterHref(searchParams: SearchParams, key: keyof SearchParams, value: string, intent: Intent = "home") {
  const params = new URLSearchParams();

  for (const [paramKey, paramValue] of Object.entries(searchParams)) {
    if (paramValue && paramKey !== "intent") {
      params.set(paramKey, paramValue);
    }
  }

  const currentValue = searchParams[key];

  if (key === "type" || key === "discipline") {
    const nextValues = toggleValue(currentValue, value);
    if (nextValues.length > 0) {
      params.set(key, nextValues.join("|"));
    } else {
      params.delete(key);
    }
  } else if (currentValue === value) {
    params.delete(key);
  } else {
    params.set(key, value);
  }

  const query = params.toString();
  const basePath = intentBasePath(intent);
  return (query ? `${basePath}?${query}` : basePath) as Route;
}

function chipClass(active: boolean) {
  return active ? "quick-chip active" : "quick-chip";
}

function subjectHref(searchParams: SearchParams, filters: SubjectChip["filters"], intent: Intent = "home") {
  const params = new URLSearchParams();

  for (const [paramKey, paramValue] of Object.entries(searchParams)) {
    if (paramValue && paramKey !== "q" && paramKey !== "intent") {
      params.set(paramKey, paramValue);
    }
  }

  if (filters.discipline) {
    const nextValues = toggleValue(searchParams.discipline, filters.discipline);
    if (nextValues.length > 0) {
      params.set("discipline", nextValues.join("|"));
    } else {
      params.delete("discipline");
    }
  }

  const query = params.toString();
  const basePath = intentBasePath(intent);
  return (query ? `${basePath}?${query}` : basePath) as Route;
}

function subjectActive(searchParams: SearchParams, filters: SubjectChip["filters"]) {
  return (
    (!filters.q || searchParams.q === filters.q) &&
    (!filters.discipline || paramHasValue(searchParams.discipline, filters.discipline))
  );
}

function subjectCount(
  candidatePositions: typeof positions,
  searchParams: SearchParams,
  filters: SubjectChip["filters"]
) {
  return filterCount(candidatePositions, searchParams, filters);
}

function filterCount(
  candidatePositions: typeof positions,
  searchParams: SearchParams,
  overrides: Partial<SearchParams>
) {
  const candidateFilters = { ...searchParams, ...overrides };

  return candidatePositions.filter((position) => matchesFilters(position, candidateFilters)).length;
}

function freshPositionCount(
  candidatePositions: typeof positions,
  searchParams: SearchParams,
  overrides: Partial<SearchParams>,
  today: string
) {
  const candidateFilters = { ...searchParams, ...overrides };

  return candidatePositions.filter((position) => isNewPosition(position, today, editorialAdditions) && matchesFilters(position, candidateFilters))
    .length;
}

function freshLabel(count: number) {
  return count === 1 ? "1 nuova oggi" : `${count} nuove oggi`;
}

function matchesFilters(position: (typeof positions)[number], searchParams: SearchParams) {
  const query = searchParams.q?.trim().toLowerCase() ?? "";
  const haystack = buildHaystack(position);

  return (
    (!query || haystack.includes(query)) &&
    (selectedValues(searchParams.type).length === 0 || selectedValues(searchParams.type).includes(position.positionType)) &&
    (selectedValues(searchParams.discipline).length === 0 || selectedValues(searchParams.discipline).includes(position.discipline)) &&
    (!isTelematicFilterActive(searchParams) || isTelematicPosition(position)) &&
    (!searchParams.region || position.region === searchParams.region) &&
    (!searchParams.funding || position.fundingType === searchParams.funding)
  );
}

function selectedValues(value?: string) {
  return String(value ?? "")
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
}

function heroClass(intent: Intent) {
  return intent === "posizioni"
    ? "hero detail-hero positions-hero"
    : intent === "bandi"
      ? "hero detail-hero grants-hero"
      : "hero";
}

function RadarQuerySync({ onChange }: { onChange: (params: SearchParams) => void }) {
  const params = useSearchParams();
  const query = params.toString();
  useEffect(() => {
    const values = new URLSearchParams(query);
    const next: SearchParams = {};
    for (const key of ["q", "type", "discipline", "region", "funding", "program", "sort", "telematic", "intent"] as const) {
      next[key] = values.get(key) ?? undefined;
    }
    onChange(next);
  }, [query, onChange]);
  return null;
}

function paramHasValue(currentValue: string | undefined, value: string) {
  return selectedValues(currentValue).includes(value);
}

function toggleValue(currentValue: string | undefined, value: string) {
  const values = selectedValues(currentValue);
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

function grantCount(
  candidateGrants: GrantOpportunity[],
  searchParams: SearchParams,
  overrides: Partial<SearchParams>
) {
  const candidateFilters = { ...searchParams, ...overrides };

  return candidateGrants.filter((grant) => matchesGrantFilters(grant, candidateFilters)).length;
}

function matchesGrantFilters(grant: GrantOpportunity, searchParams: SearchParams) {
  const query = searchParams.q?.trim().toLowerCase() ?? "";
  const haystack = [
    grant.title,
    grant.program,
    grant.funder,
    grant.discipline,
    grant.status,
    grant.summary,
    grant.sourceName
  ]
    .join(" ")
    .toLowerCase();

  return (
    (!query || haystack.includes(query)) &&
    (!searchParams.program || grant.program === searchParams.program) &&
    (!searchParams.discipline ||
      grant.discipline === searchParams.discipline ||
      grant.discipline === "Tutte le discipline")
  );
}

function intentHref(searchParams: SearchParams, intent: "posizioni" | "bandi") {
  const params = new URLSearchParams();
  const excludedKeys =
    intent === "bandi"
      ? new Set(["intent", "type", "region", "funding", "telematic"])
      : new Set(["intent", "program"]);

  for (const [paramKey, paramValue] of Object.entries(searchParams)) {
    if (paramValue && !excludedKeys.has(paramKey)) {
      params.set(paramKey, paramValue);
    }
  }

  const query = params.toString();
  const basePath = intentBasePath(intent);
  return (query ? `${basePath}?${query}` : basePath) as Route;
}

function intentBasePath(intent: Intent) {
  if (intent === "posizioni") {
    return "/posizioni";
  }

  if (intent === "bandi") {
    return "/funding";
  }

  return "/";
}

function buildHaystack(position: (typeof positions)[number]) {
  return [
    position.title,
    position.institution,
    position.department,
    position.location,
    position.region,
    position.discipline,
    position.ssd,
    position.gsd,
    position.fundingType,
    position.summary,
    ...(position.requirements ?? [])
  ]
    .join(" ")
    .toLowerCase();
}

function normalizeSortOrder(value?: string): SortOrder {
  return value === "meno-recenti" ? "meno-recenti" : "recenti";
}

function sortPositions(candidatePositions: Array<(typeof positions)[number]>, sortOrder: SortOrder) {
  return [...candidatePositions].sort((left, right) =>
    compareByDate(sortableDate(positionDiscoveryDate(left, editorialAdditions)), sortableDate(positionDiscoveryDate(right, editorialAdditions)), sortOrder)
  );
}

function sortGrants(candidateGrants: GrantOpportunity[], sortOrder: SortOrder) {
  return [...candidateGrants].sort((left, right) =>
    compareByDate(grantSortDate(left), grantSortDate(right), sortOrder)
  );
}

function compareByDate(leftTimestamp: number, rightTimestamp: number, sortOrder: SortOrder) {
  return sortOrder === "meno-recenti" ? leftTimestamp - rightTimestamp : rightTimestamp - leftTimestamp;
}

function grantSortDate(grant: GrantOpportunity) {
  return sortableDate(grant.publishedAt ?? grant.firstSeenAt ?? grant.opensAt ?? grant.deadline);
}

function sortableDate(value?: string) {
  if (!value) return 0;
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function isTelematicFilterActive(searchParams: SearchParams) {
  return searchParams.telematic === "true";
}

function isTelematicPosition(position: (typeof positions)[number]) {
  const institution = normalizeText(position.institution);
  return (
    institution.includes("telematica") ||
    institution.includes("pegaso") ||
    institution.includes("ecampus") ||
    institution.includes("e campus") ||
    institution.includes("guglielmo marconi") ||
    institution.includes("uninettuno") ||
    institution.includes("niccolo cusano") ||
    institution.includes("nicolo cusano") ||
    institution.includes("unitelma") ||
    institution.includes("mercatorum") ||
    institution.includes("iuline") ||
    institution.includes("giustino fortunato") ||
    institution.includes("universitas mercatorum")
  );
}

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}




