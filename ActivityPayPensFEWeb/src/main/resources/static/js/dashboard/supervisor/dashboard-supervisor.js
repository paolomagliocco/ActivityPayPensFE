 const globalObject = typeof window !== 'undefined' ? window : global;

let attivitaSupervisorList = [];
let attivitaSupervisorListFiltrata = [];
let listaStatiAttivita = [];
let chartTortaAttivitaGruppi;
let statiGantt;
let idAttivitaCorrenteDaModificare;
let attivitaSelezionata;
let idAttivitaDaEliminare;
let attivitaDaModificare ;
let errorSalvataggioAttivitaFlag;


let idGanttUnivociArray = [];
let ganttSupervisorList;
let ganttSupervisorListFiltrata = [];

let idReferentiUnivociArray;
let gruppiSupervisorList;
let gruppiSupervisorListFiltrata = [];

let mappaGanttById = {};
let mappaGruppoByNome = {};

let chartLineeGruppi;

let statoAttivitaCorrente;

let paginaCorrente = 1;
let elementiPerPaginaSelezionati = 3;

let elementoPaginazioneAttivitaSupervisor;
let elementoPaginazioneGanttSupervisor;

let paginaGanttCorrente = 1;
let elementiGanttPerPaginaSelezionati = 2;

let paginaGruppiCorrente = 1;
let elementiGruppiPerPaginaSelezionati = 3;
let elementoPaginazioneGruppoSupervisor;

// per il caricamento del calendario delle attivita in scadenza
let date;
let currYear;
let currMonth;
let attivitaPerGiornoList;

let ganttArrayPerSelezioneScadenze;
let idGanttSelezionato;

let idGanttPerFileScadenze;
let nomeGanttPerFileScadenze

let ganttArrayCondivisiSelezionati = [];
let attivitaCollegateArray = [];
let idAttivitaSelezionata;
let idAttivitaPadre;
let gruppiAssociatiAlGantt = [];

let listaAttivitaGanttDaSalvare = [];
let listaGruppiGanttDaSalvare = [];
let applicazioniGanttSelezionate = [];
let referentiGanttList;
let referentiGanttSelezionati = [];
let statoGanttPrecedente= "";


$(document).ready(function() {
  /* Estraggo tutti i dati [attivita - gantt - gruppi] che servono sulla dashboard del Supervisor */
  effettuaTutteLeEstrazioniDeiDatiLegatiAlSupervisor();

  elementoPaginazioneAttivitaSupervisor = $("#attivitaSupervisorPaginazione");
  elementoPaginazioneGanttSupervisor = $("#ganttSupervisorPaginazione");
 // elementoPaginazioneGruppiSupervisor = $("#sezione-cerca-gruppi-supervisor#gruppiSupervisorPaginazione");

 /*Inizializzo la pagina del calendario scadenze */
  inizializzaPaginaCalendarioScadenze();
  gestisciEventiClick();

});


/* ----------------------  ESTRAZIONE DI TUTTI I DATI DEL SUPERVISOR ---------------------- */
function effettuaTutteLeEstrazioniDeiDatiLegatiAlSupervisor(){
      /* Estraggo gli stati delle Attivita e dei Gantt che servono per gli input select dei filtri */
      estraiTuttiGliStatiAttivita();
      estraiTuttiGliStatiDelGantt();

       /* Estraggo tutte le attività legate ai gruppi e ai gantt gestiti dall'utente supervisor */
      cercaTutteAttivitaLegateAlTipoUtente();

      /* Estraggo tutti i gruppi di cui l'utente supervisor è il referente */
      cercaTuttiGruppiLegatiAlTipoUtente();
}



/* ----------------------  ESTRAZIONE DEGLI STATI DELLE ATTIVITA ---------------------- */

function estraiTuttiGliStatiAttivita(){
      $.ajax({
        type: "POST",
        url: CONTEXT_PATH + "/attivita/estraiTuttiGliStatiAttivita",
        data: {
          "paginaCorrente": 1,
          "numeroElementiPerPagina": 25
        },
        success: function(response) {
          spinnerShowOff();
          gestisciEstraiTuttiGliStatiDelleAttivita(response);
        },
        error: function(xhr, ajaxOptions, thrownError) {
      //    spinnerShowOff();
          $("#modalGenericSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
          $("#modalGenericGestioneGantt").modal();
        }
      });
}

function gestisciEstraiTuttiGliStatiDelleAttivita(response){
    const select = document.getElementById("selectStatoAttivitaSupervisor");
    select.innerHTML = "";

    // ✅ option di default
    select.appendChild(new Option("TUTTI GLI STATI", ""));

    if (response.result === true && Array.isArray(response.tipoStatoAttivitaList)) {
        response.tipoStatoAttivitaList.forEach(statoAttivita => {
            select.appendChild(
                new Option(statoAttivita.descrizione.toUpperCase(), statoAttivita.id)
            );
        });

        // setta la select degli stati (dentro la modale di modifica delle attivita)
        settaSelectStatiAttivitaDiModificaAttivitaModal(response);
    }
}


function settaSelectStatiAttivitaDiModificaAttivitaModal(response){
    const select = document.getElementById("selectStatoAttivita");
    select.innerHTML = "";

    if (response.result === true && Array.isArray(response.tipoStatoAttivitaList)) {
        response.tipoStatoAttivitaList.forEach(statoAttivita => {
            select.appendChild(
                new Option(statoAttivita.descrizione.toUpperCase(), statoAttivita.id)
            );
        });
    }
}


/* ----------------------  ESTRAZIONE DEGLI STATI DEI GANTT ---------------------- */

function estraiTuttiGliStatiDelGantt() {
      spinnerShowOn();
      $.ajax({
        type: "POST",
        url: CONTEXT_PATH + "/ganttMultipli/estraiTuttiGliStatiDelGantt",
        data: {
          "id": null,
          "descrizione": null,
          "paginaCorrente": 1,
          "numeroElementiPerPagina": 10
        },
        success: function(response) {
          spinnerShowOff();
          gestisciEstraiTuttiGliStatiDelGantt(response);
        },
        error: function(xhr, ajaxOptions, thrownError) {
      //    spinnerShowOff();
          $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
          $("#modalGenericGestioneGantt").modal();
        }
      });
}


function gestisciEstraiTuttiGliStatiDelGantt(response){
     document.getElementById("selectStatoGanttSupervisor").innerHTML = "";
          var option = "";
          if (response.result == true) {
            statiGantt = response.statiGantt;
            if(statiGantt != null){
                  inserisciGliStatiDelGanttNelCampoDiSelezione(statiGantt);
              }
            } else {
               $("#modalGenericSupervisor #messaggio").text(response.descrizioneErrore);
               $("#modalGenericSupervisor").modal();
          }
}


function inserisciGliStatiDelGanttNelCampoDiSelezione(statiGantt){
      let optionDefault = new Option("TUTTI GLI STATI","");
      document.getElementById("selectStatoGanttSupervisor").append(optionDefault);
      statiGantt.forEach(function(stato) {
        option = new Option(stato.descrizione.toUpperCase(),stato.id);
        document.getElementById("selectStatoGanttSupervisor").append(option);
      });
}



/* ----------------------  ESTRAZIONE DI TUTTE LE ATTIVITA DEI GRUPPI GESTITI DAL SUPERVISOR ---------------------- */

function cercaTutteAttivitaLegateAlTipoUtente(){
    spinnerShowOn();
    $.ajax({
          type: "POST",
          url: CONTEXT_PATH + "/dashboard/cercaTutteAttivitaLegateAlTipoUtente",
          success: function(response) {
                    spinnerShowOff();
                    gestisciCercaTutteAttivitaLegateAlTipoUtente(response);
          },
          error: function(xhr, ajaxOptions, thrownError) {
            spinnerShowOff();
            $("#modalGenericSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
            $("#modalGenericSupervisor").modal();
          }
        });
}


function gestisciCercaTutteAttivitaLegateAlTipoUtente(response){
    let option = "";
    if (response.result == true) {
      let attivitaList = response.attivitaList;
      attivitaSupervisorList = attivitaList;
      if(idAttivitaDaEliminare != null || idAttivitaCorrenteDaModificare != null){
          // entro qui se ho eliminato una attività e sto ricaricando la ricerca
          caricaAttivitaSupervisor(attivitaSupervisorList);
          idAttivitaDaEliminare = null;
          idAttivitaCorrenteDaModificare = null;
      }else{
          /* Dopo aver estratto la lista delle attività legate ai gruppi, creo il relativo grafico a Torta */
          creaIlGraficoTortaPerLeAttivitaDeiGruppi(attivitaSupervisorList);
          /* Vado a cercare i Gantt legati alle attività estratte per creare il secondo grafico a Istogramma */
          caricaGliIdGanttDaListaAttivitaSupervisor(attivitaSupervisorList);
      }
    } else {
      $("#modalGenericSupervisor #messaggio").text(response.descrizioneErrore);
      $("#modalGenericSupervisor").modal();
    }
}



/* ----------------------  CREAZIONE DEL GRAFICO A TORTA DELLE ATTIVITA' LEGATE AI GRUPPI DEL SUPERVISOR  ---------------------- */

function creaIlGraficoTortaPerLeAttivitaDeiGruppi(attivitaSupervisorList) {

    if (!Array.isArray(attivitaSupervisorList) || attivitaSupervisorList.length === 0) {
        console.warn("Nessuna attività disponibile per il grafico a torta");
        return;
    }

    // ===============================
    // 1️⃣ Aggregazione attività per gruppo di lavoro
    // ===============================
    const mappaGruppi = {};

    attivitaSupervisorList.forEach(attivita => {

        if (!attivita.gruppoLavoro) {
            return;
        }

        // "Gruppo A;Gruppo B;" → ["Gruppo A", "Gruppo B"]
        const gruppi = attivita.gruppoLavoro
            .split(';')
            .map(g => g.trim())
            .filter(g => g.length > 0);

        gruppi.forEach(nomeGruppo => {
            if (!mappaGruppi[nomeGruppo]) {
                mappaGruppi[nomeGruppo] = 0;
            }
            mappaGruppi[nomeGruppo]++;
        });
    });

    const labels = Object.keys(mappaGruppi);
    const data = Object.values(mappaGruppi);

    if (labels.length === 0) {
        console.warn("Nessun gruppo valido trovato per il grafico");
        return;
    }

    // ===============================
    // 2️⃣ Distrugge grafico precedente
    // ===============================
    if (chartTortaAttivitaGruppi) {
        chartTortaAttivitaGruppi.destroy();
    }

    // ===============================
    // 3️⃣ Creazione grafico Chart.js
    // ===============================
    const canvas = document.getElementById('graficoTortaAttivitaGruppi');

    if (!canvas) {
        console.error("Canvas graficoTortaAttivitaGruppi non trovato");
        return;
    }

    const ctx = canvas.getContext('2d');

    chartTortaAttivitaGruppi = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: generaColori(labels.length),
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,

            // 🔹 MANINA SU SPICCHIO
            onHover: (event, elements, chart) => {
                chart.canvas.style.cursor = elements.length ? 'pointer' : 'default';
            },

            // 🔹 CLICK SULLO SPICCHIO → MODALE
            onClick: (event, elements, chart) => {
                if (!elements.length) return;

                const index = elements[0].index;
                const nomeGruppo = chart.data.labels[index];

                apriPopupAttivitaGruppo(nomeGruppo, attivitaSupervisorList);
            },

            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'rectRounded',
                        boxWidth: 12,
                        padding: 22,
                        font: {
                            size: 16,
                            weight: '500'
                        }
                    }
                },
                tooltip: {
                    bodyFont: { size: 20 },
                    titleFont: { size: 20 },
                    callbacks: {
                        label: function (context) {
                            return ' ' + context.parsed + ' attività gestite dal gruppo';
                        }
                    }
                }
            }
        }
    });
}


/* GENERO LA PALETTE DI COLORI CHE VERRANNO USATI NELLE FETTE DEL GRAFICO A TORTA (1 COLORE PER GRUPPO) */

function generaColori(numero) {
    const palette = [
        '#FFF3C4', // giallo chiaro
        '#DFF5E1', // verde chiaro
        '#FFD6E8', // rosa chiaro
        '#CFE9FF', // blu primario
        '#4FA3FF',
        '#7FB7FF',
        '#A5C8FF',
        '#E3EFFF'
    ];

    const colori = [];
    for (let i = 0; i < numero; i++) {
        colori.push(palette[i % palette.length]);
    }
    return colori;
}


/* ----------------------  APERTURA MODALE (AL CLICK SUL GRAFICO A TORTA) PER VEDERE LA LISTA DELLE ATTIVITA  ---------------------- */

function apriPopupAttivitaGruppo(nomeGruppo,attivitaSupervisorList) {

    const attivitaGruppo = attivitaSupervisorList.filter(att =>
        att.gruppoLavoro && att.gruppoLavoro.includes(nomeGruppo)
    );

    const modalBody = document.getElementById('modalBodyAttivita');
    const modalTitle = document.getElementById('modalTitoloGruppo');

    modalTitle.textContent = 'ATTIVITÀ DEL GRUPPO: ' + nomeGruppo;
    modalBody.innerHTML = '';

    if (attivitaGruppo.length === 0) {
        modalBody.innerHTML = '<p class="text-muted">Nessuna attività trovata.</p>';
        $('#modalAttivitaGruppo').modal('show');
        return;
    }

    attivitaGruppo.forEach(att => {

        const titolo = att.titolo || '—';
        const descrizione = att.descrizione || '—';
        const creatoDa = att.autore || att.creatoDa || '—';
        const dataInizio = att.dataInizio
            ? new Date(att.dataInizio).toLocaleDateString('it-IT')
            : '—';
        const dataFine = att.dataFine
            ? new Date(att.dataFine).toLocaleDateString('it-IT')
            : '—';

        const cardHtml = `
            <div class="attivita-card">
                <div class="attivita-row">
                    <span class="attivita-label">Titolo:</span>
                    <span class="attivita-value">${titolo}</span>
                </div>

                <div class="attivita-row">
                    <span class="attivita-label">Descrizione:</span>
                    <span class="attivita-value">${descrizione}</span>
                </div>

                <div class="attivita-row">
                  <span class="attivita-label">Stato attività:</span>
                  <span class="attivita-value">
                    ${att.xtipoStatoAttivita?.descrizione ?? 'Non definito'}
                  </span>
                </div>

                <div class="attivita-meta">
                    <span><strong>Creato da:</strong> ${creatoDa}</span>
                    <span><strong>Data inizio:</strong> ${dataInizio}</span>
                    <span><strong>Data fine:</strong> ${dataFine}</span>
                </div>
            </div>
        `;

        modalBody.insertAdjacentHTML('beforeend', cardHtml);
    });

    $('#modalAttivitaGruppo').modal('show');
}



/* CREO LA LISTA DEGLI ID (UNIVOCI) DEI GANTT LEGATI ALLE ATTIVITA ESTRATTE */

function caricaGliIdGanttDaListaAttivitaSupervisor(attivitaSupervisorList) {

    if (!Array.isArray(attivitaSupervisorList)) {
        return [];
    }

    const setIdGantt = new Set();

    attivitaSupervisorList.forEach(attivita => {
        if (attivita.idGantt != null) {
            setIdGantt.add(attivita.idGantt);
        }
    });

    const listaIdGanttUnivoci = Array.from(setIdGantt);
    idGanttUnivociArray = listaIdGanttUnivoci;
    console.log("ID Gantt univoci estratti:", listaIdGanttUnivoci);

    cercaGanttPerTipoUtenteByIdGantt(listaIdGanttUnivoci);
}



/* ----------------------  ESTRAZIONE DEI GANTT [CON LA LISTA DEGLI ID] GESTITI DAL SUPERVISOR ---------------------- */

function cercaGanttPerTipoUtenteByIdGantt(listaIdGanttUnivoci){
    spinnerShowOn();
    $.ajax({
          type: "POST",
          url: CONTEXT_PATH + "/dashboard/cercaGanttPerTipoUtenteByIdGantt",
          data: {
              "listaGanttId": JSON.stringify(listaIdGanttUnivoci)
          },
          success: function(response) {
                    spinnerShowOff();
                    gestisciCercaGanttPerTipoUtenteByIdGantt(response);
          },
          error: function(xhr, ajaxOptions, thrownError) {
            spinnerShowOff();
            $("#modalGenericSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
            $("#modalGenericSupervisor").modal();
          }
        });
}


function gestisciCercaGanttPerTipoUtenteByIdGantt(response){
    let option = "";
    if (response.result == true) {
      let ganttList = response.ganttConContenutoList;
      ganttSupervisorList = ganttList;
      /* Estratta la lista dei gantt (i loro nomi) servono per popolare la select del filtro di ricerca dei Gantt */
      popolaSelectNomeGanttSupervisor();
      /*Ottenuti i Gantt legati al Referente Supervisor, posso creare il grafico Istogramma delle attivita legate ai Gantt */
      creaGraficoIstogrammaPerAttivitaLegateAiGantt();
    } else {
      $("#modalGenericSupervisor #messaggio").text(response.descrizioneErrore);
      $("#modalGenericSupervisor").modal();
    }
}



/* ----------------------  SI SETTANO LE OPTION DELLA SELECT PER IL FILTRO DI RICERCA DEI GANTT ---------------------- */

function popolaSelectNomeGanttSupervisor() {

    const select = document.getElementById('selectNomeGanttAttivitaSupervisor');
    if (!select || !Array.isArray(ganttSupervisorList)) return;

    // reset
    select.innerHTML = '';

    // option di default
    select.appendChild(new Option('TUTTI I GANTT', ''));

    ganttSupervisorList.forEach(gantt => {
        const nomeGantt = gantt.ganttDTO?.nome;
        if (nomeGantt) {
            select.appendChild(new Option(nomeGantt, nomeGantt));
        }
    });
}



/* ----------------------  SI CREA IL GRAFICO ISTOGRAMMA DELLE ATTIVITA DEI GANTT  ---------------------- */

function creaGraficoIstogrammaPerAttivitaLegateAiGantt() {

    if (!Array.isArray(ganttSupervisorList) || ganttSupervisorList.length === 0) {
        console.warn("Nessun Gantt disponibile per il grafico istogramma");
        return;
    }

    const labels = [];
    const attivitaDaFare = [];
    const attivitaIniziate = [];
    const attivitaCompletate = [];

    ganttSupervisorList.forEach(gantt => {

        const nomeGantt = gantt.ganttDTO?.nome ?? 'Gantt';
        labels.push(wrapLabel(nomeGantt, 25));

        let daFare = 0;
        let iniziate = 0;
        let completate = 0;

        if (Array.isArray(gantt.attivitaDTOList)) {
            gantt.attivitaDTOList.forEach(att => {
                const stato = att.xtipoStatoAttivita?.descrizione;

                if (stato === 'DA FARE') daFare++;
                else if (stato === 'INIZIATA') iniziate++;
                else if (stato === 'COMPLETATA') completate++;
            });
        }

        attivitaDaFare.push(daFare);
        attivitaIniziate.push(iniziate);
        attivitaCompletate.push(completate);
    });

    const canvas = document.getElementById('graficoIstogrammaAttivitaGantt');

    if (!canvas) {
        console.error("Canvas graficoIstogrammaAttivitaGantt non trovato");
        return;
    }

    const ctx = canvas.getContext('2d');

    // distrugge eventuale grafico precedente
    if (window.chartIstogrammaGantt) {
        window.chartIstogrammaGantt.destroy();
    }

    // 🔹 calcolo valore massimo per scalare bene l’asse Y
    const maxValore = Math.max(
        ...attivitaDaFare,
        ...attivitaIniziate,
        ...attivitaCompletate
    );

    window.chartIstogrammaGantt = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Attività completate',
                    data: attivitaCompletate,
                    backgroundColor: '#2ecc71'
                },
                {
                    label: 'Attività da fare',
                    data: attivitaDaFare,
                    backgroundColor: '#4FA3FF'
                },
                {
                    label: 'Attività iniziate',
                    data: attivitaIniziate,
                    backgroundColor: '#FFD166'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,

            // 🔹 CURSORE A MANINA SU HOVER
            onHover: (event, elements, chart) => {
                const canvas = chart.canvas;
                canvas.style.cursor = elements.length ? 'pointer' : 'default';
            },

            // 🔹 CLICK SU GANTT → MODALE
            onClick: (event, elements, chart) => {
                if (!elements.length) return;

                const index = elements[0].index;
                const ganttSelezionato = ganttSupervisorList[index];

                apriPopupDettaglioGanttConAttivita(ganttSelezionato);
            },

            scales: {
                x: {
                    ticks: {
                        maxRotation: 20,
                        minRotation: 0,
                        autoSkip: false, // mostra tutti i label
                        font: {
                            size: 14,      // 🔹 più grande
                            weight: 'bold' // 🔹 grassetto
                        },
                        color: '#003a8f'   // 🔹 blu istituzionale INPS
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 5,
                        precision: 0,
                        font: {
                            size: 13
                        }
                    },
                    suggestedMax: maxValore + 5
                }
            },

            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    titleFont: {
                        size: 16,          // 🔹 titolo più grande
                        weight: 'bold'     // 🔹 grassetto
                    },
                    bodyFont: {
                        size: 14           // testo sotto (Attività da fare: 12)
                    },
                    padding: 12,           // più spazio interno
                    titleMarginBottom: 8,  // spazio tra titolo e corpo
                    callbacks: {
                        label: function (context) {
                            return `${context.dataset.label}: ${context.parsed.y}`;
                        }
                    }
                }
            }

        }

    });
}


function wrapLabel(text, maxCharsPerLine) {
    if (!text) return [''];

    const words = text.split(' ');
    const lines = [];
    let currentLine = '';

    words.forEach(word => {
        if ((currentLine + ' ' + word).length <= maxCharsPerLine) {
            currentLine += (currentLine ? ' ' : '') + word;
        } else {
            lines.push(currentLine);
            currentLine = word;
        }
    });

    if (currentLine) {
        lines.push(currentLine);
    }

    return lines; // ⬅ array = multiline label
}



/* APRO LA MODALE CHE ELENCA TUTTE LE ATTIVITA LEGATE AL GANTT CLICCATO SULL ISTOGRAMMA */

function apriPopupDettaglioGanttConAttivita(gantt) {

    if (!gantt || !gantt.ganttDTO) return;

    const ganttDTO = gantt.ganttDTO;
    const attivitaList = gantt.attivitaDTOList || [];

    /* =========================
       TITOLO MODALE
    ========================= */
    $('#titoloPopupDettaglioGanttConAttivita').text(
        'ATTIVITÀ DEL GANTT: ' + ganttDTO.nome
    );

    let html = '';

    /* =========================
       INFO GANTT
    ========================= */
    html += `
        <div class="mb-4">
            <h5 class="mb-2">${ganttDTO.nome}</h5>

            <div class="attivita-row">
                <span class="attivita-label">Direzione:</span>
                <span class="attivita-value">${ganttDTO.direzione?.descrizione ?? '-'}</span>
            </div>

            <div class="attivita-row">
                <span class="attivita-label">Data inizio:</span>
                <span class="attivita-value">${formattaData(ganttDTO.dataInizio)}</span>
            </div>

            <div class="attivita-row">
                <span class="attivita-label">Data fine:</span>
                <span class="attivita-value">${formattaData(ganttDTO.dataFine)}</span>
            </div>
        </div>
    `;

    /* =========================
       LISTA ATTIVITÀ
    ========================= */
    if (attivitaList.length === 0) {

        html += `
            <div class="alert alert-warning text-center">
                Nessuna attività associata a questo Gantt
            </div>
        `;

    } else {

        attivitaList.forEach(att => {

            const stato = att.xtipoStatoAttivita?.descrizione ?? 'NON DEFINITO';

            const badgeClass =
                stato === 'COMPLETATA' ? 'success' :
                stato === 'INIZIATA'   ? 'warning' :
                'secondary';

            html += `
                <div class="attivita-card">

                    <div class="attivita-row">
                        <span class="attivita-label">Titolo:</span>
                        <span class="attivita-value">${att.titolo}</span>
                    </div>

                    <div class="attivita-row">
                        <span class="attivita-label">Descrizione:</span>
                        <span class="attivita-value">${att.descrizione ?? '-'}</span>
                    </div>

                    <div class="attivita-row">
                        <span class="attivita-label">Stato attività:</span>
                        <span class="attivita-value">
                            <span class="badge badge-${badgeClass} badge-stato">
                                ${stato}
                            </span>
                        </span>
                    </div>

                    <div class="attivita-meta">
                        <span><strong>Creato da:</strong> ${att.autore ?? '-'}</span>
                        <span><strong>Data inizio:</strong> ${formattaData(att.dataInizio)}</span>
                        <span><strong>Data fine:</strong> ${formattaData(att.dataFine)}</span>
                    </div>

                </div>
            `;
        });
    }

    /* =========================
       INIETTO HTML E APRO MODALE
    ========================= */
    $('#bodyPopupDettaglioGanttConAttivita').html(html);
    $('#popupDettaglioGanttConAttivita').modal('show');
}






// Utilità per formattare le date in formato italiano
function formattaData(dataIso) {
      if (!dataIso) return '-';
      const data = new Date(dataIso);
      return data.toLocaleDateString('it-IT', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
  }


/* ----------------------  ESTRAZIONE DEI GRUPPI IN CUI IL SUPERVISOR E' IL REFERENTE ---------------------- */

function cercaTuttiGruppiLegatiAlTipoUtente(){
    spinnerShowOn();
    $.ajax({
          type: "POST",
          url: CONTEXT_PATH + "/dashboard/cercaTuttiGruppiLegatiAlTipoUtente",
          success: function(response) {
                    spinnerShowOff();
                    gestisciCercaTuttiGruppiLegatiAlTipoUtente(response);
          },
          error: function(xhr, ajaxOptions, thrownError) {
            spinnerShowOff();
            $("#modalGenericSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
            $("#modalGenericSupervisor").modal();
          }
        });
}


function gestisciCercaTuttiGruppiLegatiAlTipoUtente(response){
    let option = "";
    if (response.result == true) {
      let gruppiList = response.gruppiDiLavoroConContenutoList;
      gruppiSupervisorList = gruppiList;
      /* viene popolata la select dei gruppi che serve per il filtro di ricerca nella pagina apposita */
      popolaSelectNomeGruppoSupervisor();

      /* creazione del grafico a linee che mostra l andamento di lavoro dei gruppi nel tempo (nei mesi dell anno corrente) */
      creaGraficoLineeAttivitaGruppiNeiMesi(gruppiSupervisorList);
    } else {
      $("#modalGenericSupervisor #messaggio").text(response.descrizioneErrore);
      $("#modalGenericSupervisor").modal();
    }
}



/* ----------------------  POPOLO LA SELECT PER IL FILTRO DI RICERCA DEI GRUPPI  ---------------------- */

function popolaSelectNomeGruppoSupervisor() {

    const select = document.getElementById('selectNomeGruppoAttivitaSupervisor');
    if (!select || !Array.isArray(gruppiSupervisorList)) return;

    // reset
    select.innerHTML = '';

    // option di default
    select.appendChild(new Option('TUTTI I GRUPPI', ''));

    gruppiSupervisorList.forEach(gruppo => {
        const nomeGruppo = gruppo.gruppoDTO.nome ?? '';
        if (nomeGruppo) {
            select.appendChild(new Option(nomeGruppo, nomeGruppo));
        }
    });
}



/* ----------------------  CREO IL GRAFICO A LINEE CHE MOSTRA L ANDAMENTO DI LAVORO DEI GRUPPI [SULLE ATTIVITA] NEI MESI DELL' ANNO  ---------------------- */

function creaGraficoLineeAttivitaGruppiNeiMesi(gruppiSupervisorList) {

    if (!Array.isArray(gruppiSupervisorList) || gruppiSupervisorList.length === 0) {
        console.warn("Nessun gruppo disponibile per il grafico a linee");
        return;
    }

    const annoCorrente = 2026; // 🔒 vincolo richiesto
    const mesi = [
        "Gennaio", "Febbraio", "Marzo", "Aprile",
        "Maggio", "Giugno", "Luglio", "Agosto",
        "Settembre", "Ottobre", "Novembre", "Dicembre"
    ];

    const datasets = [];

    gruppiSupervisorList.forEach((gruppo, index) => {

        const nomeGruppo = gruppo.gruppoDTO?.nome ?? `Gruppo ${index + 1}`;
        const attivitaList = gruppo.attivitaDTOList ?? [];

        // inizializzo contatore mensile
        const conteggioMensile = Array(12).fill(0);

        attivitaList.forEach(att => {
            if (!att.dataInizio) return;

            const data = new Date(att.dataInizio);
            const anno = data.getFullYear();

            if (anno !== annoCorrente) return;

            const meseIndex = data.getMonth(); // 0–11
            conteggioMensile[meseIndex]++;
        });

        datasets.push({
            label: nomeGruppo,
            data: conteggioMensile,
            tension: 0.3,
            fill: false,
            borderWidth: 3,
            pointRadius: 4,
            pointHoverRadius: 6
        });
    });

    const canvas = document.getElementById("graficoLineeAttivitaGruppiNeiMesi");
    if (!canvas) {
        console.error("Canvas graficoLineeAttivitaGruppiNeiMesi non trovato");
        return;
    }

    const ctx = canvas.getContext("2d");

    // distrugge grafico precedente
    if (chartLineeGruppi) {
        chartLineeGruppi.destroy();
    }

    chartLineeGruppi = new Chart(ctx, {
        type: "line",
        data: {
            labels: mesi,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                mode: 'nearest',
                intersect: true
            },

            onClick: function (event, elements) {

                if (!elements || elements.length === 0) {
                    return;
                }

                const element = elements[0];

                const datasetIndex = element.datasetIndex; // gruppo
                const index = element.index;               // mese

                const gruppoSelezionato = this.data.datasets[datasetIndex];
                const meseSelezionato = this.data.labels[index];
                const annoCorrente = new Date().getFullYear();

                apriPopupAttivitaGruppoDaGraficoLinee(
                    gruppoSelezionato,
                    meseSelezionato,
                    annoCorrente
                );
            },

            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 5,
                        precision: 0
                    },
                    title: {
                        display: true,
                        text: "Numero attività"
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: "Mesi"
                    }
                }
            },

            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        boxWidth: 10,
                        padding: 20
                    }
                },

                tooltip: {
                    mode: 'nearest',
                    intersect: true,
                    callbacks: {
                        title: function (tooltipItems) {
                            return `Mese: ${tooltipItems[0].label}`;
                        },
                        label: function (context) {
                            return `${context.dataset.label}: ${context.parsed.y} attività`;
                        },
                        afterLabel: function () {
                            return "Clicca per vedere il dettaglio";
                        }
                    }
                }
            }
        }

    });
}


function apriPopupAttivitaGruppoDaGraficoLinee(gruppoDataset, meseIndex, anno) {

    const nomeGruppo = gruppoDataset.label;

    // 1️⃣ Recupero il gruppo REALE dai dati di dominio
    const gruppo = gruppiSupervisorList.find(g =>
        g.gruppoDTO?.nome === nomeGruppo
    );

    if (!gruppo) {
        console.warn("Gruppo non trovato:", nomeGruppo);
        return;
    }

     // DA RIFARE BENE IL FILTRO PERCHE' PER ORA E' SOLO IMPOSTATO (MA NON FUNZIONA)
    // 2️⃣ Filtro attività per mese/anno
    const attivitaFiltrate = gruppo.attivitaDTOList.filter(att => {
        if (!att.dataFine) return false;

        const data = new Date(att.dataFine);
        return (
            data.getMonth() === meseIndex &&
            data.getFullYear() === anno
        );
    });

    // NOTA: PER ORA METTO QUESTO PER FARE APRIRE E VALORIZZARE TEMPORANEAMENTE LA SCHEDA DELLE ATTIVITA
    // POI RICHIAMERO' CORRETTAMENTE LA FUNZIONE apriPopupAttivitaGruppo DOPO IL FILTRAGGIO PER MESE E ANNO CORRETTI
    const attivitaGruppo = gruppo.attivitaDTOList;
    /*= attivitaSupervisorList.filter(att =>
        att.gruppoLavoro && att.gruppoLavoro.includes(nomeGruppo)
    ); */

    const modalBody = document.getElementById('modalBodyAttivita');
    const modalTitle = document.getElementById('modalTitoloGruppo');

    modalTitle.textContent = 'ATTIVITÀ DEL GRUPPO: ' + nomeGruppo;
    modalBody.innerHTML = '';

    if (attivitaGruppo.length === 0) {
        modalBody.innerHTML = '<p class="text-muted">Nessuna attività trovata.</p>';
        $('#modalAttivitaGruppo').modal('show');
        return;
    }

    attivitaGruppo.forEach(att => {

        const titolo = att.titolo || '—';
        const descrizione = att.descrizione || '—';
        const creatoDa = att.autore || att.creatoDa || '—';
        const dataInizio = att.dataInizio
            ? new Date(att.dataInizio).toLocaleDateString('it-IT')
            : '—';
        const dataFine = att.dataFine
            ? new Date(att.dataFine).toLocaleDateString('it-IT')
            : '—';

        const cardHtml = `
            <div class="attivita-card">
                <div class="attivita-row">
                    <span class="attivita-label">Titolo:</span>
                    <span class="attivita-value">${titolo}</span>
                </div>

                <div class="attivita-row">
                    <span class="attivita-label">Descrizione:</span>
                    <span class="attivita-value">${descrizione}</span>
                </div>

                <div class="attivita-row">
                  <span class="attivita-label">Stato attività:</span>
                  <span class="attivita-value">
                    ${att.xtipoStatoAttivita?.descrizione ?? 'Non definito'}
                  </span>
                </div>

                <div class="attivita-meta">
                    <span><strong>Creato da:</strong> ${creatoDa}</span>
                    <span><strong>Data inizio:</strong> ${dataInizio}</span>
                    <span><strong>Data fine:</strong> ${dataFine}</span>
                </div>
            </div>
        `;

        modalBody.insertAdjacentHTML('beforeend', cardHtml);
    });

    $('#modalAttivitaGruppo').modal('show');

    // 3️⃣ Riutilizzo ESATTO della modale esistente (DECOMMENTARE DOPO)
   // apriPopupAttivitaGruppo(nomeGruppo, gruppo.attivitaDTOList);
}




/* GESTIONE DEGLI EVENTI CLICK SUI PULSANTI DELLA DESHBOARD DELL UTENTE SUPERVISOR */
function gestisciEventiClick(){

/* ------- Eventi click sui pulsanti che effettuano le operazioni sulle attività gestite dal Supervisor -------  */

    /* click sul pulsante che mostra la sezione (pagina dinamica di ricerca delle attività) */
    $(document).on('click', '#btnCercaAttivitaSupervisor', function () {
        inizializzaMappaGantt();
        inizializzaMappaGruppi();
        resetPaginazioniSupervisor();
        mostraSezioneCercaAttivitaSupervisor();
    });

   /* click sul pulsante [Cerca] del filtro di ricerca attività (esposte su tabella con paginazione) */
    $("#btnCercaAttivitaPerUtenteSupervisor").click(function() {
      /* Pre caricamento pagina iniziale del pulsante [Cerca Attivita' dei tuoi gruppi] */
      paginaCorrente = 1; // reset pagina iniziale
      caricaAttivitaSupervisor(attivitaSupervisorList);
    });


    /* click sul pulsante [lente di ingrandimento di azioni] per aprire la modale di dettaglio attivita */
      $(document).on('click', '.btnDettaglioAttivitaSupervisor', function() {
        spinnerShowOn();
        let attivita = trovaSpecificaAttivita(this.getAttribute('data-id'));
        apriModaleDettaglioAttivita(attivita);
      });

      /* click sul pulsante [lente di ingrandimento di azioni] per aprire la modale di dettaglio attivita */
      $(document).on('click', '.btnEliminaAttivitaSupervisor', function() {
          spinnerShowOn();
          let attivita = trovaSpecificaAttivita(this.getAttribute('data-id'));
          idAttivitaDaEliminare  = attivita.id;
          apriModaleEliminaAttivita(attivita);
      });

       /* Evento click quando confermo di voler eliminare l'attività */
      $("#modalConfirmEliminaAttivitaSupervisor #btnConferma").click(function() {
         eliminaAttivita();
      });

        // Quando clicco sul tasto [Chiudi] della modale questa si chiude
      $("#modalConfirmEliminaAttivitaSupervisor #btnClose").click(function() {
            idAttivitaDaEliminare = null;
            $("#modalConfirmEliminaAttivitaSupervisor").modal("hide");
      });

      $("#modalGenericEliminaAttivitaSupervisor #btnClose").click(function() {
            chiudiModalGenericEliminaAttivitaConRicaricaRicerca();
      });


    $(document).on('click', '.btnModificaAttivitaSupervisor', function() {
         idAttivitaCorrenteDaModificare = this.getAttribute('data-id');
         modificaSpecificaAttivita(idAttivitaCorrenteDaModificare);
    });

    $("#modificaAttivitaModal #btnReset").click(function() {
      resetModificaAttivitaModal();
    });


    // Tasto Salva all'interno della modale per la modifica dell'Attività  // DA COMPLETARE
    $("#modificaAttivitaModal #btnSalva").click(function() {
            verificaValoreCampoProgressivo();

           let flagCampiValorizzati = verificaValorizzazioneCampiObbligatori();

           let flagDateCorrette = controlloDataInizioRispettoDataFine();

           if(flagCampiValorizzati == true && flagDateCorrette == true){
             settaMessaggioApriModaleSalvataggio();
           }
    });


    /* Quando confermo di voler salvare l'Attività */
    $("#modalConfirmSalvaAttivitaSupervisor #btnConferma").click(function() {
          // 🔎 Controllo bloccante (per il salva attività) se esistono predecessori non completati
          if (verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray, statoAttivitaCorrente)) {
                mostraPopupPredecessoriNonCompletati();
                return;
          }
             salvaFlag = true;
             salvaAttivita(attivitaSelezionata);
    });


   //button generic modal
   $("#modalConfirmSalvaAttivitaSupervisor #btnClose").click(function() {
       chiudiModaleConfermaSalvaAttivita();
   });

      //button generic modal
   $("#modalGenericSalvaAttivitaSupervisor #btnClose").click(function() {
          chiudiModaleGenericSalvaAttivita();
   });


    $("#btnCaricaAttivitaSelezionate").click(function () {
          aggiungiAttivitaCollegateSuModificaAttivitaModal(attivitaDaCollegareArray,attivitaCollegateArray);
          popolaSezioneAttivitaCollegate(attivitaCollegateArray);
          $("#idRicercaAttivitaCollegateModal").modal('hide');
          $("#modificaAttivitaModal").modal('show');
    });


    $(document).on("click", "#btnResetAttivitaPerUtenteSupervisor", function () {
        resetFiltriAttivitaSupervisor();
    });


     // Cerca e Aggiungi i Gantt per condividere una attività
    $("#modificaAttivitaModal #btnRicercaGanttCondivisi").click(function () {
       apriRicercaGanttCondivisiModal();
    });


     $("#idRicercaGanttModal #btnCercaGanttPerCondivisione").click(function () {
        cercaGanttCondivisiByNomeDaAssociareAdAttivita();
     });

     $(document).on('click', '#idRicercaGanttModal #btnAggiungiGanttSelezionati', function() {
          aggiungiGanttCondivisiSuModificaGanttModal(ganttArrayCondivisi,ganttArrayCondivisiSelezionati);
     });

      /* Rimozione della singola applicazione aggiunta al Gantt */
     $(document).on("click", ".btnEliminaGanttCondiviso", function () {
         rimuoviGanttCondivisoDaQuelloSelezionati(ganttArrayCondivisiSelezionati, $(this));
     });

     // Apertura della modale per la ricerca delle Attività Predecessore e Successore
     $("#modificaAttivitaModal #btnCollegaAttivita").click(function () {
        apriRicercaAttivitaCollegateModal();
     });

     // Chiusura della stessa modale per la ricerca delle Attività Predecessore e Successore
     $("#idRicercaAttivitaCollegateModal #btnCloseRicercaAttivitaCollegate").click(function () {
        chiudiRicercaAttivitaCollegateModal();
     });

    $("#idRicercaAttivitaCollegateModal #btnCercaAttivitaCollegatePrecSucc").click(function () {
       cercaAttivitaCollegatePrecSuccByNomeAttivita();
    });


      // Gestore di eventi per l'icona di modifica
     $(document).on('click', '.btnMostraModificheAttivitaSupervisor', function() {
       let idAttivita = $(this).data('id');
       mostraModificheAttivita(idAttivita); // Questa funzione effettuerà la chiamata AJAX
     });


/* ------- Eventi click sui pulsanti che effettuano le operazioni sui Gantt gestiti dal Supervisor -------  */

    $(document).on('click', '#btnCercaGanttSupervisor', function () {
        resetPaginazioniSupervisor();
        paginaGanttCorrente = 1;
        mostraSezioneCercaGanttMultipliSupervisor();
    });

    $(document).on('click', '#btnCercaGanttPerUtenteSupervisor', function () {
        /* Pre caricamento pagina iniziale del pulsante [Cerca Attivita' dei tuoi gruppi] */
        paginaGanttCorrente = 1; // reset pagina iniziale
        caricaGanttSupervisor(ganttSupervisorList);
    });


    $(document).on("click", "#btnResetGanttPerUtenteSupervisor", function () {
        resetFiltriGanttSupervisor();
    });


  // Quando si clicca sull'icona "lente di ingrandimento" su un gantt dell'elenco, si apre la sua scheda di dettaglio
  $(document).on('click', '.btnDettaglioGanttSupervisor', function() {
      let idGanttCorrente = this.getAttribute('data-id');
      let ganttCorrente = trovaSpecificoGantt(idGanttCorrente,ganttSupervisorList);
      cercaGruppiAssociatiAlGantt(ganttCorrente);
  });


   $(document).on('click', '.btnVaiAlGraficoGanttSupervisor', function() {
        let idGanttCorrente = this.getAttribute('data-id');
        let ganttSelezionato = trovaSpecificoGantt(idGanttCorrente,ganttSupervisorList);
        vaiAlGraficoGanttSpecifico(ganttSelezionato);
   });


    $(document).on("click", ".btnModificaGanttSupervisor", function () {
        let idGanttCorrente = this.getAttribute('data-id');
        let ganttSelezionato = trovaSpecificoGantt(idGanttCorrente,ganttSupervisorList);
        resetModificaGanttModal();
        apriModaleModificaGantt(ganttSelezionato);
        // ANCORA DA INSERIRE
        popolaListaGruppiSelezionabili(gruppiSupervisorList,listaGruppiGanttDaSalvare); // Inserisco qui se voglio modificare direttamente un gruppo, senza cliccare sul tasto [Cerca i Gruppi]
    });


/* ------- Eventi click sui pulsanti che effettuano le operazioni sui Gruppi gestiti dal Supervisor -------  */


    $(document).on('click', '#btnCercaGruppiSupervisor', function () {
        resetPaginazioniSupervisor();
        paginaGruppiCorrente = 1;
        mostraSezioneCercaGruppiDiLavoroSupervisor();
    });

    $(document).on('click', '#btnCercaGruppiPerUtenteSupervisor', function () {
        paginaGruppiCorrente = 1;
        caricaTabellaGruppiSupervisor(gruppiSupervisorList);
    });

    $(document).on('click', '#btnCaricaCalendarSupervisor', function () {
        mostraSezioneCaricaCalendarioScadenzeSupervisor();
    });

    $(document).on("click", "#btnResetGruppiPerUtenteSupervisor", function () {
        resetFiltriGruppiSupervisor();
    });


    $(document).on('click', '#gruppiSupervisorPaginazione .selezionaPagina', function () {
        const nuovaPagina = Number($(this).data('label'));

        if (nuovaPagina === paginaGruppiCorrente) {
            return;
        }

        paginaGruppiCorrente = nuovaPagina;

        caricaTabellaGruppiSupervisor(gruppiSupervisorList);
    });



    /* Operazioni sul calendario delle scadenze */

      $(document).on('click', '#iconPrecedente', function() {
        vaiAlMesePrecedente();
      });

     $(document).on('click', '#iconSuccessivo', function() {
        vaiAlMeseSuccessivo();
      });

      //click sul giorno del calendario
      $(document).on('click', '.dayOfMonth', function() {
        $("#divDettaglioGiorno").html("");
        selezionaAttivitaDelGiornoDalCalendario(this.getAttribute('data-dataSelected').split("/"));
      });

      //metodi popover - INIZIO
      //serve per far scomparire il popover quando clicco nella pagina
      $('html').on('click', function(e) {
        nascondiPopover(e);
      });

      //click sul mese del popover<
      $(document).on('click', '.monthPopover', function() {
        let id = this.classList[this.classList.length - 1].split("idMesePopover");
        selezionaMeseDaPopover(id);
      });

      //click sull anno del popover
      $(document).on('click', '.yearPopover', function() {
        let id = this.classList[this.classList.length - 1].split("idAnnoPopover");
        selezionaAnnoDaPopover(id);
      });

      //quando clicco sul pulsante dell anno, lo scroll si deve aprire nell anno corrente
      $(document).on('click', '#current-date-year', function() {
        apriPopoverSuAnnoCorrente();
      });

      //quando clicco sul pulsante del mese, lo scroll si deve aprire nel mese corrente
      $(document).on('click', '#current-date-month', function() {
        apriPopoverSuMeseCorrente();
      });

      //metodi popover - FINE

       $("#btnEstraiAttivitaInScadenza").click(function() {
          apriModaleEstraiAttivita();
       });

       $("#modalEstraiAttivita #btnReset").click(function() {
          resettaCampiModaleEstrazioneAttivita();
        });

        $("#modalEstraiAttivita #btnClose").click(function() {
          document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
        });

        $("#modalGenericEstraiAttivita #btnClose").click(function() {
           document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
        });

        $("#modalConfirmEstraiAttivitaInScadenza #btnClose").click(function() {
          document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
        });

        $("#modalEstraiAttivita #btnEstrai").click(function() {
            cliccaTastoEstraiDaModale();
        });


        $("#modalConfirmEstraiAttivitaInScadenza #btnConferma").click(function() {
            confermaEstrazioneAttivita();
        });

      //MODAL ATTIVITA INIZIO
      $(document).on('click', '.btnLeggiAttivita', function() {
        setModalDettaglioAttivita(
            this.getAttribute('data-statoAttivita'),
            this.getAttribute('data-categoria'),
            this.getAttribute('data-titolo'),
            this.getAttribute('data-descrizione'),
            this.getAttribute('data-datainizio'),
            this.getAttribute('data-datafine'),
            this.getAttribute('data-autore'),
            this.getAttribute('data-gruppolavoro') === 'null' ? '' : this.getAttribute('data-gruppolavoro'),
            this.getAttribute('data-jobcollegati') === 'null' ? '' : this.getAttribute('data-jobcollegati'),
            this.getAttribute('data-estemporanea') === 'null' ? '' : this.getAttribute('data-estemporanea'),
            this.getAttribute('data-datamodificastato') === 'null' ? '' : this.getAttribute('data-datamodificastato'));
      });
      //MODAL ATTIVITA FINE

      // cambio Gantt → ricarico calendario
      $(document).on('change', '#idSelectGanttPerScadenze', function () {
          // resetto eventuale dettaglio giorno
          $("#divDettaglioGiorno").html("");

          // recupero id gantt selezionato
          idGanttSelezionato = $(this).val();

          // ricarico il calendario
          renderCalendar();
          numeroAttivitaPerGiorno(idGanttSelezionato);
      });


      // cambio Gantt → ricarico calendario
      $(document).on('change', '#idSelectGanttPerScadenzeModal', function () {
          // recupero id gantt selezionato
          idGanttPerFileScadenze = $(this).val();
          nomeGanttPerFileScadenze = trovaNomeGanttPerFileScadenze(idGanttPerFileScadenze,ganttArrayPerSelezioneScadenze);
      });

}


/* APRO LA SEZIONE DINAMICA OVVERO LA PAGINA CON IL FILTRO DI RICERCA DELLE ATTIVITA' PAGINATE  */

/* CREO UNA MAPPA CHE GENERA LE RELAZIONI {ID-NOME} DEI GANTT */
function inizializzaMappaGantt() {  // Gantt → id → nome
    mappaGanttById = {};
    if(ganttSupervisorList != null){
        ganttSupervisorList.forEach(g => {
            if (g.ganttDTO?.id) {
                mappaGanttById[g.ganttDTO.id] = g.ganttDTO.nome;
            }
        });
    }
}


/* CREO UNA MAPPA CHE GENERA LE RELAZIONI {NOME-NOME} DEI GRUPPI */
function inizializzaMappaGruppi() {  // Gruppi → nome → nome (serve per normalizzare)
    mappaGruppoByNome = {};
    if(gruppiSupervisorList != null){
        gruppiSupervisorList.forEach(g => {
            if (g.gruppoDTO?.nome) {
                mappaGruppoByNome[g.gruppoDTO.nome] = g.gruppoDTO.nome;
            }
        });
    }
}


/* MOSTRO L'INTERA PAGINA DI RICERCA DELLE ATTIVITA' [INIZIALMENTE TENUTA NASCOSTA] */
function mostraSezioneCercaAttivitaSupervisor() {

    // nascondo eventuali altre sezioni dashboard (se ne hai)
    $('#sezione-cerca-gantt-supervisor').addClass('d-none');
    $('#sezione-cerca-gruppi-supervisor').addClass('d-none');
    $('#sezione-controllo-scadenze-da-dashboard-supervisor').addClass('d-none');

    // mostro la sezione di ricerca attivita
    $('#sezione-cerca-attivita-supervisor').removeClass('d-none');

    // scroll automatico (opzionale ma consigliato)
    $('html, body').animate({
        scrollTop: $('#sezione-cerca-attivita-supervisor').offset().top
    }, 300);
}



/* CARICO LA PRIMA PAGINA DELLE ATTIVITA' [CERCATE E FILTRATE] NELLA TABELLA APPOSITA */
function caricaAttivitaSupervisor(listaCompleta) {
    spinnerShowOn();

    if (!Array.isArray(listaCompleta)) {
        console.warn("caricaAttivitaSupervisor: listaCompleta non valida");
        spinnerShowOff();
        return;
    }

    // ✅ le mappe devono essere pronte per calcolare nome gantt / gruppo
    // (se non lo sono, inizializzale qui)
    if (!mappaGanttById || Object.keys(mappaGanttById).length === 0) {
        inizializzaMappaGantt();
    }
    if (!mappaGruppoByNome || Object.keys(mappaGruppoByNome).length === 0) {
        inizializzaMappaGruppi();
    }

    // 1) leggo filtri da UI
    const filtri = leggiFiltriAttivitaSupervisor();

    // 2) filtro lista completa -> salvo globale
    attivitaSupervisorListFiltrata = filtraListaAttivitaSupervisor(listaCompleta, filtri);

    // 3) paginazione sulla FILTRATA
    const paginata = paginazioneClientSide(
        attivitaSupervisorListFiltrata,
        paginaCorrente,
        elementiPerPaginaSelezionati
    );

    // 4) render tabella + paginazione basata sulla FILTRATA
    changeTableAttivitaSupervisor(paginata, attivitaSupervisorListFiltrata.length);
    gestisciPaginazioneAttivitaSupervisor(attivitaSupervisorListFiltrata.length);

    spinnerShowOff();
}


/* LEGGO I VALORI INSERITI NEI CAMPI DEL SISTEMA DI FILTRAGGIO PER LA RICERCA DELLE ATTIVITA'  */
function leggiFiltriAttivitaSupervisor() {
    return {
        titolo: ($("#titoloAttivitaSupervisor").val() || "").trim().toLowerCase(),
        descrizione: ($("#descrizioneAttivitaSupervisor").val() || "").trim().toLowerCase(),
        dataInizio: $("#dataInizioSupervisor").val() || "",
        dataFine: $("#dataFineSupervisor").val() || "",
        statoId: $("#selectStatoAttivitaSupervisor").val() || "",           // ⚠️ qui è ID (value = id)
        nomeGantt: $("#selectNomeGanttAttivitaSupervisor").val() || "",     // value = nome (tu lo imposti così)
        nomeGruppo: $("#selectNomeGruppoAttivitaSupervisor").val() || ""    // value = nome (tu lo imposti così)
    };
}

/* APPLICO GLI EVENTUALI FILTRI PER LA RICERCA DELLE ATTIVITA' [IN BASE AI CAMPI VALORIZZATI] */
function filtraListaAttivitaSupervisor(listaCompleta, filtri) {
    return listaCompleta.filter(att => {

        // Titolo (contiene, anche per più parole)
        if (filtri.titolo && !matchContieneParole(att.titolo, filtri.titolo)) {
            return false;
        }

        // Descrizione (contiene, anche per più parole)
        if (filtri.descrizione && !matchContieneParole(att.descrizione, filtri.descrizione)) {
            return false;
        }

        // Stato (⚠️ select ha value = id, quindi confronto su id)
        if (filtri.statoId) {
            const statoAttId = att.xtipoStatoAttivita?.id != null ? String(att.xtipoStatoAttivita.id) : "";
            if (statoAttId !== String(filtri.statoId)) {
                return false;
            }
        }

        // Data inizio (ISO yyyy-mm-dd)
        if (filtri.dataInizio) {
            const di = att.dataInizio ? att.dataInizio.substring(0, 10) : "";
            if (!di || di < filtri.dataInizio) return false;
        }

        // Data fine (ISO yyyy-mm-dd)
        if (filtri.dataFine) {
            const df = att.dataFine ? att.dataFine.substring(0, 10) : "";
            if (!df || df > filtri.dataFine) return false;
        }

        // Nome Gantt (confronto col nome ricavato dalla mappa id->nome)
        if (filtri.nomeGantt) {
            const nomeGanttAtt = getNomeGanttFromAttivita(att);
            if (nomeGanttAtt !== filtri.nomeGantt) return false;
        }

        // Nome Gruppo (att.gruppoLavoro può avere più gruppi)
        if (filtri.nomeGruppo) {
            if (!att.gruppoLavoro) return false;

            const gruppi = att.gruppoLavoro
                .split(';')
                .map(g => g.trim())
                .filter(Boolean);

            if (!gruppi.includes(filtri.nomeGruppo)) return false;
        }

        return true;
    });
}


/**
 * Verifica se tutte le parole del filtro sono contenute nel testo
 * (case-insensitive, ordine non rilevante)
 *
 * @param {string} testo - testo sorgente (es. titolo o descrizione)
 * @param {string} filtro - stringa di ricerca (anche con più parole)
 * @returns {boolean}
 */
function matchContieneParole(testo, filtro) {

    if (!filtro) return true;           // nessun filtro → match valido
    if (!testo) return false;           // filtro c'è ma testo no

    const testoNorm = testo.toLowerCase();
    const paroleFiltro = filtro
        .toLowerCase()
        .split(/\s+/)                  // split per spazi multipli
        .filter(Boolean);              // rimuove stringhe vuote

    // tutte le parole devono essere presenti
    return paroleFiltro.every(parola =>
        testoNorm.includes(parola)
    );
}



/* IMPOSTO LE ATTIVITA' DA MOSTRARE NELLA PAGINA IN BASE ALLA PAGINA E AL NUMERO DI ELEMENTI */
function paginazioneClientSide(lista, pagina, elementiPerPagina) {
    const start = (pagina - 1) * elementiPerPagina;
    const end = start + elementiPerPagina;
    return lista.slice(start, end);
}



/* COSTRUISCO LA TABELLA DELLE ATTIVITA' MOSTRATE [HEADER + RIGHE CON I DATI] */
function changeTableAttivitaSupervisor(attivitaListArray, countTotali) {
    creaStrutturaTabellaAttivitaSupervisor();
    aggiungiAttivitaInTabellaSupervisor(attivitaListArray, countTotali);
}



/* GENERO LA SEZIONE [HEADER] DELLA TABELLA DELLE ATTIVITA' CON LE COLONNE/CAMPI DA MOSTRARE  */
function creaStrutturaTabellaAttivitaSupervisor() {
    $("#divTableAttivitaSupervisor").html("");

    const html = `
        <div class="col-md-12 mt-4">
            <table class="table table-borderless table-striped table-hover">
                <thead class="bg-primary text-white">
                  <tr>
                    <th style="width: 20%">Titolo</th>
                    <th style="width: 8%">Data Inizio</th>
                    <th style="width: 8%">Data Fine</th>
                    <th style="width: 10%">Autore</th>
                    <th style="width: 10%">Stato</th>
                    <th style="width: 15%">Nome Gantt</th>
                    <th style="width: 15%">Nome Gruppo</th>
                    <th style="width: 14%" class="text-center">Azioni</th>
                  </tr>
                </thead>
                <tbody id="tbodyAttivitaSupervisor"></tbody>
            </table>
        </div>
    `;

    $("#divTableAttivitaSupervisor").append(html);
}


/* AGGIUNGO NELLA TABELLA LE RIGHE CON I DATI E LE ICONE CON LE AZIONI DA EFFETTUARE SULLE ATTIVITA' */
function aggiungiAttivitaInTabellaSupervisor(lista, countTotali) {

    const tbody = $("#tbodyAttivitaSupervisor");
    tbody.empty();

    // ✅ CASO: NESSUNA ATTIVITÀ
    if (!Array.isArray(lista) || lista.length === 0) {

        const colspan = 8; // numero colonne della tabella

        const emptyRow = `
            <tr>
                <td colspan="${colspan}" class="text-center text-muted py-5">
                    <strong>Nessuna attività trovata</strong><br>
                    In base ai valori inseriti nel filtro di ricerca
                </td>
            </tr>
        `;

        tbody.append(emptyRow);

        // ⛔ niente paginazione
        $("#attivitaSupervisorPaginazione").empty();

        return;
    }

    lista.forEach(att => {

        const dataInizio = att.dataInizio ? att.dataInizio.substring(0, 10) : '-';
        const dataFine   = att.dataFine   ? att.dataFine.substring(0, 10)   : '-';
        const stato      = att.xtipoStatoAttivita?.descrizione ?? '-';

        const nomeGantt  = getNomeGanttFromAttivita(att);
        const nomeGruppo = getNomeGruppoFromAttivita(att);

        let azioniHtml = "";

        // 🔍 Dettaglio
        azioniHtml = `
          <div class="azioni-wrapper">

            <!-- 🔍 Dettaglio -->
            <span class="azione-slot">
              <i class="btnDettaglioAttivitaSupervisor cursorPointer"
                 data-id="${att.id}"
                 title="Dettaglio Attività">
                <svg class="icon icon-sm">
                  <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-search"></use>
                </svg>
              </i>
            </span>

            <!-- 📄 Storico -->
            <span class="azione-slot">
              <i class="btnMostraModificheAttivitaSupervisor cursorPointer"
                 data-id="${att.id}"
                 title="Storico modifiche">
                <svg class="icon icon-sm">
                  <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-inbox"></use>
                </svg>
              </i>
            </span>

            <!-- ✏️ Modifica -->
            <span class="azione-slot">
              ${
                (AMMINISTRATORE_FLAG && stato !== 'COMPLETATA' && stato !== 'ANNULLATA')
                  ? `
                    <i class="btnModificaAttivitaSupervisor cursorPointer"
                       data-id="${att.id}"
                       title="Modifica Attività">
                      <svg class="icon icon-sm">
                        <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-pencil"></use>
                      </svg>
                    </i>
                  `
                  : `<span class="placeholder-icon"></span>`
              }
            </span>

            <!-- 🗑 Elimina -->
            <span class="azione-slot">
              ${
                (AMMINISTRATORE_FLAG && stato === 'DA FARE')
                  ? `
                    <i class="btnEliminaAttivitaSupervisor cursorPointer"
                       data-id="${att.id}"
                       title="Elimina Attività">
                      <svg class="icon icon-sm">
                        <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-delete"></use>
                      </svg>
                    </i>
                  `
                  : `<span class="placeholder-icon"></span>`
              }
            </span>

          </div>
        `;


        const tr = `
            <tr>
                <td>${att.titolo || '-'}</td>
                <td>${dataInizio}</td>
                <td>${dataFine}</td>
                <td>${att.autore || '-'}</td>
                <td>${stato}</td>
                <td>${nomeGantt}</td>
                <td>${nomeGruppo}</td>
                <td class="text-center">${azioniHtml}</td>
            </tr>
        `;

        tbody.append(tr);
    });

    // 🔹Caricamento della paginazione sulla tabella delle attività
    gestisciPaginazioneAttivitaSupervisor(countTotali);
}



/* RECUPERO IL NOME DEL GANTT SULLA MAPPA GRAZIE AL CAMPO ID DELL'ATTIVITA' */
function getNomeGanttFromAttivita(att) {
    return mappaGanttById[att.idGantt] || '-';
}


/* RECUPERO IL NOME DEL GRUPPO SULLA MAPPA GRAZIE AL NOME DEL GRUPPO INSERITO NELL'ATTIVITA' */
function getNomeGruppoFromAttivita(att) {
    if (!att.gruppoLavoro) {
        return '-';
    }

    // prende il primo gruppo (o puoi mostrarli tutti)
    const gruppi = att.gruppoLavoro
        .split(';')
        .map(g => g.trim())
        .filter(g => g.length > 0);

    return gruppi.length > 0 ? gruppi.join(', ') : '-';
}



function gestisciPaginazioneAttivitaSupervisor(numeroTotaleElementi) {
   $("#attivitaSupervisorPaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione-attivita-supervisor.html", {
            listSize: numeroTotaleElementi,
            paginaCorrente: paginaCorrente,
            elementiPerPaginaSelezionati: elementiPerPaginaSelezionati,
            idDivPaginazione: 'attivitaSupervisorPaginazione'
        }
   ) ;
}


/* click sul numero della pagina */
$(document).on('click', '#attivitaSupervisorPaginazione .selezionaPagina', function () {
    const nuovaPagina = Number($(this).data('label'));

    if (nuovaPagina === paginaCorrente) {
        return;
    }

    paginaCorrente = nuovaPagina;

    caricaAttivitaSupervisor(attivitaSupervisorList);
});


/* click sulla pagina successiva */
$(document).on('click', '#attivitaSupervisorPaginazione .nextPage', function () {
  spinnerShowOn();
    const totalePagine = Math.ceil(
        attivitaSupervisorList.length / elementiPerPaginaSelezionati
    );

    if (paginaCorrente < totalePagine) {
        paginaCorrente++;
        caricaAttivitaSupervisor(attivitaSupervisorList);
    }
  spinnerShowOff();
});


/* click sulla pagina precedente */
$(document).on('click', '#attivitaSupervisorPaginazione .prevPage', function () {
  spinnerShowOn();
    if (paginaCorrente > 1) {
        paginaCorrente--;
        caricaAttivitaSupervisor(attivitaSupervisorList);
    }
  spinnerShowOff();
});

/* click sul cambio numero elementi da visualizzare nella pagina */
$(document).on('click', '#attivitaSupervisorPaginazione .elementForPage', function () {

    elementiPerPaginaSelezionati = Number($(this).data('label'));

    paginaCorrente = 1; // reset pagina

    caricaAttivitaSupervisor(attivitaSupervisorList);
});



$(document).on('click', '#attivitaSupervisorPaginazione .selezionaPaginaUno', function () {

    paginaCorrente = 1;

    caricaAttivitaSupervisor(attivitaSupervisorList);
});



$(document).on('click', '#attivitaSupervisorPaginazione .selezionaUltimaPagina', function () {

    const totalePagine = Math.max(
        1,
        Math.ceil(attivitaSupervisorList.length / elementiPerPaginaSelezionati)
    );

    paginaCorrente = totalePagine;

    caricaAttivitaSupervisor(attivitaSupervisorList);
});



$(document).on('keypress', '#attivitaSupervisorPaginazione #jumpToInput', function (e) {

    if (e.which !== 13) { // ENTER
        return;
    }

    e.preventDefault();

    const valoreInserito = Number($(this).val());

    if (isNaN(valoreInserito) || valoreInserito < 1) {
        return;
    }

    const totalePagine = Math.max(
        1,
        Math.ceil(attivitaSupervisorList.length / elementiPerPaginaSelezionati)
    );

    if (valoreInserito > totalePagine) {
        paginaCorrente = totalePagine;
    } else {
        paginaCorrente = valoreInserito;
    }

    caricaAttivitaSupervisor(attivitaSupervisorList);
});



/* RECUPERO L'ATTIVITA SPECIFICA GRAZIE AL SUO ID, LEGGENDOLA DALLA LISTA DELLE ATTIVITA DEL SUPERVISOR */
function trovaSpecificaAttivita(idAttivita){
    let attivitaTrovata;
    if (attivitaSupervisorList != null) {
      attivitaSupervisorList.forEach((item) => {
        if (item.id == idAttivita) {
          attivitaTrovata = item;
        }
      });
    }
    return attivitaTrovata;
}

/* APRO LA MODALE DI DETTAGLIO ATTIVITA (PER LEGGERE LE SUE INFORMAZIONI)  */
function apriModaleDettaglioAttivita(attivita){
    var dataInizio = attivita.dataInizio != null ? attivita.dataInizio.substring(8, 10) + "/" + attivita.dataInizio.substring(5, 7) + "/" + attivita.dataInizio.substring(0, 4) + " " + attivita.dataInizio.substring(11, 13) + ":" + attivita.dataInizio.substring(14, 16) : "";
    var dataFine = attivita.dataFine != null ? attivita.dataFine.substring(8, 10) + "/" + attivita.dataFine.substring(5, 7) + "/" + attivita.dataFine.substring(0, 4) + " " + attivita.dataFine.substring(11, 13) + ":" + attivita.dataFine.substring(14, 16) : "";
    var dataModificaStato = attivita.dataModificaStato != null ? attivita.dataModificaStato.substring(8, 10) + "/" + attivita.dataModificaStato.substring(5, 7) + "/" + attivita.dataModificaStato.substring(0, 4) + " " + attivita.dataModificaStato.substring(11, 13) + ":" + attivita.dataModificaStato.substring(14, 16) : "";

    /* check verifica date festive (per farle apparire in rosso nella modale di dettaglio attivita) */
    var flagDataInizioFestiva =  checkDataFestiva(dataInizio);
    var flagDataFineFestiva =  checkDataFestiva(dataFine);
    if(flagDataInizioFestiva)
       document.getElementById("spanDataInizio").style.color = "red";
     else
       document.getElementById("spanDataInizio").style.color = "black";

     if(flagDataFineFestiva)
       document.getElementById("spanDataFine").style.color = "red";
     else
       document.getElementById("spanDataFine").style.color = "black";

    spinnerShowOff();
    setModalDettaglioAttivita(attivita.xtipoStatoAttivita.descrizione, attivita.categoria, attivita.titolo, attivita.descrizione, dataInizio, dataFine, attivita.autore, attivita.gruppoLavoro, attivita.jobCollegati, attivita.estemporanea, dataModificaStato);
    document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
};


function apriModaleEliminaAttivita(){
    $("#modalConfirmEliminaAttivitaSupervisor #messaggio").html("Si desidera eliminare l'attività ?");
    $("#modalConfirmEliminaAttivitaSupervisor").modal();
    spinnerShowOff();
}


  function eliminaAttivita() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/eliminaAttivita",
      data: {
        "idAttivita": idAttivitaDaEliminare
      },
      success: function(response) {
        spinnerShowOff();
        gestisciEliminaAttivita(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalConfirmEliminaAttivitaSupervisor").modal('hide');
        $("#modalConfirmEliminaAttivitaSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalConfirmEliminaAttivitaSupervisor").modal();
      }
    });
  }


function gestisciEliminaAttivita(response){
   if (response.result == true) {
       $("#modalGenericEliminaAttivitaSupervisor #messaggio").text("Operazione eseguita con successo");
       $("#modalGenericEliminaAttivitaSupervisor").modal();
   } else {
       $("#modalGenericEliminaAttivitaSupervisor #messaggio").text(response.descrizioneErrore);
       $("#modalGenericEliminaAttivitaSupervisor").modal();
     }
   $("#modalConfirmEliminaAttivitaSupervisor").modal('hide');
}



function chiudiModalGenericEliminaAttivitaConRicaricaRicerca(){
      $("#modalGenericEliminaAttivitaSupervisor").modal("hide");
      paginaCorrente = 1; // reset pagina iniziale
      cercaTutteAttivitaLegateAlTipoUtente();
}


/* PULISCO TUTTI I CAMPI DEL FILTRO DI RICERCA ATTIVITA' E RICARICO LA RICERCA CON PAGINAZIONE SENZA FILTRI APPLICATI  */
function resetFiltriAttivitaSupervisor() {

    // 🔹 input testuali
    $("#titoloAttivitaSupervisor").val("");
    $("#descrizioneAttivitaSupervisor").val("");

    // 🔹 date
    $("#dataInizioSupervisor").val("");
    $("#dataFineSupervisor").val("");

    // 🔹 select → valore default (value = "")
    $("#selectStatoAttivitaSupervisor").val("");
    $("#selectNomeGanttAttivitaSupervisor").val("");
    $("#selectNomeGruppoAttivitaSupervisor").val("");

    // 🔹 reset paginazione
    paginaCorrente = 1;

    // 🔹 ricarica lista completa (NON filtrata)
    caricaAttivitaSupervisor(attivitaSupervisorList);
}


/* -------------------  SEZIONE RALTIVA ALLA GESTIONE DEI GANTT DEL SUPERVISOR ------------------- */

/* MOSTRO L'INTERA PAGINA DI RICERCA DEI GANTT [INIZIALMENTE TENUTA NASCOSTA] */
function mostraSezioneCercaGanttMultipliSupervisor() {

    // nascondo eventuali altre sezioni dashboard (se ne hai)

    $('#sezione-cerca-attivita-supervisor').addClass('d-none');
    $('#sezione-cerca-gruppi-supervisor').addClass('d-none');
    $('#sezione-controllo-scadenze-da-dashboard-supervisor').addClass('d-none');

    // mostro la sezione di ricerca gantt
    $('#sezione-cerca-gantt-supervisor').removeClass('d-none');

    // scroll automatico (opzionale ma consigliato)
    $('html, body').animate({
        scrollTop: $('#sezione-cerca-gantt-supervisor').offset().top
    }, 300);
}


/* CARICO LA PRIMA PAGINA DEI GANTT [CERCATI E FILTRATI] NELLA TABELLA APPOSITA */
function caricaGanttSupervisor(listaCompleta) {
    spinnerShowOn();

    if (!Array.isArray(listaCompleta)) {
        console.warn("caricaGanttSupervisor: listaCompleta non valida");
        spinnerShowOff();
        return;
    }


    /* 1️⃣ Leggo filtri Gantt */
    const filtri = leggiFiltriGanttSupervisor();

    /* 2️⃣ Filtro lista completa */
    ganttSupervisorListFiltrata = filtraListaGanttSupervisor(listaCompleta, filtri);

    /* 3️⃣ Paginazione sulla filtrata */
    const listaGanttPaginata = paginazioneClientSide(
        ganttSupervisorListFiltrata,
        paginaCorrente,
        elementiPerPaginaSelezionati
    );


    /* 4️⃣ Render tabella + paginazione */
    changeTableGanttSupervisor(listaGanttPaginata,ganttSupervisorListFiltrata.length);
    gestisciPaginazioneGanttSupervisor(ganttSupervisorListFiltrata.length);


    spinnerShowOff();
}


/* LEGGO I VALORI INSERITI NEI CAMPI DEL SISTEMA DI FILTRAGGIO PER LA RICERCA DEI GANTT  */
function leggiFiltriGanttSupervisor() {
    return {
        nome: ($("#nomeGanttSupervisor").val() || "").trim().toLowerCase(),
        statoId: $("#selectStatoGanttSupervisor").val() || "",
        dataInizio: $("#dataInizioGanttSupervisor").val() || "",
        dataFine: $("#dataFineGanttSupervisor").val() || ""
    };
}


/* APPLICO GLI EVENTUALI FILTRI PER LA RICERCA DEI GANTT [IN BASE AI CAMPI VALORIZZATI] */
function filtraListaGanttSupervisor(listaGanttCompleta, filtri) {

    if (!Array.isArray(listaGanttCompleta)) {
        return [];
    }

    return listaGanttCompleta.filter(wrapper => {

        const gantt = wrapper.ganttDTO;
        if (!gantt) {
            return false;
        }

        /* =========================
           NOME GANTT
           ========================= */
        if (filtri.nome && filtri.nome.trim() !== "") {
            const nomeGantt = normalizzaTesto(gantt.nome || "");
            const filtroNome = normalizzaTesto(filtri.nome);
            if (!nomeGantt.includes(filtroNome)) {
                return false;
            }
        }

        /* =========================
           STATO GANTT (value = ID)
           ========================= */
        if (filtri.statoId && filtri.statoId !== "") {
            const statoIdGantt = gantt.stato && gantt.stato.id != null
                ? String(gantt.stato.id)
                : "";
            if (statoIdGantt !== String(filtri.statoId)) {
                return false;
            }
        }

        /* =========================
           DATA INIZIO
           ========================= */
        if (filtri.dataInizio && filtri.dataInizio !== "") {
            const dataInizioGantt = gantt.dataInizio
                ? gantt.dataInizio.substring(0, 10)
                : null;

            if (!dataInizioGantt || dataInizioGantt < filtri.dataInizio) {
                return false;
            }
        }

        /* =========================
           DATA FINE
           ========================= */
        if (filtri.dataFine && filtri.dataFine !== "") {
            const dataFineGantt = gantt.dataFine
                ? gantt.dataFine.substring(0, 10)
                : null;

            if (!dataFineGantt || dataFineGantt > filtri.dataFine) {
                return false;
            }
        }

        return true;
    });
}

/* FUNZIONE PER CORREGGERE IL CAMPO NOME DEL FILTRO SUL GANTT */
function normalizzaTesto(s) {
    return (s || "")
        .toString()
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim();
}


/* COSTRUISCO LA TABELLA DEI GANTT MOSTRATI [HEADER + RIGHE CON I DATI] */
function changeTableGanttSupervisor(ganttListArray, countGanttTotali) {
    creaStrutturaTabellaGanttSupervisor();
    aggiungiGanttInTabellaSupervisor(ganttListArray, countGanttTotali);
}


/* GENERO LA SEZIONE [HEADER] DELLA TABELLA DEI GANTT CON LE COLONNE/CAMPI DA MOSTRARE  */
function creaStrutturaTabellaGanttSupervisor() {
    $("#divTableGanttSupervisor").html("");

    const html = `
      <table class="table table-borderless table-striped table-hover">
        <thead class="bg-primary text-white">
          <tr>
            <th style="width: 18%">NOME</th>
            <th style="width: 10%">DATA INIZIO</th>
            <th style="width: 10%">DATA FINE</th>
            <th style="width: 10%">STATO</th>
            <th style="width: 10%">GRUPPI</th>
            <th style="width: 12%">APPLICAZIONI</th>
            <th style="width: 15%">DIREZIONE</th>
            <th style="width: 15%" class="text-center">AZIONI</th>
          </tr>
        </thead>
        <tbody id="tbodyGanttSupervisor"></tbody>
      </table>
    `;

    $("#divTableGanttSupervisor").append(html);
}


/* AGGIUNGO NELLA TABELLA LE RIGHE CON I DATI E LE ICONE CON LE AZIONI DA EFFETTUARE SUI GANTT */
function aggiungiGanttInTabellaSupervisor(lista, countTotali) {
    const tbody = $("#tbodyGanttSupervisor");
    tbody.empty();

    /* ===============================
       CASO: NESSUN RISULTATO
       =============================== */
    if (!Array.isArray(lista) || lista.length === 0) {

        tbody.append(`
            <tr>
                <td colspan="8" class="text-center py-5 text-muted">
                    <strong>Nessun Gantt trovato</strong><br>
                    In base ai valori inseriti nel filtro di ricerca
                </td>
            </tr>
        `);

        // svuoto anche la paginazione
        $("#ganttSupervisorPaginazione").empty();
        return;
    }

    /* ===============================
       CICLO DEI GANTT
       =============================== */
    lista.forEach(function (wrapper, index) {

        const gantt = wrapper.ganttDTO;

        const nome = gantt.nome || "-";

        const dataInizio = gantt.dataInizio
            ? gantt.dataInizio.substring(0, 10).split("-").reverse().join("/")
            : "-";

        const dataFine = gantt.dataFine
            ? gantt.dataFine.substring(0, 10).split("-").reverse().join("/")
            : "-";

        const stato = gantt.stato?.descrizione || "";

        let badgeStato = `<span class="badge badge-secondary">${stato}</span>`;
        if (stato === "APPROVATO") {
            badgeStato = `<span class="badge badge-success">APPROVATO</span>`;
        }

        const gruppi = wrapper.gruppiDTOList && wrapper.gruppiDTOList.length > 0
            ? wrapper.gruppiDTOList.map(g => g.nome).join(", ")
            : "-";

        const applicazioni = wrapper.applicazioniDTOList && wrapper.applicazioniDTOList.length > 0
            ? wrapper.applicazioniDTOList.map(a => a.nomeApplicazione).join(", ")
            : "-";

        const direzione = gantt.direzione?.descrizione || "-";

        // RIUSO FUNZIONE ESISTENTE
        const azioni = aggiungiPulsantiPerAzioniSulGantt(gantt, index);

        tbody.append(`
            <tr>
                <td>${nome}</td>
                <td>${dataInizio}</td>
                <td>${dataFine}</td>
                <td>${badgeStato}</td>
                <td>${gruppi}</td>
                <td>${applicazioni}</td>
                <td>${direzione}</td>
                <td class="text-center" style="font-size: 4.5rem;">
                    ${azioni}
                </td>

            </tr>
        `);
    });

        // 🔹Caricamento della paginazione sulla tabella delle gantt
        gestisciPaginazioneGanttSupervisor(countTotali);
}


function aggiungiPulsantiPerAzioniSulGantt(gantt, index) {

    // 🔹 calcolo stile arrow PRIMA
    const isApprovato = gantt?.stato?.descrizione === "APPROVATO";

    const arrowClass = "icon cursorPointer";

    const arrowStyle = isApprovato
        ? "width:30px; height:30px; fill:#28a745;"
        : "width:30px; height:30px;";

    const currentPath =  window.CONTEXT_PATH;
    const contextPathArrow = isApprovato
          ? currentPath+"/svg/sprite.svg#it-arrow-right-circle"
          : currentPath+"/svg/sprite.svg#it-arrow-right";

    let azioniHtml = `
      <div class="azioni-wrapper">

        <!-- DETTAGLIO -->
        <span class="azione-slot">
          <a href="javascript:void(0)"
             class="btnDettaglioGanttSupervisor"
             data-id="${gantt.id}"
             title="Dettaglio Gantt">
            <svg style="font-size: 4.5rem;" class="icon icon-sm">
              <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-search"></use>
            </svg>
          </a>
        </span>

        <!-- MODIFICA -->
        <span class="azione-slot">
          <a href="javascript:void(0)"
             class="btnModificaGanttSupervisor"
             data-id="${gantt.id}"
             title="Modifica Gantt">
            <svg class="icon icon-sm">
              <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-pencil"></use>
            </svg>
          </a>
        </span>

        <!-- STORICO -->
        <span class="azione-slot">
          <a href="javascript:void(0)"
             class="btnStoricoGantt"
             data-id="${gantt.id}"
             title="Storico Gantt">
            <svg class="icon icon-sm">
              <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-clock"></use>
            </svg>
          </a>
        </span>

        <!-- VAI AL GANTT -->
        <span class="azione-slot">
          <a href="javascript:void(0)"
             class="btnVaiAlGraficoGanttSupervisor"
             data-id="${gantt.id}"
             title="Vai al Gantt">
            <svg class="${arrowClass}" style="${arrowStyle}">
              <use xlink:href="${contextPathArrow}"></use>
            </svg>
          </a>
        </span>

      </div>
    `;

    return azioniHtml;
}






function gestisciPaginazioneGanttSupervisor(numeroTotaleElementi) {
   $("#ganttSupervisorPaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione-attivita-supervisor.html", {
            listSize: numeroTotaleElementi,
            paginaCorrente: paginaCorrente,
            elementiPerPaginaSelezionati: elementiPerPaginaSelezionati,
            idDivPaginazione: 'ganttSupervisorPaginazione'
        }
   ) ;
}



/* click sul numero della pagina */
$(document).on('click', '#ganttSupervisorPaginazione .selezionaPagina', function () {
    const nuovaPagina = Number($(this).data('label'));

    if (nuovaPagina === paginaGanttCorrente) {
        return;
    }

    paginaGanttCorrente = nuovaPagina;

    caricaAttivitaSupervisor(attivitaSupervisorList);
});


/* click sulla pagina successiva */
$(document).on('click', '#ganttSupervisorPaginazione .nextPage', function () {
  spinnerShowOn();
    const totalePagine = Math.ceil(
        ganttSupervisorList.length / elementiGanttPerPaginaSelezionati
    );

    if (paginaGanttCorrente < totalePagine) {
        paginaGanttCorrente++;
        caricaGanttSupervisor(ganttSupervisorList);
    }
  spinnerShowOff();
});


/* click sulla pagina precedente */
$(document).on('click', '#ganttSupervisorPaginazione .prevPage', function () {
  spinnerShowOn();
    if (paginaGanttCorrente > 1) {
        paginaGanttCorrente--;
        caricaGanttSupervisor(ganttSupervisorList);
    }
  spinnerShowOff();
});

/* click sul cambio numero elementi da visualizzare nella pagina */
$(document).on('click', '#ganttSupervisorPaginazione .elementForPage', function () {

    elementiPerPaginaSelezionati = Number($(this).data('label'));

    paginaGanttCorrente = 1; // reset pagina

    caricaGanttSupervisor(ganttSupervisorList);
});



$(document).on('click', '#ganttSupervisorPaginazione .selezionaPaginaUno', function () {

    paginaGanttCorrente = 1;

    caricaGanttSupervisor(ganttSupervisorList);
});



$(document).on('click', '#ganttSupervisorPaginazione .selezionaUltimaPagina', function () {

    const totalePagine = Math.max(
        1,
        Math.ceil(ganttSupervisorList.length / elementiGanttPerPaginaSelezionati)
    );

    paginaGanttCorrente = totalePagine;

    caricaGanttSupervisor(ganttSupervisorList);
});



$(document).on('keypress', '#attivitaSupervisorPaginazione #jumpToInput', function (e) {

    if (e.which !== 13) { // ENTER
        return;
    }

    e.preventDefault();

    const valoreInserito = Number($(this).val());

    if (isNaN(valoreInserito) || valoreInserito < 1) {
        return;
    }

    const totalePagine = Math.max(
        1,
        Math.ceil(ganttSupervisorList.length / elementiGanttPerPaginaSelezionati)
    );

    if (valoreInserito > totalePagine) {
        paginaGanttCorrente = totalePagine;
    } else {
        paginaGanttCorrente = valoreInserito;
    }

    caricaGanttSupervisor(ganttSupervisorList);
});




/* PULISCO TUTTI I CAMPI DEL FILTRO DI RICERCA GANTT E RICARICO LA RICERCA CON PAGINAZIONE SENZA FILTRI APPLICATI  */
function resetFiltriGanttSupervisor() {

    // 🔹 input testuali e select
    $("#nomeGanttSupervisor").val("");
    $("#selectStatoGanttSupervisor").val("");

    // 🔹 date
    $("#dataInizioGanttSupervisor").val("");
    $("#dataFineGanttSupervisor").val("");

    // 🔹 reset paginazione
    paginaGanttCorrente = 1;

    // 🔹 ricarica lista completa (NON filtrata)
    caricaGanttSupervisor(ganttSupervisorList);
}


// ---------------------------------- SONO QUI


function mostraSezioneCercaGruppiDiLavoroSupervisor() {

    // nascondo eventuali altre sezioni dashboard (se ne hai)

    $('#sezione-cerca-attivita-supervisor').addClass('d-none');
    $('#sezione-cerca-gantt-supervisor').addClass('d-none');
    $('#sezione-controllo-scadenze-da-dashboard-supervisor').addClass('d-none');

    // mostro la sezione di ricerca gantt
    $('#sezione-cerca-gruppi-supervisor').removeClass('d-none');

    // scroll automatico (opzionale ma consigliato)
    $('html, body').animate({
        scrollTop: $('#sezione-cerca-gruppi-supervisor').offset().top
    }, 300);
}





/* IN QUESTA SEZIONE CARICO IL CALENDARIO DELLE ATTIVITA' IN SCADENZA [CONSIDERANDO SOLO I GANTT DEL SUPERVISOR] */




function mostraSezioneCaricaCalendarioScadenzeSupervisor() {

    // 🔒 Nascondo tutte le altre sezioni
    $('#sezione-cerca-attivita-supervisor').addClass('d-none');
    $('#sezione-cerca-gantt-supervisor').addClass('d-none');
    $('#sezione-cerca-gruppi-supervisor').addClass('d-none');

    // ✅ MOSTRO LA SEZIONE GIUSTA
    $('#sezione-controllo-scadenze-da-dashboard-supervisor').removeClass('d-none');

    /* Carico l input select che fa selezionare uno dei possibili Gantt che gestisce il Supervisor  */
    popolaSelectGanttPerScadenze();

    // 📜 Scroll automatico
    $('html, body').animate({
        scrollTop: $('#sezione-controllo-scadenze-da-dashboard-supervisor').offset().top
    }, 300);

}


/* POPOLO CON I NOMI DEI GANTT LA SELECT CHE FA SELEZIONARE IL GANTT DA CUI VEDERE LE SCADENZE */
function popolaSelectGanttPerScadenze() {

    const select = document.getElementById("idSelectGanttPerScadenze");

    if (!select) {
        console.warn("idSelectGanttPerScadenze non trovata nel DOM");
        return;
    }

    if (!Array.isArray(ganttSupervisorList) || ganttSupervisorList.length === 0) {
        console.warn("ganttSupervisorList vuota o non disponibile");
        return;
    }

    // reset completo
    select.innerHTML = "";

    // 🔹 option di default
    select.appendChild(
        new Option("SELEZIONA UN GANTT", "")
    );

    ganttSupervisorList.forEach(wrapper => {

        const gantt = wrapper.ganttDTO;

        if (gantt && gantt.id && gantt.nome) {
            select.appendChild(
                new Option(gantt.nome, gantt.id)
            );
        }
    });
}


/* INIZIALIZZO IL CALENDARIO DELLE ATTIVITA IN SCADENZA */

function inizializzaPaginaCalendarioScadenze(){
  currentDateMonth = $("#current-date-month");
  currentDateYear =$("#current-date-year")
  days = $("#days");
  // getting new date, current year and month
  inizializzaVariabiliComuni();

  renderCalendar();
  numeroAttivitaPerGiorno(null);
}


function inizializzaVariabiliComuni(){
  window.tipoOrdinamentoPDF = "0";
  date = new Date();
  currYear = date.getFullYear();
  currMonth = date.getMonth();
  attivitaPerGiornoList = null;
}


function creaStrutturaPagina(){
    let html = "<div class='col-md-12'>";
    html = html + "<button id='current-date-month' class='btn-success btn-md btnPopover ml-5'></button>";
    html = html + "<button id='current-date-year' class='btn-success btn-md btnPopover'></button>";
    html = html + "<span class='float-right'><i id='iconPrecedente' title='Precedente'><svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-left'></use></svg></i>";
    html = html + "<i  id='iconSuccessivo' title='Successivo'><svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-right'></use></i></span>";
    html = html + "</div>";
    $("#divData").html(html);
    return html;
}


function apriPopupSelezionaAnno(){
   $('#current-date-year').popover({
     html: true,
     placement: "right",
     title: "Seleziona Anno",
     content: generateHtmlPopoverYear(currYear)
   })
}

function apriPopupSelezionaMese(){
   $('#current-date-month').popover({
        html: true,
        placement: "right",
        title: "Seleziona Mese",
        content: generateHtmlPopoverMonth(currMonth)
   });
}


function getDivData() {
    let html = creaStrutturaPagina()

    apriPopupSelezionaAnno(); //popover anno

    apriPopupSelezionaMese(); //popover mese
}


// Funzione che disegna il calendario
function renderCalendar() {
    getDivData(); // Prepara il contenitore del calendario
    document.getElementById("days").innerHTML = ""; // Svuota il contenitore dei giorni

    let liTag = settaggioGiorniDelCalendario(); // Genera i giorni da visualizzare

    // Imposta il mese corrente
    document.getElementById("current-date-month").innerText = MONTH_ARRAY[currMonth];
    // Imposta l'anno corrente
    document.getElementById("current-date-year").innerText = currYear;
    // Imposta il contenuto dei giorni
    document.getElementById("days").innerHTML = liTag;
}


function settaggioGiorniDelCalendario(){
    // settaDateGiorniPrimaParte();
    let firstDayofMonth = new Date(currYear, currMonth, 0).getDay(); // getting first day of month
    let lastDateofMonth = new Date(currYear, currMonth + 1, 0).getDate(); // getting last date of month
    let lastDayofMonth = new Date(currYear, currMonth, lastDateofMonth).getDay(); // getting last day of month
    let lastDateofLastMonth = new Date(currYear, currMonth, 0).getDate(); // getting last date of previous month
    let liTag = "";

    //per ottenere il numero di badge da mettere sopra al giorno devo prendere la data inizio mese e la data fine mese, se il mese non ha i giorni precedenti e successivi devo mettere
    //l'id primoGiornoDelMese e ultimoGiornoDelMese nel for in mezzo per farlo metto due flag
    let ultimoGiornoDelMese = "";
    let dataBadge = "";

    liTag = creaListaUltimiGiorniMesePrecedente(liTag, firstDayofMonth, lastDateofLastMonth);

    liTag = creaListaTuttiGiorniMeseCorrente(liTag, firstDayofMonth, lastDayofMonth, lastDateofMonth);

    liTag = creaListaPrimiGiorniMeseSuccessivo(liTag, lastDayofMonth);

    return liTag;
}



function creaListaUltimiGiorniMesePrecedente(liTag, firstDayofMonth, lastDateofLastMonth){
    let primoGiornoDelMese = "";
    let dateSelected = "";
    for (var i = firstDayofMonth; i > 0; i--) { // creating li of previous month last days
      primoGiornoDelMese = i == firstDayofMonth ? "id = 'primoGiornoDelMese'" : "";
      dateSelected = getDataSelected(lastDateofLastMonth - i + 1,
                     currMonth == 0 ? 12 : currMonth, currMonth == 0 ? currYear - 1 : currYear);
      liTag = liTag + "<li " + primoGiornoDelMese + "class='inactive dayOfMonth' data-dataSelected='" +
              dateSelected + "'><span " + getDataBadge(dateSelected) + ">" + (lastDateofLastMonth - i + 1) +
              "</span></li>";
    }
    return liTag;
}


function creaListaTuttiGiorniMeseCorrente(liTag, firstDayofMonth,lastDayofMonth, lastDateofMonth){
    for (let i = 1; i <= lastDateofMonth; i++) { // creating li of all days of current month // adding active class to li if the current day, month, and year matched
      var isToday = i === date.getDate() && currMonth === new Date().getMonth() && currYear === new Date().getFullYear() ? "active" : "";
      primoGiornoDelMese = firstDayofMonth == 0 && i == 1 ? "id = 'primoGiornoDelMese'" : "";
      ultimoGiornoDelMese = lastDayofMonth == 0 && i == lastDateofMonth ? "id = 'ultimoGiornoDelMese'" : "";
      dateSelected = getDataSelected(i, currMonth + 1, currYear);
      liTag = liTag + "<li " + primoGiornoDelMese + ultimoGiornoDelMese + "class='" + isToday + " dayOfMonth' data-dataSelected='"
      + dateSelected + "'><span " + getDataBadge(dateSelected) + ">" + i + "</span></li>";
    }
    return liTag;
}


function creaListaPrimiGiorniMeseSuccessivo(liTag, lastDayofMonth){
    for (let i = lastDayofMonth; i < 7; i++) { // creating li of next month first days
      ultimoGiornoDelMese = i == 6 ? "id = 'ultimoGiornoDelMese'" : "";
      dateSelected = getDataSelected(i - lastDayofMonth + 1, currMonth == 11 ? 1 : currMonth + 2, currMonth == 11 ?
      currYear + 1 : currYear);
      liTag = liTag + "<li " + ultimoGiornoDelMese + "class='inactive dayOfMonth' data-dataSelected='"
      + dateSelected + "'><span " + getDataBadge(dateSelected) + ">" + (i - lastDayofMonth + 1) + "</span></li>";
    }
    return liTag;
}


  //funzione che restituisce la data del giorno del calendario
  function getDataSelected(giorno, mese, anno) {
    giorno = giorno < 10 ? "0" + giorno : giorno;
    mese = mese < 10 ? "0" + mese : mese;
    return anno + "/" + mese + "/" + giorno;
  }

  //restituisce la classe badge
  function getDataBadge(dateSelected) {
    if (dateSelected == "2023/01/01") {
      var pippo = 0;
    }
    var dataBadge = "";
    if (attivitaPerGiornoList != null) {
      var item = attivitaPerGiornoList.find((item) => item.anno + "/" + item.mese + "/" + item.giorno === dateSelected);
      dataBadge = item != null ? "class='badge' data-badge='" + item.numeroEventiPerGiorno + "'" : "";
    } else {
      dataBadge = "";
    }
    return dataBadge;
  }


function vaiAlMesePrecedente(){
    currMonth = currMonth - 1;
    cambioData(currMonth)
    renderCalendar();
    numeroAttivitaPerGiorno(idGanttSelezionato);
}


function vaiAlMeseSuccessivo(){
    currMonth = currMonth + 1;
    cambioData(currMonth)
    renderCalendar();
    numeroAttivitaPerGiorno(idGanttSelezionato);
}


function cambioData(mese) {
    if (mese < 0) {
      currMonth = 11;
      currYear = currYear - 1;
    } else if (mese > 11) {
      currMonth = 0;
      currYear = currYear + 1;
    }
    //se il mese e anno del calendario sono uguali a quelli attuali allora nella data ci metto anche il giorno, cosi quando si renderizza il calendario, la classe active scatta sul giorno attuale
    if ((new Date()).getFullYear() == currYear && (new Date()).getMonth() == currMonth) {
      date = new Date(currYear, currMonth, (new Date()).getDate());
    } else {
      date = new Date(currYear, currMonth);
    }
}

  //chiamata che restituisce il numero di Attivita per giorno
function numeroAttivitaPerGiorno(idGanttSelezionato) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/visualizzaCalendarioAttivitaInScadenza/numeroAttivitaPerGiorno",
      data: {
        "dataInizioRicerca": document.querySelector('#primoGiornoDelMese').dataset.dataselected,
        "dataFineRicerca": document.querySelector('#ultimoGiornoDelMese').dataset.dataselected,
        "idGantt":idGanttSelezionato
      },
      success: function(response) {
        spinnerShowOff();
        gestisciNumeroAttivitaPerGiorno(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#id-modal-generic-calendario-attivita-in-scadenza #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#id-modal-generic-calendario-attivita-in-scadenza").modal();
      }
    });
}


function gestisciNumeroAttivitaPerGiorno(response){
    if (response.result == true) {
        attivitaPerGiornoList = response.attivitaPerGiornoList;
        renderCalendar();
        getDivSelezionareUnGiorno();
    } else {
        $("#id-modal-generic-calendario-attivita-in-scadenza #messaggio").text(response.descrizioneErrore);
        $("#id-modal-generic-calendario-attivita-in-scadenza").modal();
    }
}


function getDivSelezionareUnGiorno() {
    var html = "<div class='col-md-12'><div class='alert alert-warning' role='alert'>Selezionare Un Giorno</div></div>";
    $("#divDettaglioGiorno").html(html);
}


function selezionaAttivitaDelGiornoDalCalendario(dataSelected){
    if (dataSelected != null) {
      var dataSplitted = dataSelected;
      var dataFormattata = dataSplitted[2] + " " + MONTH_ARRAY[dataSplitted[1] - 1] + " " + dataSplitted[0];
      var html = "<div class='form-row'><div class='col-md-12'><span id='dateSelected' class='dataFont ml-5'>"
      + dataFormattata + "</span></div></div>";
      $("#divDettaglioGiorno").append(html);
      var attivitaList;
      var data = dataSplitted[2] + "/" + dataSplitted[1] + "/" + dataSplitted[0];
      attivitaPerGiornoList.forEach((item) => {
        if (item.giorno + "/" + item.mese + "/" + item.anno == data) {
          attivitaList = item.dettaglioAttivitaList;
        }
      });
      getAttivitaCardList(attivitaList);
    }
}

  function getAttivitaCardList(attivitaList) {
    var htmlCard = "";
    if (attivitaList != null) {
      var dataInizio = "";
      var dataFine = "";
      var dataModificaStato = "";
      attivitaList.forEach((item) => {
        dataInizio = item.dataInizio != null ? item.dataInizio.substring(8, 10) + "/" + item.dataInizio.substring(5, 7) + "/" + item.dataInizio.substring(0, 4) + " " + item.dataInizio.substring(11, 13) + ":" + item.dataInizio.substring(14, 16) : "";
        dataFine = item.dataFine != null ? item.dataFine.substring(8, 10) + "/" + item.dataFine.substring(5, 7) + "/" + item.dataFine.substring(0, 4) + " " + item.dataFine.substring(11, 13) + ":" + item.dataFine.substring(14, 16) : "";
        dataModificaStato = item.dataModificaStato != null ? item.dataModificaStato.substring(8, 10) + "/" + item.dataModificaStato.substring(5, 7) + "/" + item.dataModificaStato.substring(0, 4) + " " + item.dataModificaStato.substring(11, 13) + ":" + item.dataModificaStato.substring(14, 16) : "";
        btnInfo = "<i id='btnDettaglioAttivita' class='btnLeggiAttivita ml-1' title='Dettaglio Attivita' data-statoAttivita='" + item.xtipoStatoAttivita.descrizione + "' data-categoria='" + item.categoria + "' data-datainizio='" + dataInizio + "' data-datafine='" + dataFine + "' data-titolo='" + item.titolo + "' data-descrizione='" + item.descrizione + "' data-autore='" + item.autore + "' data-gruppolavoro='" + item.gruppoLavoro + "' data-jobcollegati='" + item.jobCollegati + "' data-datamodificastato='" + dataModificaStato + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-info-circle'></use></svg></i>";
        htmlCard = htmlCard + "<div class='form-row'><div class='col-12'><div class='card-wrapper card-space'><div class='card card-bg'><div class='card-body'><h5 class='card-title'>" + item.titolo + "</h5>";
        htmlCard = htmlCard + "<p class='card-text'>Data fine: <span class='font-weight-bold'>" + dataFine + "</span>" + btnInfo + "</p></div></div></div></div></div>";
      });
    } else {
      htmlCard = "<div class='form-row'><div class='col-md-12 mb-5' id='divNessunAttivita'><label id='divNessunAttivita' class='font-weight-bold w-100 ml-5'>Non sono presenti attivita in scadenza</label></div></div>";
    }
    $("#divDettaglioGiorno").append(htmlCard);
  }


function nascondiPopover(e){
    if (!$(e.target).is('#current-date-month') && $(e.target).closest('.popover').length == 0) {
      $("#current-date-month").popover('hide');
    }
    if (!$(e.target).is('#current-date-year') && $(e.target).closest('.popover').length == 0) {
      $("#current-date-year").popover('hide');
    }
}


function selezionaMeseDaPopover(id){
    //visto che non si riesce ad attaccare un dataattribute al popover ho messo id mese nella classe idMese, quindi me la prendo e la splitto per avere id
    currMonth = +id[1];
    $('#current-date-month').popover('hide');
    cambioData(currMonth)
    renderCalendar();
    numeroAttivitaPerGiorno();
}


function selezionaAnnoDaPopover(id){
    //visto che non si riesce ad attaccare un dataattribute al popover ho messo id mese nella classe idMese, quindi me la prendo e la splitto per avere id
    currYear = +id[1];
    $('#current-date-year').popover('hide');
    cambioData(currMonth)
    renderCalendar();
    numeroAttivitaPerGiorno();
}


function apriPopoverSuAnnoCorrente(){
    let element = document.getElementById("idCurrentYear-" + currYear);
    element.scrollIntoView({
      block: 'center',
      inline: 'center'
    });
}

function apriPopoverSuMeseCorrente(){
   let element = document.getElementById("idCurrentMonth-" + currMonth);
   element.scrollIntoView({
          block: 'center',
          inline: 'center'
    });
}

function apriModaleEstraiAttivita(){
   $("#modalEstraiAttivita #btnReset").click();
   $("#modalEstraiAttivita").modal();
   valorizzaLaSelezioneDeiGanttPerIlFileDelleScadenze();
}

function resettaCampiModaleEstrazioneAttivita(){
   $("#modalEstraiAttivita #dataInizioEstr").val("");
   $("#modalEstraiAttivita #oraInizioEstr").val("");
   $("#modalEstraiAttivita #dataFineEstr").val("");
   $("#modalEstraiAttivita #oraFineEstr").val("");
   $("#modalEstraiAttivita #idTipologiaFile").val("Calendario DCSIT");
   $("#modalEstraiAttivita #idSelectGanttPerScadenzeModal").val("-- Gantt Generale Predefinito --");
}


function cliccaTastoEstraiDaModale(){
    if ( $("#modalEstraiAttivita #dataInizioEstr").val() != "" &&
             $("#modalEstraiAttivita #oraInizioEstr").val() != "" &&
             $("#modalEstraiAttivita #dataFineEstr").val() != "" &&
             $("#modalEstraiAttivita #oraFineEstr").val() != "" &&
             $("#modalEstraiAttivita #idTipologiaFile").val() != "") {
    }
          $("#modalConfirmEstraiAttivitaInScadenza #messaggio").text("Si desidera estrarre le attivita' del periodo selezionato?");
          document.getElementById("modalEstraiAttivita").classList.add("zIndezMenoUno");
          $("#modalConfirmEstraiAttivitaInScadenza").modal();
}


function confermaEstrazioneAttivita(){
  let elementoPulsanteEstraiAttivita = document.getElementById("btnEstraiAttivitaInScadenza");
  let paginaChiamante = elementoPulsanteEstraiAttivita.getAttribute('data-value');
  estraiAttivita(idGanttPerFileScadenze, nomeGanttPerFileScadenze, paginaChiamante,"");
  $("#modalConfirmEstraiAttivitaInScadenza").modal('hide');
  document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
}


function estraiAttivita(idGanttSelezionato,nomeGanttSelezionato,paginaChiamante, tipoOrdinamentoPDF) {
        spinnerShowOn();
        var tipoOrdinamentoSelezionato = tipoOrdinamentoPDF;
        if(tipoOrdinamentoSelezionato == ""){
          tipoOrdinamentoSelezionato = "0";}
        var descrizioneOrdinamento = generaDescrizionePerTipoOrdinamento(tipoOrdinamentoSelezionato);
        $.ajax({
          type: "POST",
          url: CONTEXT_PATH + "/attivita/estraiAttivita",
          data: {
            "idGantt": idGanttSelezionato,
            "nomeGantt": nomeGanttSelezionato,
            "dataInizioEstr": $("#modalEstraiAttivita #dataInizioEstr").val(),
            "oraInizioEstr": $("#modalEstraiAttivita #oraInizioEstr").val(),
            "dataFineEstr": $("#modalEstraiAttivita #dataFineEstr").val(),
            "oraFineEstr": $("#modalEstraiAttivita #oraFineEstr").val(),
            "tipologiaFile": $("#modalEstraiAttivita #idTipologiaFile").val(),
            "tipoOrdinamentoSelezionato": tipoOrdinamentoSelezionato,
            "descrizioneOrdinamento": descrizioneOrdinamento,
            "paginaChiamante": paginaChiamante
          },
          success: function(response) {spinnerShowOff();
            gestisciChiamataEstraiAttivita(response);},
          error: function(xhr, ajaxOptions, thrownError) {
            spinnerShowOff();
            $("#modalGenericEstraiAttivita #messaggio").text("Si e' verificato un errore: " + xhr.status);
            $("#modalConfirmEstraiAttivita").modal('hide');
            $("#modalGenericEstraiAttivita").modal();
           }
        });
}

  function gestisciChiamataEstraiAttivita(response){
    if( response.result == true ) {
      commonCreateFileEstrazionePDF(response);
    } else {
         $("#modalGenericEstraiAttivita #messaggio").text(response.descrizioneErrore);
         $("#modalGenericEstraiAttivita").modal();
       }
     $("#modalConfirmEstraiAttivita").modal('hide');
     document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
  }


function generaDescrizionePerTipoOrdinamento(ordinamentoSelezionato) {

     var descrizioneOrdinamento = "";
     if(ordinamentoSelezionato == "0"){
       descrizioneOrdinamento = "data inizio crescente (default)";
     } else if(ordinamentoSelezionato == "1"){
       descrizioneOrdinamento = "data inizio decrescente";
     } else if(ordinamentoSelezionato == "2"){
       descrizioneOrdinamento = "data fine crescente";
     } else if(ordinamentoSelezionato == "3"){
       descrizioneOrdinamento = "data fine decrescente";
     } else if(ordinamentoSelezionato == "4"){
       descrizioneOrdinamento = "numero progressivo crescente";
     } else if(ordinamentoSelezionato == "5"){
       descrizioneOrdinamento = "numero progressivo decrescente";
     } else if(ordinamentoSelezionato == "6"){
       descrizioneOrdinamento = "numero progressivo e data inizio crescenti";
     } else if(ordinamentoSelezionato == "7"){
       descrizioneOrdinamento = "numero progressivo e data inizio decrescenti";
     } else if(ordinamentoSelezionato == "8"){
       descrizioneOrdinamento = "numero progressivo e data fine crescenti";
     } else if(ordinamentoSelezionato == "9"){
       descrizioneOrdinamento = "numero progressivo e data fine decrescenti";
     } else if(ordinamentoSelezionato == "10"){
       descrizioneOrdinamento = "numero progressivo crescente e data inizio decrescente";
     } else if(ordinamentoSelezionato == "11"){
       descrizioneOrdinamento = "numero progressivo decrescente e data inizio crescente";
     } else if(ordinamentoSelezionato == "12"){
       descrizioneOrdinamento = "numero progressivo crescente e data fine decrescente";
     } else if(ordinamentoSelezionato == "13"){
       descrizioneOrdinamento = "numero progressivo decrescente e data fine crescente";
     }
     return descrizioneOrdinamento;
  }



function trovaNomeGanttPerFileScadenze(idGanttPerFileScadenze, ganttArrayPerSelezioneScadenze) {

    // caso "Gantt Generale Predefinito"
    if (!idGanttPerFileScadenze || idGanttPerFileScadenze === "") {
        return "Gantt Generale Predefinito";
    }

    if (!ganttArrayPerSelezioneScadenze || ganttArrayPerSelezioneScadenze.length === 0) {
        return "";
    }

    // trova il gantt con id corrispondente
    const ganttTrovato = ganttArrayPerSelezioneScadenze.find(gantt =>
        gantt != null && gantt.id == idGanttPerFileScadenze
    );

    return ganttTrovato ? ganttTrovato.nome : "";
}



function valorizzaLaSelezioneDeiGanttPerIlFileDelleScadenze(){
  flagSelectGantt = "modale estrai attivita";
  popolaSelectGanttPerEstrazioneDaSupervisor();
}


function popolaSelectGanttPerEstrazioneDaSupervisor() {

    const select = document.getElementById('idSelectGanttPerScadenzeModal');
    if (!select) {
        console.warn("Select idSelectGanttPerScadenzeModal non trovata");
        return;
    }

    // reset
    select.innerHTML = "";

    // option di default
    select.appendChild(
        new Option("-- Gantt Generale Predefinito --", "")
    );

    if (!Array.isArray(ganttSupervisorList) || ganttSupervisorList.length === 0) {
        return;
    }

    // 🔥 valorizzo l'array di supporto
    valorizzaGanttArrayPerSelezioneScadenzeDaSupervisor(ganttSupervisorList);

    ganttSupervisorList.forEach(wrapper => {
        const gantt = wrapper.ganttDTO;
        if (gantt && gantt.id && gantt.nome) {
            select.appendChild(
                new Option(gantt.nome, gantt.id)
            );
        }
    });
}


function valorizzaGanttArrayPerSelezioneScadenzeDaSupervisor() {

    ganttArrayScadenze = [];

    if (!Array.isArray(ganttSupervisorList) || ganttSupervisorList.length === 0) {
        console.warn("ganttSupervisorList vuota, impossibile valorizzare ganttArrayPerSelezioneScadenze");
        return;
    }

    ganttSupervisorList.forEach(wrapper => {
        if (wrapper?.ganttDTO?.id && wrapper?.ganttDTO?.nome) {
            ganttArrayScadenze.push({
                id: wrapper.ganttDTO.id,
                nome: wrapper.ganttDTO.nome
            });
        }
    });

    ganttArrayPerSelezioneScadenze = ganttArrayScadenze;
}



function caricaTabellaGruppiSupervisor() {

    if (!Array.isArray(gruppiSupervisorList) || gruppiSupervisorList.length === 0) {
        $("#divTableGruppiSupervisor").html(
            `<div class="alert alert-warning text-center">
                Nessun gruppo trovato
             </div>`
        );
        return;
    }


    // 1) leggo filtri da UI
    const filtriGruppo = leggiFiltriGruppiSupervisor();

    // 2) filtro lista completa -> salvo globale
    gruppiSupervisorListFiltrata = filtraListaGruppiSupervisor(gruppiSupervisorList, filtriGruppo);

    creaStrutturaTabellaGruppiSupervisor();
    popolaTabellaGruppiSupervisor(gruppiSupervisorList);
}

function creaStrutturaTabellaGruppiSupervisor() {

    const html = `
        <table class="table table-striped table-hover">
            <thead class="bg-primary text-white">
                <tr>
                    <th style="width:20%">NOME GRUPPO</th>
                    <th style="width:20%">REFERENTI</th>
                    <th style="width:25%">EMAIL</th>
                    <th style="width:20%">GANTT ASSOCIATI</th>
                    <th style="width:15%">AZIONI</th>
                </tr>
            </thead>
            <tbody id="tbodyGruppiSupervisor"></tbody>
        </table>
    `;

    $("#divTableGruppiSupervisor").html(html);
}


function popolaTabellaGruppiSupervisor(listaGruppi) {

    const tbody = $("#tbodyGruppiSupervisor");
    tbody.html("");

    listaGruppi.forEach(gruppo => {

        const gruppoDTO = gruppo.gruppoDTO;
        const nomeGruppo = gruppoDTO?.nome ?? "-";

        /* 🔹 Referenti (nome + cognome) */
        const referenti = Array.isArray(gruppo.referenteDTOList) && gruppo.referenteDTOList.length > 0
            ? gruppo.referenteDTOList
                .map(r => `${r.nome} ${r.cognome}`)
                .join("<br>")
            : "-";

        /* 🔹 Email del gruppo */
        const email = gruppo.gruppoDTO?.mail || "-";

        /* 🔹 Gantt associati */
        const gantt = Array.isArray(gruppo.ganttDTOList) && gruppo.ganttDTOList.length > 0
            ? gruppo.ganttDTOList
                .map(g => g.nome)
                .join("<br>")
            : "-";

        const azioni = creaAzioniGruppoSupervisor(gruppo);

        const row = `
            <tr>
                <td><strong>${nomeGruppo}</strong></td>
                <td>${referenti}</td>
                <td>${email}</td>
                <td>${gantt}</td>
                <td class="text-center">${azioni}</td>
            </tr>
        `;

        tbody.append(row);
    });
}



function creaAzioniGruppoSupervisor(gruppo) {

    const idGruppo = gruppo.gruppoDTO.id;

    return `
        <div class="d-flex flex-column align-items-center gap-2">
            <a href="javascript:void(0)"
               title="Dettaglio gruppo"
               onclick="apriDettaglioGruppoSupervisor(${idGruppo})">
                <svg class="icon icon-sm icon-primary">
                    <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-search"></use>
                </svg>
            </a>

            <a href="javascript:void(0)"
               title="Modifica gruppo"
               onclick="modificaGruppoSupervisor(${idGruppo})">
                <svg class="icon icon-sm icon-warning">
                    <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-pencil"></use>
                </svg>
            </a>
            <a href="javascript:void(0)"
               title="Elimina gruppo"
               onclick="eliminaGruppoSupervisor(${idGruppo})">
                <svg class="icon icon-sm icon-warning">
                    <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-delete"></use>
                </svg>
            </a>
        </div>
    `;
}


function creaAzioniGruppoSupervisor(gruppo) {

    const idGruppo = gruppo.gruppoDTO.id;

    let azioniGruppoHtml = `
      <div class="azioni-wrapper">

        <!-- DETTAGLIO -->
        <span class="azione-slot">
          <a href="javascript:void(0)"
             class="btnDettaglioGruppo"
             data-id="${idGruppo}"
             title="Dettaglio Gruppo">
            <svg style="font-size: 4.5rem;" class="icon icon-sm">
              <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-search"></use>
            </svg>
          </a>
        </span>

        <!-- MODIFICA -->
        <span class="azione-slot">
          <a href="javascript:void(0)"
             class="btnModificaGruppo"
             data-id="${idGruppo}"
             title="Modifica Gruppo">
            <svg class="icon icon-sm">
              <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-pencil"></use>
            </svg>
          </a>
        </span>

        <!-- 🗑 ELIMINA -->
        <span class="azione-slot">

          <a href="javascript:void(0)"
             class="btnEliminaGruppo"
             data-id="${idGruppo}"
             title="Elimina Gruppo">
             <svg class="icon icon-sm">
               <use xlink:href="${CONTEXT_PATH}/svg/sprite.svg#it-delete"></use>
             </svg>
          </a>
        </span>

      </div>
    `;

    return azioniGruppoHtml;
}


function leggiFiltriGruppiSupervisor() {

    filtriGruppiSupervisor = {
        nomeGruppo: $("#nomeGruppoSupervisor").val()?.trim().toLowerCase() || "",
        inidirizzoMail: $("#indirizzoMailGruppoSupervisor").val() || ""
    };

    console.log("Filtri gruppi:", filtriGruppiSupervisor);
}


function filtraListaGruppiSupervisor() {

    gruppiSupervisorListFiltrata = gruppiSupervisorList.filter(gruppo => {

        const gruppoDTO = gruppo.gruppoDTO;

        /* 🔹 filtro per nome gruppo */
        if (filtriGruppiSupervisor.nomeGruppo) {
            const nomeGruppo = gruppoDTO?.nome?.toLowerCase() || "";
            if (!nomeGruppo.includes(filtriGruppiSupervisor.nomeGruppo)) {
                return false;
            }
        }

        /* 🔹 filtro per indirizzo mail (sui referenti) */
        if (filtriGruppiSupervisor.indirizzoMail) {

            const referenti = gruppo.referenteDTOList || [];

            const matchMail = referenti.some(ref =>
                ref.email &&
                ref.email.toLowerCase().includes(filtriGruppiSupervisor.indirizzoMail)
            );

            if (!matchMail) {
                return false;
            }
        }

        return true;
    });

    console.log(
        "Gruppi filtrati:",
        gruppiSupervisorListFiltrata.length,
        gruppiSupervisorListFiltrata
    );
}


function resetPaginazioniSupervisor() {

    // svuoto HTML
    $("#attivitaSupervisorPaginazione").empty();
    $("#ganttSupervisorPaginazione").empty();
    $("#gruppiSupervisorPaginazione").empty();

    // reset stato
    paginaCorrente = 1;
    paginaGanttCorrente = 1;
    paginaGruppiCorrente = 1;

    console.log("Paginazioni resettate");
}



function modificaSpecificaAttivita(idAttivitaDaModificare){
    spinnerShowOn();
    let attivita =  selezionaAttivita(idAttivitaDaModificare);
    attivitaDaModificare = attivita;
    statoAttivitaCorrente = attivita.xtipoStatoAttivita.descrizione;
    spinnerShowOff();
    if(attivita != null){
      impostaVisibilitaTastoEliminaSuModale(attivita);
      apriModaleModificaAttivita(attivita);
      inserisciGruppiSuNuovaAttivita(attivita);
    }
}



function selezionaAttivita(idAttivita){
    let attivita;
    if (attivitaSupervisorList != null) {
      attivitaSupervisorList.forEach((item) => {
        if (item.id == idAttivita) {
          idAttivitaSelezionata = item.id;
          idAttivitaPadre = idAttivitaSelezionata;
          attivita = item;
          attivitaSelezionata = attivita;
        }
      });
    }
    return attivita;
}


function impostaVisibilitaTastoEliminaSuModale(attivita){
    let statoAttivita = attivita.xtipoStatoAttivita.descrizione;
    /* Il tasto Elimina della modale si visualizza solo se Stato Attività è DA FARE */
    if(statoAttivita == 'DA FARE'){
      document.getElementById('btnElimina').style.visibility = 'visible';
    }else{
      document.getElementById('btnElimina').style.visibility = 'hidden';
    }
}


function apriModaleModificaAttivita(attivita){
    if ((AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_ANNULLATA
     && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_COMPLETATA) { //si possono modificare i attivita solo se  si ha il permesso in modifica
       $("#modificaAttivitaModal #titolo").text("Modifica Attivita"); //modifico il titolo
       setModalModificaAttivita(attivita);
       createDivAggiungiSottoattivita();
       $("#modificaAttivitaModal").modal();
    }
}


function createDivAggiungiSottoattivita() {
    var html =  "<div class='form-check'>"
                                     + "<input id='checkboxAggiungiSottoAttivita' type='checkbox' class='col-md-6'>"
                                     + "<label for='checkboxAggiungiSottoAttivita' class='font-weight-bold w-100'>Aggiungi Sotto Attività</label>"
                                     + "</div>";
    $("#divAggiungiSottoattivita").html(html); //aggiungo prima del div categoria
}


function setModalModificaAttivita(attivita) {
        $("#modificaAttivitaModal #txtCategoria").val(attivita.categoria);
        $("#modificaAttivitaModal #txtCategoria").val(""); //DG rimozione categoria/tipologia
        $("#modificaAttivitaModal #txtTitolo").val(attivita.titolo);
        $("#modificaAttivitaModal #dataInizio").val(attivita.dataInizio.substring(0, 10));
        // Eventuale modifica per il filtro sulle date
       if(attivita.estemporanea == false){
           settaLimitiDateInizioFine();
        }
        $("#modificaAttivitaModal #oraInizio").val(attivita.dataInizio.substring(11, 16));
        $("#modificaAttivitaModal #dataFine").val(attivita.dataFine.substring(0, 10));
        $("#modificaAttivitaModal #oraFine").val(attivita.dataFine.substring(11, 16));
        $("#modificaAttivitaModal #txtDescrizione").val(attivita.descrizione);
        $("#modificaAttivitaModal #txtAutore").val(attivita.autore);
        $("#modificaAttivitaModal #txtGruppoLavoro").val(attivita.gruppoLavoro);
        $("#modificaAttivitaModal #txtJobCollegati").val(attivita.jobCollegati);
        $("#modificaAttivitaModal #idPercentualeAvanzamento").val(attivita.percentualeAvanzamento);
        $("#modificaAttivitaModal #idNote").val(attivita.note);
        $("#modificaAttivitaModal #idProgressivo").val(attivita.progressivo);
        if(attivita.estemporanea)
            $('#checkboxAttivitaEstemporanea').prop('checked', true);
        else
            $('#checkboxAttivitaEstemporanea').prop('checked', false);

        setSelectStatoAttivita(attivita.xtipoStatoAttivita.id);
        //se clicco su un attivita che e intestazione allora non do la possibilita di modificare la data e l ora
              attivita.intestazioneFlag ? modificaAttivitaModalDisableDataOra(true) : modificaAttivitaModalDisableDataOra(false);

      // PM Invoca metodo per associare il templateMail
     cercaTuttiGliAliasTemplateMail(attivita);

     // ✅ Popola la sezione Gantt originario
     popolaSezioneGanttOriginarioNellaModale(attivita);

     // ✅ Popola la sezione Gantt condivisi
     popolaListaGanttCondivisiNellaModale(attivita);

      // ✅ Popola la sezione delle Attività Collegate
      popolaListaAttivitaCollegateNellaModale(attivita);
}


function setSelectStatoAttivita(id) {
        document.getElementById("selectStatoAttivita").selectedIndex = id;
        $('#selectStatoAttivita').val(id);
        $('#selectStatoAttivita').change();
 }



function modificaAttivitaModalDisableDataOra(flag) {
    $("#modificaAttivitaModal #dataInizio").prop("disabled", flag);
    $("#modificaAttivitaModal #dataFine").prop("disabled", flag);
    document.getElementById('oraInizio').disabled = flag;
    document.getElementById('oraFine').disabled = flag;
}


function cercaTuttiGliAliasTemplateMail(attivita) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/prototipoMail/ricercaMail",
      data: {
        "id": null,
        "alias": null,
        "oggetto": null,
        "testo": null,
        "paginaCorrente": 1,
        "numeroElementiPerPagina": 50
      },
      success: function(response) {
        spinnerShowOff();
        gestisciRicercaAliasEmail(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericPrototipoMail #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericPrototipoMail").modal();
      }
    });
  }


function gestisciRicercaAliasEmail(response){
    let mailList;
    document.getElementById("idSelectPrototipoMail").innerHTML = "";
            var option = "";
            if (response.result == true) {
              mailList = response.mailList;
              var optionDefault = new Option("NESSUN PROTOTIPO MAIL","0");
              document.getElementById("idSelectPrototipoMail").append(optionDefault);
              if(mailList != null){
                mailList.forEach(function(protipoMail) {
                  option = new Option(protipoMail.alias.toUpperCase(),protipoMail.id);
                  document.getElementById("idSelectPrototipoMail").append(option);
                });
                if(attivitaDaModificare.prototipoMail != null){
                   esponiPrototipoMailAssociato(attivitaDaModificare.prototipoMail.id);
                }
              }
            } else {
              $("#modalGenericPrototipoMail #messaggio").text(response.descrizioneErrore);
              $("#modalGenericPrototipoMail").modal();
            }
}


function esponiPrototipoMailAssociato(id) {
        document.getElementById("idSelectPrototipoMail").selectedIndex = id;
        $('#idSelectPrototipoMail').val(id);
        $('#idSelectPrototipoMail').change();
}


function popolaSezioneGanttOriginarioNellaModale(attivita){
    cercaIlGanttDiOrigine(attivita.idGantt);
}


function cercaIlGanttDiOrigine(idGantt) {
    let ganttDiOrigineAttivitaTrovato = null;
    $.ajax({
          type: "POST",
          url: CONTEXT_PATH + "/ganttMultipli/estraiGanttDaModificareById",
          data: {
            "idGanttDaModificare": idGantt
          },
          success: function(response) {
                    spinnerShowOff();
                    ganttDiOrigineAttivitaTrovato = response.ganttConContenutoDTODaModificare;
                    creaCardGanttOriginarioAttivita(ganttDiOrigineAttivitaTrovato);
          },
          error: function(xhr) {
              $("#modalGenericVisualizzaGantt #messaggio")
                  .text("Errore nel recupero del Gantt originario: " + xhr.status);
              $("#modalGenericVisualizzaGantt").modal();
          }
    });
}


function creaCardGanttOriginarioAttivita(ganttConContenuto) {
    const container = $("#idGanttOriginario");
    container.empty();
    if (!ganttConContenuto || !ganttConContenuto.ganttDTO) {
        container.append(`
            <div class="alert alert-warning">
                Gantt Generale Predefinito.
            </div>
        `);
        return;
    }
    const ganttDTOCorrente = ganttConContenuto.ganttDTO;
    // Helper per formattare la data (AAAA-MM-GG → GG/MM/AAAA)
    const format = d => d ? d.substring(8,10) + "/" + d.substring(5,7) + "/" + d.substring(0,4) : "-";
    // Badge stile "Gestisce questa attività"
    const statoBadge = `
        <span class="badge"
              style="background-color:#e6f0ff;
                     color:#004085;
                     padding:6px 10px;
                     font-weight:bold;
                     border-radius:4px;">
            ${ganttDTOCorrente.stato?.descrizione ?? "—"}
        </span>
    `;
    const html = `
        <div class="card shadow-sm border mb-3">
            <div class="card-body text-center">
                <h5 class="card-title mb-2">
                    ${ganttDTOCorrente.nome}
                </h5>
                <div class="mb-3 text-center">
                    ${statoBadge}
                </div>
                <p class="card-text">
                    <strong>Pubblicazione:</strong> ${format(ganttDTOCorrente.dataPubblicazione)}<br>
                    <strong>Test:</strong> ${format(ganttDTOCorrente.dataTest)}<br>
                    <strong>Produzione:</strong> ${format(ganttDTOCorrente.dataProduzione)}
                </p>
            </div>
        </div>
    `;
    container.append(html);
}


function creaMessaggioNessunElemento(testo) {
        return `
            <div class="alert alert-warning">
                ${testo}
            </div>
        </div>
    `;
}


function popolaListaGanttCondivisiNellaModale(attivita) {
  const container = $("#listaGanttCondivisi");
  container.empty(); // svuota il contenuto
  const ganttList = attivita.ganttDTOList;
  // 🔹 Sincronizzo la variabile globale (serve per il salva)
  ganttArrayCondivisiSelezionati = Array.isArray(ganttList) ? [...ganttList] : [];
  if (ganttList && ganttList.length > 0) {
    ganttList.forEach((gantt) => {
      const riga = `
        <div class="rowGanttCondiviso border rounded mb-3 p-3"
             style="background-color: #E0FFFF;"
             data-id-gantt="${gantt.id}">
          <!-- Nome Gantt evidenziato -->
          <div class="text-center mb-3">
            <span class="badge rounded-pill bg-success text-white px-4 py-2" style="font-size: 1.2rem;">
              ${gantt.nome || '-'}
            </span>
          </div>
          <!-- Dettagli Gantt -->
          <div><strong><span class="fw-bold text-primary">Priorità:</span></strong> ${gantt.priorita?.descrizione || '-'}</div>
          <div><strong><span class="fw-bold text-primary">Direzione:</span></strong> ${gantt.direzione?.descrizione || '-'}</div>
          <div><strong><span class="fw-bold text-primary">Stato:</span></strong> ${gantt.stato?.descrizione || '-'}</div>
          <div><strong><span class="fw-bold text-primary">Data Pubblicazione:</span></strong> ${formattaData(gantt.dataPubblicazione)}</div>
          <div><strong><span class="fw-bold text-primary">Data Test:</span></strong> ${formattaData(gantt.dataTest)}</div>
          <div><strong><span class="fw-bold text-primary">Data Produzione:</span></strong> ${formattaData(gantt.dataProduzione)}</div>
          <div class="text-center mt-3">
            <button class="btn btn-danger btn-sm btnEliminaGanttCondiviso" data-id="${gantt.id}">
              Rimuovi
            </button>
          </div>
        </div>
      `;
      container.append(riga);
    });
  }
  if (ganttList == null || ganttList.length == 0) {
       container.html(creaMessaggioNessunElemento("Nessun Gantt condiviso."));
  }
}


function popolaListaAttivitaCollegateNellaModale(attivita){
   ricercaAttivitaCollegateByIdAttivita(attivita)
}


function ricercaAttivitaCollegateByIdAttivita(attivita) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/legameAttivitaCollegata/ricercaLegamiAttivitaCollegateByIdAttivita",
      data: {
        "idAttivita": attivita.id,
      },
      success: function(response) {
        spinnerShowOff();
        if(response.result == true && response.legameAttivitaCollegataEstratto != null)
        attivitaCollegateArray = [];
        attivitaCollegateArray = response.legameAttivitaCollegataEstratto.attivitaCollegateDTOList;
        gestisciRicercaAttivitaCollegateByIdAttivita(attivitaCollegateArray);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreRicercaAttivitaByDataInizioFine(xhr.status);
      }
    });
}


function gestisciErroreRicercaAttivitaByDataInizioFine(){
    spinnerShowOff();
    $("#modalGeneric #messaggio").text("Si e' verificato un errore: " + xhr.status);
    $("#modalConfirmEstraiAttivita").modal('hide')
    $("#modalGeneric").modal();
}


function gestisciRicercaAttivitaCollegateByIdAttivita(listaAttivitaCollegateEstratte){
    spinnerShowOff();
    popolaSezioneAttivitaCollegate(listaAttivitaCollegateEstratte);
}


function popolaSezioneAttivitaCollegate(listaDiAattivitaCollegate) {

    // svuoto contenitori
    $("#contenitorePredecessori").empty();
    $("#contenitoreSuccessori").empty();

    // nascondo placeholder
    $("#placeholderPredecessori").show();
    $("#placeholderSuccessori").show();

    listaDiAattivitaCollegate.forEach(att => {
        let card = creaCardAttivitaCollegata(att);

        if (att.tipoCollegamento === "PRE") {
            $("#contenitorePredecessori").append(card);
            $("#placeholderPredecessori").hide();
        } else {
            $("#contenitoreSuccessori").append(card);
            $("#placeholderSuccessori").hide();
        }
    });
}


function creaCardAttivitaCollegata(attivitaCollegata) {
    return `
        <div class="card shadow-sm mb-3 border border-primary" data-id="${attivitaCollegata.id}">
            <div class="card-body text-center">

                <h5 class="text-center fw-bold">${attivitaCollegata.titolo}</h5>

                <p><strong>Data Inizio:</strong> ${formattaData(attivitaCollegata.dataInizio)}</p>
                <p><strong>Data Fine:</strong> ${formattaData(attivitaCollegata.dataFine)}</p>
                <p><strong>Stato:</strong> ${attivitaCollegata.xtipoStatoAttivita?.descrizione || '-'}</p>
                <p><strong>Descrizione:</strong> ${attivitaCollegata.descrizione || '-'}</p>

                <!-- Etichetta Predecessore / Successore -->
                <span style="display: block; background-color: #e0e0e0; color: #333; padding: 6px 10px; border-radius: 6px; font-weight: 600; width: 60%; margin: 12px auto; text-align: center;">
                      ${attivitaCollegata.tipoCollegamento === "PRE" ? "Predecessore" : "Successore"}
                </span>

                <button class="btn btn-danger btn-sm btnRimuoviAttivitaCollegata" data-id="${attivitaCollegata.id}">
                    Rimuovi
                </button>
            </div>
        </div>
    `;
}



function inserisciGruppiSuNuovaAttivita(attivita) {

    // Selettore del container nella modale
    const container = $("#modificaAttivitaModal #gruppiAssociatiSuAttivita");
    container.html(""); // Pulisce prima

    // Variabile per costruire la stringa finale
    let gruppiAssociatiSuAttivita = "";

    // Controlla se l’attività ha gruppi di lavoro
    if (attivita && attivita.gruppoLavoro) {
        let gruppiArray = attivita.gruppoLavoro
            .split(";")
            .map(g => g.trim())
            .filter(g => g.length > 0);

        if (gruppiArray.length > 0) {
            gruppiArray.forEach((gruppo, index) => {
                // Concatenazione corretta con il punto (.)
                gruppiAssociatiSuAttivita += (gruppiAssociatiSuAttivita ? ";" : "") + gruppo;

                // Crea e aggiunge la riga nella modale
                let rigaGruppoPerAttivita = creaRigaGruppoDentroAttivita(gruppo, index);
                container.append(rigaGruppoPerAttivita);
            });
        }
    }
    if(attivita.gruppoLavoro == null || attivita.gruppoLavoro.length == 0){
       container.html(creaMessaggioNessunElemento("Nessun gruppo associato."));
    }
    gruppiPerAttivita = gruppiAssociatiSuAttivita;
    console.log("Gruppi associati su attività:", gruppiAssociatiSuAttivita);
    return gruppiAssociatiSuAttivita; // opzionale, utile se serve altrove
}


function creaRigaGruppoDentroAttivita(gruppo, index) {
  const bgColor = "#e9f3fe"; // azzurro chiaro
  const badgeClass = "badge badge-primary";
  const badgeText = "Gestisce questa attivita'";

  const riga = `
    <div class="d-flex justify-content-center">
      <div class="border rounded p-4 mb-3 shadow-sm text-center"
           style="background-color: ${bgColor}; width: 70%; max-width: 600px;">
        <div class="d-flex flex-column align-items-center">
          <strong style="font-size: 1.2rem; color: #000;">${gruppo}</strong>
          <span class="${badgeClass} mt-3" style="font-size: 1rem;">${badgeText}</span>
        </div>
      </div>
    </div>
  `;
  return riga;
}


function aggiungiAttivitaCollegateSuModificaAttivitaModal(attivitaDaCollegareArray, attivitaCollegateArray) {

    // Estraggo tutte le attività selezionate
    $(".chkPredecessore:checked, .chkSuccessore:checked").each(function () {

        let id = $(this).data("id");
        let tipo = $(this).hasClass("chkPredecessore") ? "PRE" : "SUC";

        let attivita = attivitaDaCollegareArray.find(a => a.id == id);
        if (!attivita) return;

        // Aggiungo info del tipo
        attivita.tipoCollegamento = tipo;

        // Inserisco nell’array finale
        if (!esisteAttivitaCollegata(attivita.id)) {
           attivitaCollegateArray.push(attivita);
        }
    });
}


function resetModificaAttivitaModal() {
      $("#modificaAttivitaModal #txtCategoria").val("");
      $("#modificaAttivitaModal #txtTitolo").val("");

      //se date e ora sono disabilitate non devo resettare i valori, prendo un solo id tanto sono disabilitati sempre tutti insieme
      var selectDisabled = document.querySelector("#modificaAttivitaModal #dataInizio");
      if(!selectDisabled.disabled) {
          $("#modificaAttivitaModal #dataInizio").val("");
          $("#modificaAttivitaModal #oraInizio").val("");
          $("#modificaAttivitaModal #dataFine").val("");
          $("#modificaAttivitaModal #oraFine").val("");
      }
      settaLimitiDateInizioFine();

      $("#modificaAttivitaModal #txtDescrizione").val("");
      $("#modificaAttivitaModal #txtGruppoLavoro").val("");
      $("#modificaAttivitaModal #txtJobCollegati").val("");
      $("#modificaAttivitaModal #idPercentualeAvanzamento").val("0%");
      $("#modificaAttivitaModal #idNote").val("");
      $("#modificaAttivitaModal #idProgressivo").val("");
      $('#checkboxAttivitaEstemporanea').prop('checked', false);
      setSelectStatoAttivita("1"); //DG Imposto default a DA FARE
      esponiPrototipoMailAssociato("0");
}


function verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray) {
   let flagAttivitaNonCompletate = attivitaCollegateArray.some(a =>
        a.tipoCollegamento === "PRE" &&
        a.xtipoStatoAttivita.descrizione !== "COMPLETATA"
        && statoAttivitaCorrente !== "DA FARE");
    return flagAttivitaNonCompletate;
}


function mostraPopupPredecessoriNonCompletati() {
    $("#modalGenericSalvaAttivitaSupervisor #messaggio").text(
        "Non puoi aggiornare lo stato dell’attività: esistono predecessori non ancora completati."
    );
    $("#modalGenericSalvaAttivitaSupervisor").modal();
    $("#modalConfirmSalvaAttivitaSupervisor").modal('hide');
}


function salvaAttivita(attivitaSelezionata) {
            spinnerShowOn();
            var sottoattivitaFlag = $("#modificaAttivitaModal #checkboxAggiungiSottoAttivita").is(':checked')
            var estemporanea = $("#modificaAttivitaModal #checkboxAttivitaEstemporanea").is(':checked')
            $.ajax({
              type: "POST",
              url: CONTEXT_PATH + "/attivita/salvaAttivita",
              data: {
                "idAttivita": idAttivitaSelezionata,
                "categoria": "Generica",
                "titolo": $("#modificaAttivitaModal #txtTitolo").val(),
                "dataInizio": $("#modificaAttivitaModal #dataInizio").val(),
                "oraInizio": $("#modificaAttivitaModal #oraInizio").val(),
                "dataFine": $("#modificaAttivitaModal #dataFine").val(),
                "oraFine": $("#modificaAttivitaModal #oraFine").val(),
                "descrizione": $("#modificaAttivitaModal #txtDescrizione").val(),
                "idStatoAttivita": $("#modificaAttivitaModal #selectStatoAttivita").val(),
                "autore": $("#modificaAttivitaModal #txtAutore").val(),
                "gruppoLavoro": gruppiPerAttivita, // $("#modificaAttivitaModal #txtGruppoLavoro").val(),
                "jobCollegati": $("#modificaAttivitaModal #txtJobCollegati").val(),
                "sottoattivitaFlag": sottoattivitaFlag,
                "estemporanea": estemporanea,
                "percentualeAvanzamento": $("#modificaAttivitaModal #idPercentualeAvanzamento").val(),
                "note": $("#modificaAttivitaModal #idNote").val(),
                "prototipoMail": $("#modificaAttivitaModal #idSelectPrototipoMail").val(),
                "progressivo": $("#modificaAttivitaModal #idProgressivo").val(),
                "idGantt": attivitaSelezionata.idGantt,
                "listaGanttCondivisiSelezionati": JSON.stringify(ganttArrayCondivisiSelezionati)
              },
              success: function(response) {
                spinnerShowOff();
                gestisciSalvaAttivita(response);
              },
              error: function(xhr, ajaxOptions, thrownError) {
                spinnerShowOff();
                 $("#modalSalvaAttivita #messaggio").text("Si e' verificato un errore: " + xhr.status);
                 $("#modalSalvaAttivita").modal('hide')
                 $("#modalSalvaAttivita").modal();
              }
            });
}


 function gestisciSalvaAttivita(response){
         if (response.result == true) {
             $("#modalGenericSalvaAttivitaSupervisor #messaggio").text("Operazione eseguita con successo");
             ricercaAttivita();
         } else {
             errorSalvataggioAttivitaFlag = true;
              $("#modalGenericSalvaAttivitaSupervisor #messaggio").text(response.descrizioneErrore);
         }
         $("#modificaAttivitaModal").modal('hide');
         $("#modalConfirmSalvaAttivitaSupervisor").modal('hide');
         $("#modalGenericSalvaAttivitaSupervisor").modal();
 }


function gestisciEliminaAttivita(response){
   if (response.result == true) {
       $("#modalGenericEliminaAttivitaSupervisor #messaggio").text("Operazione eseguita con successo");
       $("#modalGenericEliminaAttivitaSupervisor").modal();
   } else {
       $("#modalGenericEliminaAttivitaSupervisor #messaggio").text(response.descrizioneErrore);
       $("#modalGenericEliminaAttivitaSupervisor").modal();
     }
   $("#modalConfirmEliminaAttivitaSupervisor").modal('hide');
}


function ricercaAttivita() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/ricercaAttivita",
      data: {
        "categoria": $("#ricercaAttivita #txtCategoria").val(),
        "titolo": $("#ricercaAttivita #txtTitolo").val(),
        "descrizione": $("#ricercaAttivita #txtDescrizione").val(),
        "dataInizio": $("#ricercaAttivita #txtDataInizio").val(),
        "dataFine": $("#ricercaAttivita #txtDataFine").val(),
        "autore": $("#ricercaAttivita #txtAutore").val(),
        "gruppoLavoro": $("#ricercaAttivita #txtGruppoLavoro").val(),
        "jobCollegati": $("#ricercaAttivita #txtJobCollegati").val(),
        "paginaCorrente": paginaCorrente,
        "numeroElementiPerPagina": elementiPerPaginaSelezionati
      },
      success: function(response) {
        spinnerShowOff();
        gestisciRicercaAttivita(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericSalvaAttivitaSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericSalvaAttivitaSupervisor").modal();
      }
    });
  }

function gestisciRicercaAttivita(response){
    if (response.result == true) {
          // attivitaList = response.attivitaList; (riga presente su attivita.js)
         paginaCorrente = 1; // reset pagina iniziale
         caricaAttivitaSupervisor(attivitaSupervisorList);
    } else {
          $("#modalGenericSalvaAttivitaSupervisor #messaggio").text(response.descrizioneErrore);
          $("#modalGenericSalvaAttivitaSupervisor").modal();
    }
}


function chiudiModaleConfermaSalvaAttivita(){
     $("#modalConfirmSalvaAttivitaSupervisor").modal("hide");
     $("#modificaAttivitaModal").modal("show");
}


   function chiudiModaleGenericSalvaAttivita(){
         $("#modalGenericSalvaAttivitaSupervisor").modal("hide");
         paginaCorrente = 1;
         cercaTutteAttivitaLegateAlTipoUtente();
   }


function verificaValoreCampoProgressivo(){
    /* Verifico il valore del campo numerico Progressivo. Se non è valorizzato deve assumere il valore 0 di defualt */
    let numeroProgressivo = $("#modificaAttivitaModal #idProgressivo").val();
    if(numeroProgressivo == null || numeroProgressivo == ""){
       $("#modificaAttivitaModal #idProgressivo").val("0");
    }
}


function verificaValorizzazioneCampiObbligatori(){
        //controllo che tutti i campi siano compilati
        if ($("#modificaAttivitaModal #txtTitolo").val() == null || $("#modificaAttivitaModal #txtTitolo").val() == "" ||
          $("#modificaAttivitaModal #dataInizio").val() == null || $("#modificaAttivitaModal #dataInizio").val() == "" ||
          $("#modificaAttivitaModal #oraInizio").val() == null || $("#modificaAttivitaModal #oraInizio").val() == "" ||
          $("#modificaAttivitaModal #dataFine").val() == null || $("#modificaAttivitaModal #dataFine").val() == "" ||
          $("#modificaAttivitaModal #oraFine").val() == null || $("#modificaAttivitaModal #oraFine").val() == "" ||
          $("#modificaAttivitaModal #txtDescrizione").val() == null || $("#modificaAttivitaModal #txtDescrizione").val() == "" ||
          $("#modificaAttivitaModal #selectStatoAttivita").val() == null ||
          $("#modificaAttivitaModal #selectStatoAttivita").val() == "" ||
          $("#modificaAttivitaModal #selectStatoAttivita").val() == "0") {
          $("#modalSalvaAttivita #messaggio").text("Compilare tutti i campi obbligatori");
          document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
          $("#modalSalvaAttivita").modal();
          return false;
        }
  return true;
}


function controlloDataInizioRispettoDataFine(){
        //controllo che data inizio sia superiore alla data fine
        var dataInizio = $("#modificaAttivitaModal #dataInizio").val() + " " + $("#modificaAttivitaModal #oraInizio").val();
        var dataFine = $("#modificaAttivitaModal #dataFine").val() + " " + $("#modificaAttivitaModal #oraFine").val();
        if (getTimestampFromDateWithTimeString(dataFine) <= getTimestampFromDateWithTimeString(dataInizio)) {
           $("#modalSalvaAttivita #messaggio").text("Data Inizio Inferiore Alla Data Fine");
           document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
           $("#modalSalvaAttivita").modal();
           return false;
        }
   return true;
}



function settaMessaggioApriModaleSalvataggio(){
        //in base allo stato attivita impostato cambia il messaggio di salvataggio
        if ($("#modificaAttivitaModal #selectStatoAttivita").val() != X_TIPO_STATO_ATTIVITA_ANNULLATA &&
         $("#modificaAttivitaModal #selectStatoAttivita").val() != X_TIPO_STATO_ATTIVITA_COMPLETATA) {
          $("#modalConfirmSalvaAttivitaSupervisor #messaggio").text("Si desidera procedere al salvataggio?");
        } else {
          $("#modalConfirmSalvaAttivitaSupervisor #messaggio").
          text("Una volta effettuato il salvataggio con lo stato selezionato non si potranno effettuare ulteriori modifiche");
        }

     //   document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
        $("#modificaAttivitaModal").modal("hide");
        $("#modalConfirmSalvaAttivitaSupervisor").modal("show");
}


function apriRicercaGanttCondivisiModal(){
   resettaModaleDiRicercaGanttCondivisi();
   $("#modificaAttivitaModal").modal("hide");
   $("#idRicercaGanttModal").modal();
}

function resettaModaleDiRicercaGanttCondivisi(){
   $("#idRicercaGanttModal #idNomeGanttCondiviso").val(""); // svuota il campo di testo
   $("#idRicercaGanttModal #listaGanttDaCondividereTrovati").html(""); // svuota la lista delle applicazioni trovate
}


function cercaGanttCondivisiByNomeDaAssociareAdAttivita(){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/ganttMultipli/cercaGanttCondivisiByNome",
      data: {
        "nomeGantt": $("#idRicercaGanttModal #idNomeGanttCondiviso").val()
      },
      success: function(response) {
        spinnerShowOff();
        gestisciCercaGanttCondivisiByNome(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericVisualizzaGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericVisualizzaGantt").modal();
      }
    });
}


function gestisciCercaGanttCondivisiByNome(response) {
  const container = $("#listaGanttDaCondividereTrovati");
  container.html(""); // Svuota il contenuto
  let listaGanttCondivisiEstratti;
  if (response.result === true && response.ganttMultipliCondivisiList != null && response.ganttMultipliCondivisiList.length > 0) {
      listaGanttCondivisiEstratti = response.ganttMultipliCondivisiList;
      ganttArrayCondivisi = listaGanttCondivisiEstratti;
      // 🔄 Elimina duplicati dalla lista applicazioniGanttSelezionate in base all'id
      ganttArrayCondivisiSelezionati = eliminaDuplicazioniNellaListaGanttCondivisi(ganttArrayCondivisiSelezionati);
      ganttArrayCondivisi.forEach((ganttCorrente, index) => {
         const rowColor = index % 2 === 0 ? "#f8f9fa" : "#ffffff";
      // ✅ Verifica se questo gantt è già presente nei selezionati
      const isChecked = ganttArrayCondivisiSelezionati.some(gantt => gantt.id === ganttCorrente.id);
      let riga = creaRigaGanttCondiviso(ganttCorrente, index, isChecked);
      container.append(riga);
    });
  } else {
    container.html(`<div class="text-danger font-weight-bold mt-3">Nessun Gantt trovato</div>`);
  }
}


function eliminaDuplicazioniNellaListaGanttCondivisi(listaGanttCondivisiEstratti){
  const idUnici = new Set();
  listaGanttCondivisiEstratti = listaGanttCondivisiEstratti.filter(app => {
    if (idUnici.has(app.id)) return false;
    idUnici.add(app.id);
    return true;
  });
  return listaGanttCondivisiEstratti;
}


function creaRigaGanttCondiviso(ganttCondiviso, index, isChecked){
      let riga = `
          <div class="d-flex justify-content-center align-items-start mb-3">
            <!-- Checkbox fuori dal box colorato -->
            <div class="pe-3 pt-2">
              <input class="form-check-input" type="checkbox" value="${ganttCondiviso.id}"
                     id="appCheck_${index}" data-index="${index}" style="transform: scale(1.6);"
                     ${isChecked ? 'checked' : ''}>
            </div>
            <!-- Box colorato con tutte le info -->
            <div class="rowGanttCondiviso flex-grow-1 rounded p-3 w-100"
                 style="background-color: #e7f3fc; font-size: 1rem; max-width: 1000px;">
              <!-- Nome applicazione centrato -->
              <div class="text-center mb-3">
                <strong style="font-size: 1.2rem; text-primary">${ganttCondiviso.nome || '-'}</strong>
              </div>
              <!-- Info dettagliate -->
              <div class="ms-2">
                <div><strong>Priorità: </strong> ${ganttCondiviso.priorita.descrizione || '-'}</div>
                <div><strong>Direzione: </strong> ${ganttCondiviso.direzione.descrizione || '-'}</div>
                <div><strong>Stato: </strong> ${ganttCondiviso.stato.descrizione || '-'}</div>
                <div><strong>Data Pubblicazione: </strong> ${ganttCondiviso.dataPubblicazione || '-'}</div>
                <div><strong>Data Test: </strong> ${ganttCondiviso.dataTest || '-'}</div>
                <div><strong>Data Produzione: </strong> ${ganttCondiviso.dataProduzione || '-'}</div>
              </div>
            </div>
          </div>
          <hr>
      `;
      return riga;
}


function aggiungiGanttCondivisiSuModificaGanttModal(ganttArray,ganttArraySelezionati) {
  const container = $("#listaGanttCondivisi");
   // ✅ Rimuove il messaggio "Nessun Gantt condiviso" se presente
   container.empty();
  // Scorri le checkbox selezionate
  $("#idRicercaGanttModal input[type='checkbox']:checked").each(function () {
    const index = $(this).data("index");
    const ganttCorrente = ganttArray[index];
    // Verifica se è già stata aggiunta (usa codiceCatalogoEsteso come id univoco se manca app.id)
    const esisteGia = ganttArraySelezionati.some(g => g.id === ganttCorrente.id);
    if (!esisteGia && ganttCorrente) {
      ganttArraySelezionati.push(ganttCorrente);
    let riga = creaRigaGanttCondivisiSuModificaGanttModal(ganttCorrente);  // QUESTA FUNZIONE LA DEVO ANCORA FARE
    container.append(riga);
    }
  });
  $("#idRicercaGanttModal").modal("hide");
  $("#modificaAttivitaModal").modal("show");
}


function creaRigaGanttCondivisiSuModificaGanttModal(gantt){
    let riga = `
     <div class="rowGanttCondiviso border rounded mb-3 p-3" style="background-color: #E0FFFF;" data-id-gantt="${gantt.id}">
        <div class="text-center mb-3">
          <span class="badge rounded-pill bg-success text-white px-4 py-2" style="font-size: 1.2rem;">
            ${gantt.nome || '-'}
          </span>
        </div>
        <div><strong><span class="fw-bold text-primary">Priorità: </span> </strong> ${gantt.priorita.descrizione || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Direzione: </span> </strong> ${gantt.direzione.descrizione || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Direzione: </span> </strong> ${gantt.stato.descrizione || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Data Pubblicazione: </span> </strong> ${gantt.dataPubblicazione || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Data Test: </span> </strong> ${gantt.dataTest || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Data Produzione: </span> </strong> ${gantt.dataProduzione || '-'}</div>
        <div class="text-center mt-3">
          <button class="btn btn-danger btn-sm btnEliminaGanttCondiviso" data-id="${gantt.id}">
            Rimuovi
          </button>
        </div>
     </div>
    `;
    return riga;
}


function rimuoviGanttCondivisoDaQuelloSelezionati(ganttArrayCondivisiSelezionati, bottone){
 const idGanttDaRimuovere = bottone.data("id");
  // 1. Rimuovo l'applicazione dal DOM
  bottone.closest(".rowGanttCondiviso").remove();
  // Trova l'indice del referente da rimuovere
  let idTrovato = ganttArrayCondivisiSelezionati.findIndex(gantt =>
    String(gantt.id ?? "").trim() == idGanttDaRimuovere
  );
  // Se trovato, rimuovi dall'array originale
  if (idTrovato !== -1) {
    ganttArrayCondivisiSelezionati.splice(idTrovato, 1);
  }
}


function apriRicercaAttivitaCollegateModal(){
   resettaRicercaAttivitaCollegateModal();
   $("#modificaAttivitaModal").modal("hide");
   $("#idRicercaAttivitaCollegateModal").modal();
}


function resettaRicercaAttivitaCollegateModal(){
    const modal = $("#idRicercaAttivitaCollegateModal");

    // PULISCO IL CAMPO INPUT CORRETTO
    modal.find("#idNomeAttivita").val("");

    // PULISCO LA LISTA CORRETTA
    modal.find("#listaAttivitaDaCollegareTrovate").empty();

    // Svuoto anche l’array JS se necessario
    attivitaDaCollegareArray = [];
}


function chiudiRicercaAttivitaCollegateModal(){
    $("#idRicercaAttivitaCollegateModal").modal("hide");
    $("#modificaAttivitaModal").modal();
}


function cercaAttivitaCollegatePrecSuccByNomeAttivita(){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/ricercaAttivitaByNomeAttivita",
      data: {
        "nomeAttivita": $("#idRicercaAttivitaCollegateModal #idNomeAttivita").val()
      },
      success: function(response) {
        spinnerShowOff();
        gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericVisualizzaGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericVisualizzaGantt").modal();
      }
    });
}


function gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita(response) {
  const container = $("#listaAttivitaDaCollegareTrovate");
  container.html(""); // Svuota il contenuto
  let listaAttivitaDaCollegare;
  if (response.result === true && response.attivitaDaCollegareList != null && response.attivitaDaCollegareList.dettaglioAttivitaList != null) {
      listaAttivitaDaCollegare = response.attivitaDaCollegareList.dettaglioAttivitaList;
      attivitaDaCollegareArray = listaAttivitaDaCollegare;
      // 🔄 Elimina duplicati dalla lista applicazioniGanttSelezionate in base all'id
      attivitaDaCollegareArray = eliminaDuplicazioniNellaListaAttivitaDaCollegare(attivitaDaCollegareArray);

      // 🔄 Verifica se esiste l'attività corrente tra quelle estratte ed eventualmente eliminarla
      attivitaDaCollegareArray = verificaEliminaAttivitaCorrenteDaQuelleEstratte(attivitaDaCollegareArray, idAttivitaCorrenteDaModificare);


      // TOGLI L EVENTUALE ATTIVITA CORRENTE (SE E' PRESENTE NELL ARRAY ESTRATTO PERCHE' NON POSSO SELEZIONARE
      // COME PREDECESSORE E COME SUCCESSORE L ATTIVITA' CORRENTE STESSA)
      attivitaDaCollegareArray.forEach((attivitaCorrente, index) => {
         const rowColor = index % 2 === 0 ? "#f8f9fa" : "#ffffff";

      // QUI DEVO CREARE LE RIGHE DELLE ATTIVITA, ES : ATTIVITIA_1 [PREC] [SUCC] PAOLO MAGLIOCCO
      // ✅ Verifica se questo gantt è già presente nei selezionati
      const isChecked = attivitaDaCollegareArray.some(attivita => attivita.id === attivitaCorrente.id);
      let riga = creaRigaAttivitaPredecessoreSuccessore(attivitaCorrente, index, isChecked); // creaAttivitaPrecSucc();
      container.append(riga);
    });

  } else {
    container.html(`<div class="text-danger font-weight-bold mt-3">Nessuna attivita trovata</div>`);
  }
}


function eliminaDuplicazioniNellaListaAttivitaDaCollegare(listaAttivitaDaCollegare){
  const idUnici = new Set();
  listaAttivitaDaCollegare = listaAttivitaDaCollegare.filter(attivita => {
    if (idUnici.has(attivita.id)) return false;
    idUnici.add(attivita.id);
    return true;
  });
  return listaAttivitaDaCollegare;
}


function esisteAttivitaCollegata(idAttivita) {
    let flagEsisteAttivita = attivitaCollegateArray.some(a => a.id === idAttivita);
    return flagEsisteAttivita;
}


function verificaEliminaAttivitaCorrenteDaQuelleEstratte(attivitaDaCollegareArray, idAttivitaCorrente) {

    if (!idAttivitaCorrente) {
        return false;
    }

    // Trova l'indice dell'elemento con quell'id
    const index = attivitaDaCollegareArray.findIndex(att => att.id == idAttivitaCorrente);

    if (index !== -1) {
        // Rimuovo l'elemento dall'array
        attivitaDaCollegareArray.splice(index, 1);
        console.log("Attività rimossa dall'array attivitaDaCollegareArray:", idAttivitaCorrente);
    }

    console.log("Attività NON trovata nell'array attivitaDaCollegareArray:", idAttivitaCorrente);
    return attivitaDaCollegareArray;
}


function creaRigaAttivitaPredecessoreSuccessore(attivita, index) {

    const titolo = attivita.titolo;
    const dataInizio  = formattaData(attivita.dataInizio);
    const dataFine    = formattaData(attivita.dataFine);
    let stato = "-";

    if(attivita.xtipoStatoAttivita){
        stato = attivita.xtipoStatoAttivita.descrizione;
    }

    const descrizione = attivita.descrizione || "-";

    return `
        <div class="rigaAttivitaDaCollegare mx-auto p-4 mb-4"
             style="
                width: 95%;
                max-width: 900px;
                background-color:#ffffff;
                border:1px solid #d3c4aa;
                border-radius:12px;
                box-shadow: 0 2px 6px rgba(0,0,0,0.12);
             "
             data-idAttivita="${attivita.id}">

            <!-- CARD INFO ATTIVITÀ CENTRATA -->
            <div class="mx-auto mb-4"
                 style="
                    background:#f7efe2;
                    border:1px solid #d3c4aa;
                    border-radius:10px;
                    padding:20px;
                    width:90%;
                    max-width:650px;
                 ">

                <h6 class="fw-bold mb-3 text-center" style="color:#4b3f2f; font-size:1.25rem;">
                    ${titolo}
                </h6>

                <div class="text-center small" style="color:#4b3f2f;">
                    <strong>Data Inizio:</strong> ${dataInizio}
                </div>

                <div class="text-center small" style="color:#4b3f2f;">
                    <strong>Data Fine:</strong> ${dataFine}
                </div>

                <div class="text-center small" style="color:#4b3f2f;">
                    <strong>Stato:</strong> ${stato}
                </div>

                <div class="text-center small" style="color:#4b3f2f;">
                    <strong>Descrizione:</strong> ${descrizione}
                </div>
            </div>

            <!-- CHECKBOX CENTRATI SOTTO LA CARD -->
             <div class="d-flex justify-content-center" style="gap: 60px;">

                <!-- Predecessore -->
                <div class="form-check d-flex align-items-center">
                    <input class="form-check-input chkPredecessore"
                           type="checkbox"
                           id="pred_${attivita.id}_${index}"
                           data-id="${attivita.id}"
                           style="transform: scale(1.6); margin-right:10px;">

                    <label for="pred_${attivita.id}_${index}"
                           class="form-check-label fw-semibold"
                           style="color:#1a3c7c; font-size:1.1rem;">
                        Predecessore
                    </label>
                </div>

                <!-- Successore -->
                <div class="form-check d-flex align-items-center">
                    <input class="form-check-input chkSuccessore"
                           type="checkbox"
                           id="succ_${attivita.id}_${index}"
                           data-id="${attivita.id}"
                           style="transform: scale(1.6); margin-right:10px;">

                    <label for="succ_${attivita.id}_${index}"
                           class="form-check-label fw-semibold"
                           style="color:#1a3c7c; font-size:1.1rem;">
                        Successore
                    </label>
                </div>
            </div>

        </div>
    `;
}


function mostraModificheAttivita(idAttivita) {
    $.ajax({
      url: CONTEXT_PATH + '/audit/attivita/' + idAttivita + '/logs',
      type: 'GET',
      success: function(data) {
        setModalLogAttivita(data);
      },
      error: function(err) {
        // Gestisci errori
      }
    });
}

  //Sezione Log Attività
  function setModalLogAttivita(logs) {
    var modalBody = $('#modalLogModifiche .modal-body');
    modalBody.empty();

    if (logs.length === 0) {
      modalBody.append($('<p>').text('Non ci sono log disponibili per questa attività.'));
    } else {
      logs.forEach(function(log) {
        var logEntry = $('<div>').addClass('log-entry');
        var formattedTimestamp = log.timestamp != null ? moment(log.timestamp).format('DD/MM/YYYY HH:mm:ss') : '';
        var formattedDataInizioPrecedente = log.dataInizioPrecedente != null ? moment(log.dataInizioPrecedente).format('DD/MM/YYYY HH:mm:ss') : '';
        var formattedDataInizioAttuale = log.dataInizioAttuale != null ? moment(log.dataInizioAttuale).format('DD/MM/YYYY HH:mm:ss') : '';
        var formattedDataFinePrecedente = log.dataFinePrecedente != null ? moment(log.dataFinePrecedente).format('DD/MM/YYYY HH:mm:ss') : '';
        var formattedDataFineAttuale = log.dataFineAttuale != null ? moment(log.dataFineAttuale).format('DD/MM/YYYY HH:mm:ss') : '';
        // Aggiungi il timestamp e l'utente all'inizio della voce del log
        logEntry = aggiungiCampiSulLog(log, logEntry,formattedDataInizioPrecedente, formattedDataInizioAttuale,
                             formattedDataFinePrecedente,formattedDataFineAttuale,formattedTimestamp);
        modalBody.append(logEntry);
        modalBody.append($('<hr>'));
      });
    }

    $('#modalLogModifiche').modal('show');
  }

function aggiungiCampiSulLog(log, logEntry,formattedDataInizioPrecedente, formattedDataInizioAttuale,
                                      formattedDataFinePrecedente,formattedDataFineAttuale,formattedTimestamp){
        logEntry.append($('<div>').text('TimeStamp: ' + formattedTimestamp).addClass('font-weight-bold'));
        logEntry.append($('<div>').text('Utente: ' + log.utente).addClass('font-weight-bold'));

        // Aggiungi solo i campi che sono stati modificati, evidenziando lo stato attuale
        appendLogComparison(logEntry, 'Stato', log.statoPrecedente, log.statoAttuale, true);
        appendLogComparison(logEntry, 'Titolo', log.titoloPrecedente, log.titoloAttuale);
        appendLogComparison(logEntry, 'Data Inizio', formattedDataInizioPrecedente, formattedDataInizioAttuale);
        appendLogComparison(logEntry, 'Data Fine', formattedDataFinePrecedente, formattedDataFineAttuale);
        appendLogComparison(logEntry, 'Descrizione', log.descrizionePrecedente, log.descrizioneAttuale);
        return logEntry;
}


function appendLogComparison(logEntry, fieldName, previousValue, currentValue, isStatus = false) {
    // Mostra sempre il campo Stato, anche se non modificato
    if (isStatus || previousValue !== currentValue) {
      var previousDisplay = previousValue ? `<span class="text-danger">${previousValue}</span>` : `<span class="text-muted">Non disponibile</span>`;
      var currentDisplay = currentValue ? `<span class="text-success">${currentValue}</span>` : `<span class="text-muted">Non disponibile</span>`;

      // Se il campo è stato modificato, mostra entrambi i valori
      if (previousValue !== currentValue) {
        logEntry.append($('<div>').html(`${fieldName}: ${previousDisplay} → ${currentDisplay}`));
      } else {
        // Se il campo non è stato modificato ma è lo Stato, mostralo comunque
        logEntry.append($('<div>').html(`${fieldName}: ${currentDisplay}`));
      }
    } else {
      // Per altri campi non modificati, mostra solo il valore attuale in verde
      logEntry.append($('<div>').html(`${fieldName}: <span class="text-success">${currentValue || 'Non disponibile'}</span>`));
    }
  }



  function trovaSpecificoGantt(idGantt,ganttMultipliList){
      let ganttTrovato;
      if (ganttMultipliList != null) {
        ganttMultipliList.forEach((item) => {
          if (item.ganttDTO.id == idGantt) {
            ganttTrovato = item;
          }
        });
      }
      return ganttTrovato;
  }


function cercaGruppiAssociatiAlGantt(ganttCorrente){
           spinnerShowOn();
           $.ajax({
             type: "POST",
             url: CONTEXT_PATH + "/gruppoDiLavoro/cercaGruppiByGanttId",
             data: {
               "idGantt": ganttCorrente.ganttDTO.id,
             },
             success: function(response) {
             // spinnerShowOff();
               gestisciCercaGruppiAssociatiAlGantt(ganttCorrente, response);
             },
             error: function(xhr, ajaxOptions, thrownError) {
               spinnerShowOff();
               $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
              }
           });
}


function gestisciCercaGruppiAssociatiAlGantt(ganttCorrente,response){
  if(response.result == true){
   let gruppiAssociatiAlGanttEstratti = response.gruppiAssociatiAlGantt;
       if (gruppiAssociatiAlGantt != null) {
         let gruppiUnici = gruppiAssociatiAlGantt.filter(
           (g, index, self) =>
             index === self.findIndex(
               t => t.id === g.id && t.nome === g.nome
             )
         );
       }
   gruppiAssociatiAlGantt = gruppiAssociatiAlGanttEstratti;
   apriModaleDettaglioGantt(gruppiAssociatiAlGantt, statiGantt, ganttCorrente);
  }
  return gruppiAssociatiAlGantt;
}


function apriModaleDettaglioGantt(gruppiAssociatiAlGantt, statiGantt, gantt){
     spinnerShowOn();
     let dataInizio = gantt.ganttDTO.dataInizio != null ? gantt.ganttDTO.dataInizio.substring(8, 10) + "/" + gantt.ganttDTO.dataInizio.substring(5, 7) + "/" + gantt.ganttDTO.dataInizio.substring(0, 4) + " " + gantt.ganttDTO.dataInizio.substring(11, 13) + ":" + gantt.ganttDTO.dataInizio.substring(14, 16) : "";
     let dataFine = gantt.ganttDTO.dataFine != null ? gantt.ganttDTO.dataFine.substring(8, 10) + "/" + gantt.ganttDTO.dataFine.substring(5, 7) + "/" + gantt.ganttDTO.dataFine.substring(0, 4) + " " + gantt.ganttDTO.dataFine.substring(11, 13) + ":" + gantt.ganttDTO.dataFine.substring(14, 16) : "";

     /* check verifica date festive (per farle apparire in rosso nella modale di dettaglio attivita) */
     impostaColoreDataInizioDataFineGantt(dataInizio, dataFine);

     spinnerShowOff();
     setModalDettaglioGantt(gantt, dataInizio, dataFine, gruppiAssociatiAlGantt, statiGantt);
}




function impostaColoreDataInizioDataFineGantt(dataInizio, dataFine){
   let flagDataInizioFestiva =  checkDataFestiva(dataInizio);
   let flagDataFineFestiva =  checkDataFestiva(dataFine);
   if(flagDataInizioFestiva)
     document.getElementById("spanDataInizio").style.color = "red";
   else
     document.getElementById("spanDataInizio").style.color = "black";

   if(flagDataFineFestiva)
     document.getElementById("spanDataFine").style.color = "red";
   else
     document.getElementById("spanDataFine").style.color = "black";
}



/* MODAL DETTAGLIO ATTIVITA - METODI - INIZIO */
function setModalDettaglioGantt(gantt, dataInizio, dataFine, gruppiAssociatiAlGantt, statiGantt) {
  $("#modalDettaglioGantt #spanNomeGantt").html(gantt.nome);
  $("#modalDettaglioGantt #spanDataInizio").html(dataInizio);
  $("#modalDettaglioGantt #spanDataFine").html(dataFine);

  let statoCorrente = statiGantt.find(stato => stato.id === gantt.ganttDTO.stato.id);
  $("#modalDettaglioGantt #spanStatoGantt").html(statoCorrente.descrizione);

    if (gruppiAssociatiAlGantt != null) {
      let gruppiUnici = gruppiAssociatiAlGantt.filter(
        (g, index, self) =>
          index === self.findIndex(
            t => t.id === g.id && t.nome === g.nome
          )
      );

      $("#modalDettaglioGantt #spanGruppoGantt").html(
        gruppiUnici.map(g => g.nome).join(", ") || "-"
      );
    }

  $("#modalDettaglioGantt #spanVisibileGantt").html(gantt.ganttDTO.visibile ? "Si" : "No");

  $("#modalDettaglioGantt #spanPrioritaGantt").html(gantt.ganttDTO.priorita?.descrizione || "-");
  $("#modalDettaglioGantt #spanDirezioneGantt").html(gantt.ganttDTO.direzione?.descrizione || "-");

  $("#modalDettaglioGantt #spanDataPubblicazione").html(formattaData(gantt.ganttDTO.dataPubblicazione));
  $("#modalDettaglioGantt #spanDataTest").html(formattaData(gantt.ganttDTO.dataTest));
  $("#modalDettaglioGantt #spanDataProduzione").html(formattaData(gantt.ganttDTO.dataProduzione));

  $("#modalDettaglioGantt #spanApplicazioniGantt").html(gantt.ganttDTO.applicazioniList?.map(app => app.nomeApplicazione).join(", ") || "-");

  $("#modalDettaglioGantt #spanReferentiGantt").html(gantt.referentiDTOList?.map(ref => `${ref.nome} ${ref.cognome}`).join(", ") || "-");

  $("#modalDettaglioGantt #spanAutoreGantt").html(gantt.ganttDTO.utente || "-");

  $("#modalDettaglioGantt").modal();
}


function formattaData(data) {
  return data ? data.substring(8, 10) + "/" + data.substring(5, 7) + "/" + data.substring(0, 4) : "-";
}


function vaiAlGraficoGanttSpecifico(ganttSelezionato){
   if(ganttSelezionato != null &&
   (ganttSelezionato.ganttDTO.stato.descrizione == "APPROVATO") || (ganttSelezionato.ganttDTO.stato.descrizione == "INSERITO")){
     let ganttDaNavigare = ganttSelezionato.ganttDTO;
     sessionStorage.setItem("ganttSelezionato", JSON.stringify(ganttDaNavigare));
             window.location.href = CONTEXT_PATH + "/visualizzaGantt/visualizzaGantt.html?data=ganttSelezionato";
   }else if(ganttSelezionato != null &&
           (ganttSelezionato.ganttDTO.stato.descrizione == "BOZZA" || ganttSelezionato.ganttDTO.stato.descrizione == "DA APPROVARE")){
             $("#modalGenericGanttSupervisor #messaggio").text("Non puoi visualizzare il Gantt se non è ancora stato approvato");
             $("#modalGenericGanttSupervisor").modal();
   }
}


function resetModificaGanttModal(){
       $("#checkboxAttivitaEstemporanea").prop('checked', false);
       $("#nomeGanttModal").val("");
       $("#dataPubblicazioneGanttModal").val("");
       $("#dataTestGanttModal").val("");
       $("#dataProduzioneGanttModal").val("");
       $("#listaComponentiPerGruppo").html("");
       $("#listaComponentiPerGruppo").html("");
       $("#listaAttivita").html("");
       listaAttivitaGanttDaSalvare = [];
       $("#listaGruppi").html("");
       listaGruppiGanttDaSalvare = [];
       applicazioniGanttSelezionate = [];
       $("#listaApplicazioni").html("");
       referentiGanttList = [];
       referentiGanttSelezionati = [];
       $("#listaReferenti").html("");

       $("#divElencoFile").html("");


       // Resetto l’input per permettere il ri-upload dello stesso file
       document.querySelector("#btnCaricaFileExcelAllegato").value = "";


       $('#modificaGanttModal #idSelectStatoGanttModal').val("0").trigger('change');

       $('#modificaGanttModal #idSelectPrioritaGantt').val("0").trigger('change');

       $('#modificaGanttModal #idSelectDirezioneGantt').val("0").trigger('change');
}



function apriModaleModificaGantt(ganttDaModificare){
       let classeTesto = "";
       let testoBadge = "";
      if (ganttDaModificare != null) {
           if(ganttDaModificare != null && ganttDaModificare.ganttDTO != null){
              statoGanttPrecedente = ganttDaModificare.ganttDTO.stato.descrizione;
           }
           valorizzaSerieDiCampiSuGanttDaModificare(ganttDaModificare);

           valorizzaSelectStatoGanttSuGanttDaModificare(ganttDaModificare, statiGantt);

           // Popola Applicazioni
           popolaApplicazioniGantt(ganttDaModificare.applicazioniDTOList, applicazioniGanttSelezionate);
           // Popola Gruppi
           let gruppi = ganttDaModificare.gruppiDTOList || [];
           let coniGantt = ganttDaModificare.coniGanttDTOList || [];
           listaGruppiGanttDaSalvare = [];

           popolaGruppiGantt(gruppi, coniGantt, gruppiSupervisorList);

           // Popola Attività (se serve, in apposita funzione)
           popolaListaAttivita(ganttDaModificare, listaAttivitaGanttDaSalvare);

           // Mostra modale
           $("#modificaGanttModal").modal("show");
      } else {
            $("#modalGenericGanttSupervisor #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGanttSupervisor").modal();
      }
}


function valorizzaSerieDiCampiSuGanttDaModificare(ganttDaModificare){
       $("#modificaGanttModal #nomeGanttModal").val(ganttDaModificare.ganttDTO.nome);
       $("#modificaGanttModal #dataPubblicazioneGanttModal").val(ganttDaModificare.ganttDTO.dataPubblicazione?.substring(0, 10));
       $("#modificaGanttModal #dataTestGanttModal").val(ganttDaModificare.ganttDTO.dataTest?.substring(0, 10));
       $("#modificaGanttModal #dataProduzioneGanttModal").val(ganttDaModificare.ganttDTO.dataProduzione?.substring(0, 10));

       if(ganttDaModificare.ganttDTO.stato != null){
         $("#modificaGanttModal #idSelectStatoGanttModal").val(ganttDaModificare.ganttDTO.stato.id);
       }
       if(ganttDaModificare.ganttDTO.priorita != null){
         $("#modificaGanttModal #idSelectPrioritaGantt").val(ganttDaModificare.ganttDTO.priorita.id);
       }
       if(ganttDaModificare.ganttDTO.direzione != null){
         $("#modificaGanttModal #idSelectDirezioneGantt").val(ganttDaModificare.ganttDTO.direzione.id);
       }
}


function valorizzaSelectStatoGanttSuGanttDaModificare(ganttDaModificare, statiGantt){
      let selectElement = document.getElementById("idSelectStatoGanttModal");
      if(selectElement != null){
         selectElement.innerHTML = ""; // Pulisce tutte le opzioni esistenti
           if (statiGantt != null) {
               // Aggiunge l'opzione iniziale disabilitata
               const optionDefault = document.createElement("option");
               optionDefault.value = "0";
               optionDefault.textContent = "Seleziona Stato";
               selectElement.appendChild(optionDefault);
               // Aggiungi tutte le altre opzioni dalla lista statiGantt
               if(ganttDaModificare.ganttDTO.stato.descrizione == "BOZZA"){
                   statiGantt.forEach(function(stato) {
                       if(stato.descrizione.toUpperCase() == "BOZZA" || stato.descrizione.toUpperCase() == "DA APPROVARE"){
                        let option = new Option(stato.descrizione.toUpperCase(), stato.id);
                        selectElement.appendChild(option);
                       }
                   });
               } else{
                   statiGantt.forEach(function(stato) {
                        let option = new Option(stato.descrizione.toUpperCase(), stato.id);
                        selectElement.appendChild(option);
                   });
               }
               if (ganttDaModificare.ganttDTO.stato != null) {
                   $("#idSelectStatoGanttModal").val(ganttDaModificare.ganttDTO.stato.id).change();
               }
           }
       }
       return selectElement;
}


function popolaApplicazioniGantt(applicazioniList, applicazioniGanttSelezionate) {
    if (!Array.isArray(applicazioniList) || applicazioniList.length === 0) {
        $('#listaApplicazioni').html('<div class="text-muted">Nessuna applicazione associata.</div>');
        return;
    }

    // svuota l’array passato senza riassegnarlo
    applicazioniGanttSelezionate.length = 0;

    let html = '';
    applicazioniList.forEach(app => {
         applicazioniGanttSelezionate.push(app);
         html = `
         <div class="rowApplicazione border rounded mb-3 p-3" style="background-color: #E0FFFF;" data-id-app="${app.codiceCatalogoEsteso}">

            <div class="text-center mb-3">
              <span class="badge rounded-pill bg-success text-white px-4 py-2" style="font-size: 1.2rem;">
                ${app.nomeApplicazione || '-'}
              </span>
            </div>
            <div><strong><span class="fw-bold text-primary">Descrizione:</span> </strong> ${app.descrizioneApplicazione || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Codice Catalogo Esteso:</span> </strong> ${app.codiceCatalogoEsteso || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Codice Macro Area:</span> </strong> ${app.codiceMacroArea || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Nome Macro Area:</span> </strong> ${app.nomeMacroArea || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Codice Area Funzionale:</span> </strong> ${app.codiceAreaFunzionale || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Nome Area Funzionale:</span> </strong> ${app.nomeAreaFunzionale || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Codice Area Applicativa:</span> </strong> ${app.codiceAreaApplicativa || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Nome Area Applicativa:</span> </strong> ${app.nomeAreaApplicativa || '-'}</div>

            <div class="text-center mt-3">
              <button class="btn btn-danger btn-sm btnEliminaApplicazione" data-id="${app.codiceCatalogoEsteso}">
                Rimuovi
              </button>
            </div>
         </div>
        `;
    });

    $('#listaApplicazioni').html(html);
}


function popolaGruppiGantt(gruppiDTOList, coniGanttDTOList, gruppiListEstratti) {
  $("#modificaGanttModal #listaGruppi").html(""); // pulisci div

  if (!gruppiDTOList || gruppiDTOList.length === 0) {
    $("#modificaGanttModal #listaGruppi").html("<p class='text-muted'>Nessun gruppo selezionato.</p>");
    return;
  }

  // ⚠️ Svuoto la lista globale che contiene i gruppi da sal
   listaGruppiGanttDaSalvare = [];

  gruppiDTOList.forEach(function (gruppoDTO, idx) {
    let gruppoCompleto = gruppiListEstratti.find(g => g.gruppoDTO.id === gruppoDTO.id);
    if (!gruppoCompleto) return;

    if (gruppoCompleto && Array.isArray(gruppoCompleto.referenteDTOList)) {
        gruppoCompleto.referenteDTOList.forEach(ref => {
            if (!referentiGanttSelezionati.some(r => r.id === ref.id)) {
                referentiGanttSelezionati.push(ref);
            }
        });
    }
    const coni = coniGanttDTOList.find(c => c.gruppoId === gruppoDTO.id);
    const modificabile = coni && coni.modificabile === true;
    const visualizzabile = coni && coni.visibile === true;

    // ✅ Popola la lista da salvare
    listaGruppiGanttDaSalvare.push({
      id: gruppoCompleto.gruppoDTO.id,
      nome: gruppoCompleto.gruppoDTO.nome,
      mail: gruppoCompleto.gruppoDTO.mail,
      modificabile: modificabile,
      visualizzabile: visualizzabile
    });

    // Genera HTML come nella creazione
    const badgeClass = modificabile ? "badge-primary" : "badge-secondary";
    const badgeText = modificabile
      ? "Visualizza e Modifica le attività del Gantt"
      : "Visualizza soltanto le attività del Gantt";

    let html = `
      <div class="rowGruppo border rounded p-3 mb-3" data-id-gruppo="${gruppoCompleto.gruppoDTO.id}">
        <div class="text-primary font-weight-bold mb-2" style="font-size: 1.1rem;">${gruppoCompleto.gruppoDTO.nome || ''}</div>
        <div class="text-danger fw-bold mb-2"><strong>${gruppoCompleto.gruppoDTO.mail || '-'}</strong></div>
        <div class="badge ${badgeClass} mb-2">${badgeText}</div>

        <div class="mb-2">
          <strong>ELENCO COMPONENTI:</strong><br/>
          ${Array.isArray(gruppoCompleto.componenteDTOList) && gruppoCompleto.componenteDTOList.length > 0
            ? gruppoCompleto.componenteDTOList.map(comp => `
              <div class="ml-2">- ${comp.nome || ''} ${comp.cognome || ''} (${comp.codiceFiscale || '-'})</div>
            `).join('')
            : '<div class="ml-2 text-muted">Nessun componente</div>'
          }
        </div>

        <hr class="my-2" style="border-top: 1px solid #ccc;" />

        <div class="mb-3">
          <strong>ELENCO REFERENTI:</strong><br/>
          ${Array.isArray(gruppoCompleto.referenteDTOList) && gruppoCompleto.referenteDTOList.length > 0
            ? gruppoCompleto.referenteDTOList.map(ref => `
              <div class="ml-2">- ${ref.nome || ''} ${ref.cognome || ''} (${ref.codiceFiscale || '-'})</div>
            `).join('')
            : '<div class="ml-2 text-muted">Nessun referente</div>'
          }
        </div>

        <div class="d-flex justify-content-end gap-2">
          <button class="btn btn-secondary btn-sm me-2 btnModificaGruppoGantt" data-index="${idx}">Modifica</button> &nbsp
          <button class="btn btn-danger btn-sm btnEliminaGruppo" data-id-gruppo="${gruppoCompleto.gruppoDTO.id}">Rimuovi</button>
        </div>
      </div>
    `;

    $("#modificaGanttModal #listaGruppi").append(html);
  });

  // Se ti serve come variabile globale, puoi fare:
  // window.listaGruppiGanttDaSalvare = listaGruppiGanttDaSalvare;

  console.log("GRUPPI DA SALVARE", listaGruppiGanttDaSalvare);
}


function popolaListaAttivita(ganttEstratto, listaAttivitaGanttDaSalvare){
     // svuota l’array passato senza riassegnarlo
     listaAttivitaGanttDaSalvare.length = 0;

     if (ganttEstratto.attivitaDTOList) {
          ganttEstratto.attivitaDTOList.forEach((attivita, index) => {
           listaAttivitaGanttDaSalvare.push(attivita);
           aggiungiNuovaAttivitaInListaDinamica(attivita);
          });
     }
}


function aggiungiNuovaAttivitaInListaDinamica(attivita) {
  /* Per ogni riga che rappresenta l'attività da inserire nella lista
     (setto l'indice che serve ad agganciare la riga con il pulsante btnModificaAttivitaGant) per poter eventualmente modificare l'attivita */
  let nuovaRiga = `
   <div class="rowAttivita border rounded p-3 mb-3" index-attivita="${attivita.id}">
      <div class="text-primary font-weight-bold mb-2" style="word-break: break-word; font-size: 1.1rem;">
        ${attivita.titolo}
      </div>
      <div class="d-flex justify-content-between align-items-center">
        <small>Inizio: ${attivita.dataInizio}, Fine: ${attivita.dataFine}</small>
        <div class="d-flex flex-nowrap">
         <button class="btn btn-secondary btn-sm me-4 btnModificaAttivitaGantt" index-attivita="${attivita.id}">Modifica</button> &nbsp
         <button class="btn btn-danger btn-sm btnEliminaAttivita" data-id="${attivita.id}">Rimuovi</button>
        </div>
      </div>
   </div>
  `; // ${index} --> coincide con l'ultimo elemento della lista (in cui viene inserita la nuova attivita)

  $("#listaAttivita").append(nuovaRiga);
}



if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {inizializzaVariabiliComuni, apriPopupSelezionaMese, apriPopupSelezionaAnno,
                      creaStrutturaPagina, getDivData, creaListaPrimiGiorniMeseSuccessivo, creaListaTuttiGiorniMeseCorrente,
                      creaListaUltimiGiorniMesePrecedente, settaggioGiorniDelCalendario, renderCalendar, getDataSelected,
                      getDataBadge, cambioData, vaiAlMesePrecedente, vaiAlMeseSuccessivo, gestisciNumeroAttivitaPerGiorno,
                      numeroAttivitaPerGiorno, getDivSelezionareUnGiorno, getAttivitaCardList, selezionaAttivitaDelGiornoDalCalendario,
                      selezionaMeseDaPopover, selezionaAnnoDaPopover, apriPopoverSuMeseCorrente, apriPopoverSuAnnoCorrente,
                      resettaCampiModaleEstrazioneAttivita, cliccaTastoEstraiDaModale, confermaEstrazioneAttivita,
                      gestisciEventiClickSuiPulsanti, inizializzaPagina,trovaNomeGanttPerFileScadenze, generaDescrizionePerTipoOrdinamento,
                      gestisciChiamataEstraiAttivita,estraiAttivita, gestisciEstraiGanttPerInputDiSelezione, estraiGanttPerInputDiSelezione};
}
