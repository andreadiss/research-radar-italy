import type { Metadata } from "next";
import Link from "next/link";
import { EditorialArticle } from "@/app/components/EditorialArticle";
import { november2026Insight as edition } from "@/lib/insight-editions";
import { absoluteUrl } from "@/lib/site-url";

const source = "https://github.com/andreadiss/research-radar-italy/blob/81b96e7f818a30810c9ff2a6f2876c3e85b03fb8";

export const metadata: Metadata = {
  title: edition.title,
  description: "992 schede di ricerca universitaria pubblicate a novembre 2026: tipologie, aree disciplinari, sedi e temi nei dati MUR/Cineca raccolti da Research Radar Italy.",
  alternates: { canonical: absoluteUrl(edition.path) }
};

function DataTable({ caption, label, rows }: {
  caption: string;
  label: string;
  rows: [string, number][];
}) {
  return <table>
    <caption>{caption}</caption>
    <thead><tr><th scope="col">{label}</th><th scope="col">Schede</th></tr></thead>
    <tbody>{rows.map(([name, count]) => <tr key={name}><th scope="row">{name}</th><td>{count}</td></tr>)}</tbody>
  </table>;
}

export default function November() {
  return <EditorialArticle category="Insights del mese · Novembre 2026" title={edition.title} publishedOn="5 dicembre 2026">
    <p><strong>Quattro schede su dieci sono incarichi di ricerca. L’IA è il tema più citato tra i cinque analizzati, e oltre metà delle relative menzioni compare fuori dall’area «Ingegneria, informatica e AI».</strong></p>
    <p>Abbiamo analizzato 992 schede del catalogo Research Radar Italy con data di pubblicazione a novembre, incluse quelle scadute o archiviate. È una fotografia del catalogo, non un censimento dei bandi italiani.</p>

    <h2>Gli incarichi guidano il catalogo</h2>
    <DataTable caption="Schede per tipologia, novembre 2026" label="Tipologia" rows={[
      ["Incarichi di ricerca", 409], ["Postdoc", 242], ["Contratti di ricerca", 158],
      ["Ricercatori RTT", 120], ["Tecnologi", 22], ["Dottorati", 18],
      ["Professore II fascia", 16], ["Professore I fascia", 7]
    ]} />
    <p>Incarichi, postdoc e contratti sommano 809 schede, l’81,6% del campione. Se cerchi un progetto su un tema preciso, non restringere la ricerca alla sola etichetta «Postdoc»: guarda anche le attività e i requisiti delle altre tipologie.</p>

    <h2>Le aree più rappresentate</h2>
    <DataTable caption="Le cinque aree più presenti nel catalogo" label="Area" rows={[
      ["Ingegneria, informatica e AI", 235], ["Matematica, fisica e chimica", 149],
      ["Economia, diritto e politica", 103], ["Ambiente, agraria e veterinaria", 99],
      ["Medicina e salute", 85]
    ]} />
    <p>Le prime due aree raccolgono 384 schede (38,7%). Tra i settori scientifico-disciplinari (SSD) registrati, le voci più frequenti sono Sistemi di elaborazione delle informazioni (43), Informatica (28) e Fisica sperimentale della materia e applicazioni (19). In 157 schede il catalogo non riporta un SSD.</p>

    <h2>IA ed energia ricorrono anche fuori dall’ingegneria</h2>
    <DataTable caption="Schede con almeno una menzione, per tema cercato" label="Tema" rows={[
      ["IA e machine learning", 63], ["Energia", 45], ["Riferimenti «neuro-»", 30],
      ["Clima", 18], ["Tumori e oncologia", 18]
    ]} />
    <p>Dei 63 risultati per IA e machine learning, 33 sono classificati fuori da «Ingegneria, informatica e AI», di cui 12 in «Economia, diritto e politica». Per l’energia sono 22 su 45. Se cerchi per tema, prova la ricerca testuale prima di applicare un solo filtro disciplinare. Una menzione può essere di contesto: non identifica necessariamente il tema principale del progetto.</p>

    <h2>Dove si concentrano le schede</h2>
    <p>Lombardia (181) e Lazio (152) sono le regioni più presenti nello snapshot, seguite da Emilia-Romagna e Piemonte (125 ciascuna). Altre 39 schede riportano solo «Italia». Verifica sempre nel bando ufficiale che la sede indicata corrisponda al luogo di lavoro.</p>

    <aside className="editorial-method">
      <h2>Fonte e metodo</h2>
      <p>Fonte: dati MUR/Cineca raccolti da Research Radar Italy, ultimo controllo riuscito il 5 dicembre 2026. Abbiamo contato una volta ciascun ID con data di pubblicazione dal 1° al 30 novembre; le date osservate vanno dal 2 al 30. I conteggi riguardano schede, non posti, assunzioni o bandi ancora aperti. La copertura storica non è verificata: non confrontiamo i volumi con l’<Link href="/insights/2026-10">edizione di ottobre</Link> per dedurre crescita o calo del mercato.</p>
      <p>Abbiamo cercato nei titoli e nelle sintesi «intelligenza artificiale», «artificial intelligence», «machine learning» e «deep learning», oltre alle radici energ-, climat-, neuro-, tumor-, oncolog-, cancer- e al termine «climate». Una scheda può rientrare in più temi; la ricerca può perdere sinonimi o includere riferimenti di contesto. Consulta <a href={source + "/lib/generated/mur-positions.json"}>lo snapshot dei dati</a> e <a href={source + "/scripts/monthly-insights.mjs"}>lo script di calcolo</a>.</p>
    </aside>
    <p>Se trovi un’opportunità adatta, controlla scadenza, requisiti e modalità di invio. <Link href="/guide/leggere-bando-ricerca">Come leggere un bando</Link>.</p>
  </EditorialArticle>;
}
