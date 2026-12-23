import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ChartNoAxesCombined } from "lucide-react";
import { SiteTopbar } from "@/app/components/SiteTopbar";
import { insightEditions } from "@/lib/insight-editions";
import { absoluteUrl } from "@/lib/site-url";
import styles from "./page.module.css";

const title = "Guide e insight sulla ricerca universitaria";
const description = "Confronta ruoli e stipendi, impara a leggere i bandi e scopri quali opportunità sono apparse nel catalogo mese per mese.";
const url = absoluteUrl("/guide");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, locale: "it_IT", type: "website" },
  twitter: { title, description, card: "summary" }
};

const guides = [
  {
    path: "/guide/cercare-opportunita-ricerca",
    title: "Posizioni accademiche in Italia: ruoli, requisiti e stipendi",
    summary: "Dal dottorato alla docenza: confronta attività, durata e compensi."
  },
  {
    path: "/guide/leggere-bando-ricerca",
    title: "Come leggere un bando di ricerca",
    summary: "Otto controlli su requisiti, allegati e scadenze prima di candidarti."
  },
  {
    path: "/guide/dottorato-azienda-competenze",
    title: "Dal dottorato all’azienda: come raccontare le tue competenze",
    summary: "Trasforma tre episodi di ricerca in una riga di CV e due risposte per il colloquio."
  }
] as const;

export default function Guides() {
  return (
    <main className="shell">
      <SiteTopbar />
      <div className={styles.hub}>
        <Link className={styles.back} href="/">← Home</Link>
        <h1>Guide e insight</h1>
        <section aria-labelledby="guides">
          <h2 id="guides"><BookOpen aria-hidden="true" /> Guide pratiche</h2>
          <div className={styles.guides}>
            {guides.map(guide => (
              <Link className={styles.card} key={guide.path} href={guide.path}>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
                <strong>Leggi la guida <ArrowRight size={18} aria-hidden="true" /></strong>
              </Link>
            ))}
          </div>
        </section>
        <section aria-labelledby="insights">
          <h2 id="insights"><ChartNoAxesCombined aria-hidden="true" /> Insight mensili</h2>
          <p>Quali opportunità abbiamo raccolto? Ogni edizione descrive il catalogo del mese, con fonti e metodo.</p>
          <div className={styles.editions}>
            {insightEditions.map(edition => (
              <Link className={styles.edition} key={edition.path} href={edition.path}>
                <strong>{edition.month}</strong>
                <div>
                  <h3>{edition.title}</h3>
                  <p>{edition.summary}</p>
                </div>
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
        <Link href="/posizioni" className="button primary">Esplora le opportunità aperte</Link>
      </div>
    </main>
  );
}
