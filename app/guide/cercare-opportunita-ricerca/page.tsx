import type { Metadata } from "next";
import Link from "next/link";
import { EditorialArticle } from "@/app/components/EditorialArticle";
import { absoluteUrl } from "@/lib/site-url";

const title = "Posizioni accademiche in Italia: ruoli, requisiti e stipendi";

export const metadata: Metadata = {
  title,
  description: "Dalla laurea alla docenza: confronta dottorato, incarico di ricerca, postdoc, contratto di ricerca e RTT. Borse, compensi e fasce di RAL con fonti ufficiali.",
  alternates: { canonical: absoluteUrl("/guide/cercare-opportunita-ricerca") }
};

export default function Guide() {
  return <EditorialArticle category="Guida alla ricerca" title={title} publishedOn="19 dicembre 2026">
    <p>Due bandi possono riguardare lo stesso progetto e chiedere titoli diversi. Per scegliere da dove partire, guarda prima <strong>che cosa vuoi fare</strong> e <strong>quale titolo hai già</strong>.</p>
    <ul>
      <li><strong>Hai una laurea magistrale?</strong> Confronta il <a href="#dottorato">dottorato</a>, che porta a un titolo, con l’<a href="#incarico">incarico di ricerca</a>, che ti fa collaborare a un progetto.</li>
      <li><strong>Hai un dottorato o stai per finirlo?</strong> Verifica quando devi avere il titolo per un <a href="#postdoc">postdoc</a> o un <a href="#contratto">contratto di ricerca</a>.</li>
      <li><strong>Vuoi fare anche didattica?</strong> Guarda i posti da <a href="#rtt">ricercatore in tenure track (RTT)</a> e i requisiti per la <a href="#docenza">docenza di ruolo</a>.</li>
    </ul>
    <p>La <strong>RAL</strong> è la retribuzione annua lorda, prima delle trattenute. Le fasce qui sotto sono esempi delle tabelle 2026 dell’Università Statale di Milano, non medie nazionali. Per la tua offerta conta il bando. <a href="#confronto">Come leggere le cifre</a>.</p>

    <h2 id="dottorato">Dottorato (PhD): imparare a fare ricerca</h2>
    <p>Entri per concorso dopo la laurea magistrale o un titolo equivalente. In almeno tre anni sviluppi una ricerca originale e scrivi una tesi. Se un bando raccoglie più corsi, apri l’allegato del corso che ti interessa: controlla quanti posti ci sono e quali hanno una borsa.</p>
    <p><strong>Borsa, non RAL:</strong> il minimo ministeriale è di <strong>16.243 € l’anno</strong>, prima dei contributi a tuo carico. Un posto senza borsa non dà diritto a questa cifra.</p>
    <p><Link href="/posizioni/dottorati">Cerca dottorati</Link> · <a href="https://www.mur.gov.it/it/aree-tematiche/universita/offerta-formativa/dottorati">Requisiti MUR</a> · <a href="https://www.unibo.it/it/studiare/dottorati-master-specializzazioni-e-altra-formazione/dottorati/stai-frequentando-un-dottorato-di-ricerca/borse-di-dottorato">Borsa e contributi (UniBo)</a></p>

    <h2 id="incarico">Incarico di ricerca: collaborare dopo la laurea</h2>
    <p>È una collaborazione continuativa di assistenza alla ricerca, con un tutor. Non serve il dottorato: verifica che il tuo curriculum sia adatto e che la laurea magistrale o a ciclo unico risalga a non più di sei anni. La durata va da uno a tre anni, comprese le proroghe.</p>
    <p><strong>Compenso:</strong> il decreto del 2025 fissa una base minima di <strong>22.500 € annui</strong>, con adeguamento automatico all’indice ISTAT FOI. Cerca l’importo aggiornato nel bando: non è una RAL da dipendente.</p>
    <p><Link href="/posizioni?type=Incarico+di+ricerca">Cerca incarichi di ricerca</Link> · <a href="https://www.unibo.it/it/ateneo/lavora-con-noi/incarichi-di-ricerca">Requisiti UniBo</a> · <a href="https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-592-del-6-8-2025">DM 592/2025, art. 2</a></p>

    <h2 id="postdoc">Incarico postdoc: ricerca ed eventuale didattica</h2>
    <p>È un lavoro dipendente a termine di almeno un anno, prorogabile fino a tre anni complessivi. Oltre alla ricerca, il bando può prevedere collaborazione alla didattica. Di norma serve il dottorato o un titolo equivalente, oppure la specializzazione medica nei settori previsti.</p>
    <p><strong>RAL minima nella tabella UniMi: 29.162,20 €.</strong> È un minimo, non un tetto.</p>
    <p><Link href="/posizioni/postdoc">Cerca postdoc</Link> · <a href="https://www.unibo.it/it/ateneo/lavora-con-noi/incarichi-post-doc">Requisiti UniBo</a> · <a href="https://work.unimi.it/filepub/documenti/Incarichi%20postdoc%20-%20tabelle%20retributive%20e%20costi%20aggiorn%20DPCM%202026%20per%20pubblicazione.pdf">Tabella postdoc (PDF)</a></p>

    <h2 id="contratto">Contratto di ricerca: lavorare su un progetto specifico</h2>
    <p>Anche qui sei dipendente a termine, ma il contratto parte da <strong>due anni</strong>. Di norma serve il dottorato o, nei settori previsti, la specializzazione medica. Se sei all’ultimo anno, controlla la data: per esempio, Bologna ammette chi prevede di ottenere il titolo entro sei mesi dalla pubblicazione del bando.</p>
    <p><strong>RAL UniMi: da 29.162,20 a 40.197,04 €</strong> nelle tre fasce previste. Cerca la fascia indicata per quel progetto.</p>
    <p><Link href="/posizioni/contratti-di-ricerca">Cerca contratti di ricerca</Link> · <a href="https://www.unibo.it/it/ateneo/lavora-con-noi/contratti-di-ricerca">Requisiti UniBo</a> · <a href="https://work.unimi.it/filepub/documenti/Contratti%20di%20ricerca%20-%20tabelle%20retributive%20e%20costi%20aggiorn%20DPCM%202026%20per%20pubblic.pdf">Tabella contratti (PDF)</a></p>

    <h2 id="rtt">Ricercatore in tenure track (RTT): ricerca e insegnamento</h2>
    <p>Il contratto dura sei anni e non è rinnovabile. Fai ricerca, insegni e segui gli studenti. Per partecipare serve il dottorato o la specializzazione medica prevista dal bando. Il passaggio a professore associato <strong>non è automatico</strong>: occorre superare una valutazione.</p>
    <p><strong>RAL UniMi a tempo pieno:</strong> 48.236,46 € con la maggiorazione del 20% oppure 52.256,17 € con quella del 30%. Le cifre includono già la maggiorazione.</p>
    <p><Link href="/posizioni/ricercatori-tempo-determinato">Cerca posti RTT</Link> · <a href="https://www.unibo.it/it/ateneo/lavora-con-noi/docenti-e-ricercatori/personale-ricercatore-a-tempo-determinato">Requisiti UniBo</a> · <a href="https://www.unibo.it/it/ateneo/lavora-con-noi/procedure-valutative-ricercatori-a-tempo-determinato-di-tipologia-b">Valutazione</a> · <a href="https://work.unimi.it/filepub/documenti/RICERCATORI%20A%20TEMPO%20DETERMINATO%20RTT%202026%20ok.pdf">Tabella RTT (PDF)</a></p>

    <h2 id="docenza">Professore associato e ordinario: le due fasce</h2>
    <p>Sono ruoli a tempo indeterminato di ricerca e insegnamento. L’associato è in seconda fascia, l’ordinario in prima. Per le selezioni verifica se serve l’abilitazione scientifica nazionale per quella fascia o se puoi partecipare perché ricopri già un ruolo equivalente. L’abilitazione da sola non assegna il posto.</p>
    <p><strong>RAL UniMi a tempo pieno, nuovo ordinamento.</strong> Gli estremi corrispondono alla prima e all’ultima classe stipendiale della tabella, non a una fascia negoziabile all’ingresso.</p>
    <ul>
      <li><strong>Associato:</strong> da 58.549,78 a 106.383,29 € (<a href="https://work.unimi.it/filepub/documenti/PROFESSORI%20ASSOCIATI%20NUOVO%20ORDINAMENTO%2011%202026%20ok.pdf">classi 0–12, PDF</a>).</li>
      <li><strong>Ordinario:</strong> da 83.428,66 a 145.634,05 € (<a href="https://work.unimi.it/filepub/documenti/PROFESSORI%20ORDINARI%20NUOVO%20ORDINAMENTO%202026_def.pdf">classi 0–11, PDF</a>).</li>
    </ul>
    <p><a href="https://www.unibo.it/it/ateneo/lavora-con-noi/docenti-e-ricercatori/reclutamento-docenti-e-ricercatori-a-tempo-indeterminato">Chi può partecipare alle selezioni (UniBo)</a> · <a href="https://work.unimi.it/rlavoro/retribuzioni/2076.htm">Tabelle UniMi anche a tempo definito</a></p>

    <h2 id="confronto">Come confrontare due bandi</h2>
    <p><strong>Esempio reale.</strong> Nel <a href="https://unical.portaleamministrazionetrasparente.it/archivio22_bandi-di-concorso_0_36995_874_1.html">bando di Fisica dell’Università della Calabria (D.D. 340)</a> l’incarico dura 12 mesi. La somma indicata comprende anche oneri dell’università: non usarla come stipendio. Cerca la voce “lordo percipiente”, cioè il lordo che spetta a chi riceve il compenso.</p>
    <ol>
      <li>Apri due bandi sullo stesso tema. Annota il titolo richiesto e la data entro cui devi averlo.</li>
      <li>Per ciascuno, scrivi sede di lavoro, attività, durata e impegno richiesto. Separa i mesi garantiti dalle eventuali proroghe.</li>
      <li>Confronta solo cifre riferite allo stesso periodo e alla stessa voce. Se leggi solo il costo per l’ente o il budget del progetto, segna “compenso da verificare”.</li>
    </ol>
    <p>Prima di inviare la domanda, <Link href="/guide/leggere-bando-ricerca">controlla allegati, scadenze e modalità di candidatura</Link>.</p>
    <p>Valuti anche un ruolo in azienda? <Link href="/guide/dottorato-azienda-competenze">Trasforma tre episodi del dottorato in esempi per il CV e il colloquio</Link>.</p>
  </EditorialArticle>;
}
