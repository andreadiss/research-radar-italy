import type { Metadata } from "next";
import Link from "next/link";
import { EditorialArticle } from "@/app/components/EditorialArticle";
import { december2026Insight as edition } from "@/lib/insight-editions";
import { absoluteUrl } from "@/lib/site-url";

const source = "https://github.com/andreadiss/research-radar-italy/blob/53e08d0bb7e7dea3658fe8e9210d5c4cefe8422d";

export const metadata: Metadata = {
  title: edition.title,
  description: "649 schede pubblicate a dicembre 2026 nel catalogo parziale di Research Radar Italy: tipologie, aree, sedi e temi per orientare la ricerca.",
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

export default function December() {
  return <EditorialArticle category="Insights del mese · Dicembre 2026" title={edition.title} publishedOn="2 gennaio 2027">
    <p><strong>Tra le 649 schede raccolte figurano 199 incarichi di ricerca, 146 postdoc e 117 dottorati.</strong> L’energia compare nei testi di 45 schede, quasi metà delle quali fuori dall’area ingegneristica.</p>
    <p>La copertura è parziale: l’ultima sincronizzazione completa MUR/Cineca è del 21 dicembre 2026, ore 13:06 UTC, prima della fine del mese. Il catalogo è stato integrato con bandi verificati dagli atenei, ma non rappresenta tutti i bandi italiani. Contiamo schede, incluse quelle scadute e archiviate, non posti disponibili o assunzioni.</p>

    <h2>Cerca per attività, non solo per tipologia</h2>
    <DataTable caption="Schede per tipologia, dicembre 2026" label="Tipologia" rows={[
      ["Incarichi di ricerca", 199], ["Postdoc", 146], ["Dottorati", 117],
      ["Contratti di ricerca", 90], ["Ricercatori RTT", 66],
      ["Professore I fascia", 18], ["Tecnologi", 8], ["Professore II fascia", 4], ["Assegni", 1]
    ]} />
    <p>Incarichi, postdoc e contratti sommano 435 schede (67,0%). Se cerchi un progetto su un tema preciso, confronta le attività e i requisiti di queste tipologie: non sono intercambiabili. Parti dai <Link href="/posizioni/postdoc">postdoc</Link>, dai <Link href="/posizioni/dottorati">dottorati</Link> o dal <Link href="/posizioni">catalogo delle opportunità</Link>, che mostra anche le offerte attualmente aperte.</p>

    <h2>Non fermarti all’area disciplinare</h2>
    <DataTable caption="Schede per area nel catalogo" label="Area" rows={[
      ["Ingegneria, informatica e AI", 135],
      ["Altro / interdisciplinare", 122],
      ["Matematica, fisica e chimica", 102],
      ["Biologia, biotech e farmacia", 60],
      ["Medicina e salute", 53],
      ["Ambiente, agraria e veterinaria", 49],
      ["Architettura, design e territorio", 46],
      ["Economia, diritto e politica", 39],
      ["Filosofia, storia, lingue e pedagogia", 32],
      ["Psicologia", 11]
    ]} />
    <p>122 schede sono classificate «Altro / interdisciplinare»; in 184 il catalogo non riporta un settore scientifico-disciplinare (SSD). Un filtro per area o SSD potrebbe quindi escludere opportunità pertinenti. Cerca anche parole chiave e verifica la disciplina nel bando ufficiale prima di decidere.</p>

    <h2>Energia e IA attraversano più aree</h2>
    <DataTable caption="Schede con almeno una menzione, per tema cercato" label="Tema" rows={[
      ["Energia", 45], ["IA e machine learning", 29], ["Tumori e oncologia", 19],
      ["Riferimenti «neuro-»", 18], ["Clima", 11]
    ]} />
    <p>Per l’energia 22 schede su 45 sono classificate fuori da «Ingegneria, informatica e AI»; per IA e machine learning sono 11 su 29. Prova la ricerca testuale nel catalogo prima di restringere l’area. Le menzioni possono essere di contesto e non indicano necessariamente il tema principale della ricerca.</p>

    <h2>Verifica la sede nel bando</h2>
    <p>Lombardia (190) e Lazio (118) sono le regioni più presenti nello snapshot, seguite da Emilia-Romagna e Piemonte (59 ciascuna). Altre 17 schede riportano solo «Italia». Questi conteggi riguardano il catalogo parziale, non la distribuzione nazionale dei posti: controlla la sede effettiva nella fonte ufficiale.</p>

    <aside className="editorial-method">
      <h2>Fonte e metodo</h2>
      <p>Snapshot del catalogo Research Radar Italy al 2 gennaio 2027: 649 ID unici con data di pubblicazione registrata (publishedAt) dal 1° al 31 dicembre, indipendentemente dallo stato o dalla data di inserimento nel Radar. La fonte principale è MUR/Cineca; 26 schede del mese provengono dal registro delle integrazioni editoriali (18 inserite a dicembre, 8 il 1° gennaio). Per queste ultime otto, tutte UniCA, la data ufficiale del 30 dicembre è attestata dall’ateneo, non verificata sul portale MUR. L’ultimo controllo integrale riuscito è del 21 dicembre, 13:06 UTC; copertura storica e comparabilità non validate. Non è possibile dedurre crescita o calo del mercato rispetto ai mesi precedenti.</p>
      <p>Nei titoli e nelle sintesi abbiamo cercato «intelligenza artificiale», «artificial intelligence», «machine learning» e «deep learning», le radici energ-, climat-, neuro-, tumor-, oncolog-, cancer- e il termine «climate». Le cinque famiglie possono sovrapporsi, perdere sinonimi o includere riferimenti di contesto. Consulta <a href={source + "/lib/generated/mur-positions.json"}>lo snapshot dei dati</a>, <a href={source + "/lib/generated/editorial-additions.json"}>il registro editoriale</a>, <a href={source + "/lib/generated/mur-check-status.json"}>il checkpoint</a> e <a href={source + "/scripts/monthly-insights.mjs"}>lo script di calcolo</a>.</p>
    </aside>
    <p>Per una candidatura, controlla scadenza, requisiti e modalità di invio nella fonte originale. <Link href="/guide/leggere-bando-ricerca">Come leggere un bando</Link>.</p>
  </EditorialArticle>;
}
