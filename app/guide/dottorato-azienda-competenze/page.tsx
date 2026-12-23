import type { Metadata } from "next";
import { EditorialArticle } from "@/app/components/EditorialArticle";
import { absoluteUrl } from "@/lib/site-url";

const title = "Dal dottorato all’azienda: come raccontare le tue competenze";
const description = "Parti da tre episodi di ricerca e collegali ai requisiti di un annuncio. Con una riga di CV per ricerca e sviluppo e due esempi di colloquio.";
const url = absoluteUrl("/guide/dottorato-azienda-competenze");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "article", locale: "it_IT", title, description, url },
  twitter: { card: "summary", title, description }
};

export default function Guide() {
  return <EditorialArticle category="Carriere fuori dall’università" title={title} publishedOn={null}>
    <p>«Ho studiato le scelte dei consumatori» dice qual era il tema della tesi. «Ho progettato un questionario per confrontare due servizi» spiega anche che cosa sai fare. Quale delle due frasi aiuta di più chi cerca una persona capace di progettare indagini?</p>
    <p>Apri un annuncio che ti interessa e tieni a portata di mano un foglio. Alla fine avrai una frase per il CV e due episodi da raccontare a voce. <strong>L’annuncio e gli esempi qui sotto sono inventati per l’esercizio.</strong> Sostituiscili con esperienze tue.</p>

    <h2>1. Scegli tre episodi di ricerca</h2>
    <p>Una competenza è trasferibile quando puoi usarla anche in un contesto diverso. Per riconoscerla, parti da una scelta che hai fatto tu, anche se il progetto era di gruppo.</p>
    <p><strong>Annuncio di esempio.</strong> Un gruppo di ricerca e sviluppo (R&amp;D) cerca una persona che sappia progettare indagini, controllare la qualità dei dati e spiegare i risultati a colleghi non specialisti.</p>
    <p>Scrivi tre righe seguendo questo ordine: <strong>attività → competenza → evidenza → requisito</strong>. L’evidenza è ciò che puoi usare per ricostruire o dimostrare il tuo contributo.</p>
    <ol>
      <li><strong>Un questionario.</strong> Ho formulato domande per confrontare due servizi → progettazione di questionari → una domanda con le opzioni di risposta e la motivazione della scelta → progettare indagini.</li>
      <li><strong>Un controllo.</strong> Ho verificato perché alcune risposte mancavano → controllo della qualità dei dati → una regola di verifica con dati fittizi → controllare i dati.</li>
      <li><strong>Una presentazione.</strong> Ho riscritto una slide tecnica per un altro gruppo → comunicazione tra discipline → le due versioni della slide ricreate con un esempio neutro → spiegare i risultati a non specialisti.</li>
    </ol>
    <p>Accanto a ogni requisito segna «posso dimostrarlo», «ho poca pratica» oppure «da imparare». Se hai preparato solo le domande, descrivi quelle: non attribuirti la gestione dell’intera indagine.</p>

    <h2>2. Scrivi una riga per il CV in R&amp;D</h2>
    <p>Riprendi l’episodio più vicino al requisito principale. Indica che cosa hai fatto, con quale metodo e che cosa hai prodotto. Includi solo i passaggi che puoi spiegare.</p>
    <p><strong>Prima:</strong> «Ottime capacità analitiche».</p>
    <p><strong>Dopo:</strong> «Ho progettato un questionario su come le persone sceglievano fra due servizi, analizzato le risposte per segmento e motivato una raccomandazione».</p>
    <p><strong>Prova:</strong> un questionario di esempio e una sintesi anonimizzata che puoi condividere. Una raccomandazione non dimostra che qualcuno l’abbia adottata: fermati a ciò che puoi documentare.</p>

    <h2>3. Prepara due risposte per il colloquio</h2>
    <p><strong>«Come hai gestito un problema nei dati?»</strong></p>
    <p>«Alcune domande sembravano avere molte risposte mancanti. Ho ricostruito il percorso del questionario e distinto chi aveva saltato la domanda da chi non l’aveva mai vista. Ho descritto la regola nella nota di analisi».</p>
    <p><strong>«Come hai spiegato un risultato a chi non conosceva il metodo?»</strong></p>
    <p>«La prima slide mostrava una tabella di coefficienti. Per i colleghi di progettazione ho usato un esempio di scelta fra due servizi e spiegato che cosa il confronto non permetteva di concludere. Ho lasciato la tabella in appendice».</p>
    <p>Prova a rispondere senza nomi, dati personali o dettagli riservati. Se non puoi mostrare un documento, descrivi il metodo oppure prepara un esempio con dati fittizi, dichiarandolo come tale.</p>

    <h2>Prima di inviare il CV</h2>
    <p>Rileggi la frase e sottolinea ogni verbo. Sai indicare un esempio per ciascuno? Se no, restringi la frase. Poi prova a raccontare i due episodi senza leggere gli appunti.</p>
    <p>Per approfondire: <a href="https://rea.ec.europa.eu/guidance/research-careers-eu_en">competenze trasferibili nella ricerca (REA, in inglese)</a> e <a href="https://europass.europa.eu/it/create-europass-cv">come adattare il CV all’annuncio (Europass)</a>.</p>
  </EditorialArticle>;
}
