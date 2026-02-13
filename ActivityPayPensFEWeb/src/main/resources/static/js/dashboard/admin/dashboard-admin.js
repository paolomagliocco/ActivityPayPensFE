 const globalObject = typeof window !== 'undefined' ? window : global;

let flagChiamateTerminate;


$(document).ready(async function() {

    try{
        effettuaTutteLeEstrazioniDeiDatiLegatiAlloUserAdmin();
      //  cercaTutteAttivitaLegateAlTipoUtente("admin");
      //  creaGraficiPerLaDashboardAdmin();
    }catch(error){
        console.log("Errore inizializzazione dashboard:", error);
    }

    gestisciEventiClick();
});



async function effettuaTutteLeEstrazioniDeiDatiLegatiAlloUserAdmin(){
     /*   await Promise.all([
            estraiTuttiGliStatiAttivita("admin"),
            estraiTuttiGliStatiDelGantt("admin"),
            cercaTutteAttivitaLegateAlTipoUtente("admin")
        ]); */
    const promise1 = estraiTuttiGliStatiAttivita("admin");
    const promise2 = estraiTuttiGliStatiDelGantt("admin");
    const promise3 = cercaTutteAttivitaLegateAlTipoUtente("admin");

    await promise3;
    /* Disegno il primo grafico a barre per le attivita */
    creaGraficoBarreConAttivitaListAdmin();

    /* Creo una lista di [idGantt] univoci dalla lista delle attività estratte */
    caricaIdGanttDaListaAttivita();

    /* Effettuo l estrazione dei gantt */
    let idGanttArray = AttivitaCommon.idUnivociGanttList;
     const promise4 = cercaGanttPerTipoUtenteByIdGantt("admin",idGanttArray);
     await promise4;
    /*Ottenuti i Gantt, posso creare il grafico a Ciambella */
     creaGraficoCiambellaDiGanttListAdmin();
}


function creaGraficiPerLaDashboardAdmin(){
 let x = 5;
  if(AttivitaCommon != null && AttivitaCommon.attivitaListAdmin != null){
          creaGraficoBarreConAttivitaListAdmin();
  }

}



function creaGraficoBarreConAttivitaListAdmin(){

    const lista = AttivitaCommon.attivitaListAdmin;

    if(!lista || lista.length === 0){
        console.log("Nessuna attività disponibile");
        return;
    }

    const annoCorrente = new Date().getFullYear();

    const mappaPrimoSemestre = {};
    const mappaSecondoSemestre = {};

    lista.forEach(att => {

        if(!att.dataInizio || !att.xtipoStatoAttivita){
            return;
        }

        const data = new Date(att.dataInizio);
        const anno = data.getFullYear();
        const mese = data.getMonth() + 1;

        if(anno !== annoCorrente){
            return;
        }

        const stato = att.xtipoStatoAttivita.descrizione;

        if(mese <= 6){
            mappaPrimoSemestre[stato] = (mappaPrimoSemestre[stato] || 0) + 1;
        } else {
            mappaSecondoSemestre[stato] = (mappaSecondoSemestre[stato] || 0) + 1;
        }

    });

    const stati = Array.from(
        new Set([
            ...Object.keys(mappaPrimoSemestre),
            ...Object.keys(mappaSecondoSemestre)
        ])
    );

    const datiPrimo = stati.map(stato => mappaPrimoSemestre[stato] || 0);
    const datiSecondo = stati.map(stato => mappaSecondoSemestre[stato] || 0);

    // 🔵 Calcolo max arrotondato a multipli di 20
    const maxValue = Math.max(...datiPrimo, ...datiSecondo, 0);
    const maxRounded = Math.ceil(maxValue / 20) * 20;

    // 🔵 Colori dinamici per stato
    function coloriPerStato(labels, dark){
        return labels.map(label => {

            const stato = label.toUpperCase().trim();

            if(stato === "INIZIATA"){
                return dark ? "rgba(245, 158, 11, 0.9)" : "rgba(251, 191, 36, 0.85)";
            }

            if(stato === "COMPLETATA" || stato === "COMPLETATE"){
                return dark ? "rgba(34, 197, 94, 0.9)" : "rgba(134, 239, 172, 0.85)";
            }

            // default blu
            return dark ? "rgba(30, 136, 229, 0.9)" : "rgba(38, 198, 218, 0.85)";
        });
    }

    const bgPrimo = coloriPerStato(stati, true);
    const bgSecondo = coloriPerStato(stati, false);

    const ctx = document.getElementById("graficoBarrePerAttivitaAdmin").getContext("2d");

    // 🔴 Distruggo grafico precedente se esiste
    if(window._chartBarreAdmin){
        window._chartBarreAdmin.destroy();
    }

    // 🔵 Plugin sfondo chiaro
    const backgroundPlugin = {
        id: 'customCanvasBackgroundColor',
        beforeDraw: (chart) => {
            const { ctx, width, height } = chart;
            ctx.save();
            ctx.globalCompositeOperation = 'destination-over';
            ctx.fillStyle = '#f4f7fb'; // sfondo chiaro elegante
            ctx.fillRect(0, 0, width, height);
            ctx.restore();
        }
    };

    if (window._chartBarreAdmin) {
        window._chartBarreAdmin.destroy();
    }

    window._chartBarreAdmin = new Chart(ctx, {

        type: "bar",

        data: {
            labels: stati,
            datasets: [
                {
                    label: `[Gennaio - Giugno] ${annoCorrente}`,
                    data: datiPrimo,
                    backgroundColor: bgPrimo,
                    borderRadius: 8,
                    borderSkipped: false,
                    categoryPercentage: 0.8,
                    barPercentage: 0.7
                },
                {
                    label: `[Luglio - Dicembre] ${annoCorrente}`,
                    data: datiSecondo,
                    backgroundColor: bgSecondo,
                    borderRadius: 8,
                    borderSkipped: false,
                    categoryPercentage: 0.8,
                    barPercentage: 0.7
                }
            ]
        },

        options: {

            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                mode: "nearest",
                axis: "y",
                intersect: true
            },

            hover: {
                mode: "nearest",
                intersect: true
            },

            onHover: (event, elements) => {
                const canvas = event.chart.canvas;
                canvas.style.cursor = elements.length ? "pointer" : "default";
            },

            animation: {
                duration: 1000,
                easing: "easeOutQuart"
            },

            plugins: {
                    legend: {
                        position: "bottom",
                        labels: {
                            font: {
                                size: 15,
                                weight: "bold"
                            },
                            padding: 20,

                            generateLabels: function(chart) {

                                const original = Chart.defaults.plugins.legend.labels.generateLabels(chart);

                                const extraLegend = [
                                    {
                                        text: "INIZIATA",
                                        fillStyle: "rgba(245, 158, 11, 0.9)",
                                        strokeStyle: "rgba(245, 158, 11, 1)",
                                        lineWidth: 0,
                                        hidden: false,
                                        index: 999
                                    },
                                    {
                                        text: "COMPLETATA",
                                        fillStyle: "rgba(34, 197, 94, 0.9)",
                                        strokeStyle: "rgba(34, 197, 94, 1)",
                                        lineWidth: 0,
                                        hidden: false,
                                        index: 998
                                    }
                                ];

                                return [...original, ...extraLegend];
                            }
                        }
                    },
                tooltip: {
                    backgroundColor: "#1f2937",
                    titleFont: { size: 14 },
                    bodyFont: { size: 14 },
                    padding: 12
                }
            },

            scales: {

                x: {
                    beginAtZero: true,
                    max: maxRounded,
                    title: {
                        display: true,
                        text: "Numero di attività",
                        padding: { top: 25 },
                        font: {
                            size: 16,
                            weight: "bold"
                        }
                    },
                    ticks: {
                        stepSize: 20,
                        autoSkip: false,
                        precision: 0,
                        font: {
                            size: 14,
                            weight: "600"
                        },
                        color: "#374151"
                    },
                    grid: {
                        color: "rgba(0,0,0,0.12)",
                        lineWidth: 1.2
                    },
                    border: {
                        display: true,
                        color: "#9ca3af",
                        width: 2
                    }
                },

                y: {
                    title: {
                        display: true,
                        text: "Stato delle attività",
                        padding: { bottom: 25 },
                        font: {
                            size: 16,
                            weight: "bold"
                        }
                    },
                    ticks: {
                        font: {
                            size: 14,
                            weight: "600"
                        },
                        color: "#374151"
                    },
                    grid: {
                        display: false
                    },
                    border: {
                        display: true,
                        color: "#9ca3af",
                        width: 2
                    }
                }
            }
        },

        plugins: [backgroundPlugin]

    });

}



function creaGraficoCiambellaDiGanttListAdmin(){

    const listaGantt = GanttCommon.listaGanttPerTipoUtente;

    if(!listaGantt || listaGantt.length === 0){
        console.log("Nessun gantt disponibile");
        return;
    }

    // 🔵 Raggruppo per stato
    const mappaStati = {};

    listaGantt.forEach(item => {
        if(item.ganttDTO && item.ganttDTO.stato){
            const stato = item.ganttDTO.stato.descrizione.toUpperCase();
            mappaStati[stato] = (mappaStati[stato] || 0) + 1;
        }
    });

    const labels = Object.keys(mappaStati);
    const dati = Object.values(mappaStati);

    // 🎨 Colori dinamici
    const colori = labels.map(stato => {

        if(stato.includes("APPROVATO"))
            return "rgba(34,197,94,0.85)";   // verde

        if(stato.includes("APPROVARE"))
            return "rgba(245,158,11,0.85)";  // arancio

        if(stato.includes("ERRORE"))
            return "rgba(239,68,68,0.85)";   // rosso

        return "rgba(59,130,246,0.85)";      // blu default
    });

    const ctx = document
        .getElementById("graficoCiambellaDeiGanttAdmin")
        .getContext("2d");

    // 🔴 Distruggo grafico precedente
    if(window._chartCiambellaAdmin){
        window._chartCiambellaAdmin.destroy();
    }

    // 🔵 Plugin sfondo
    const backgroundPlugin = {
        id: 'customCanvasBackgroundColor',
        beforeDraw: (chart) => {
            const { ctx, width, height } = chart;
            ctx.save();
            ctx.globalCompositeOperation = 'destination-over';
            ctx.fillStyle = '#f4f7fb';
            ctx.fillRect(0, 0, width, height);
            ctx.restore();
        }
    };

    window._chartCiambellaAdmin = new Chart(ctx, {

        type: "doughnut",

        data: {
            labels: labels,
            datasets: [{
                data: dati,
                backgroundColor: colori,
                borderWidth: 2,
                borderColor: "#ffffff",
                hoverOffset: 15
            }]
        },

        options: {

            responsive: true,
            maintainAspectRatio: false,

            cutout: "55%",   // spessore ciambella

            interaction: {
                mode: "nearest",
                intersect: true
            },

            onHover: (event, elements) => {
                const canvas = event.chart.canvas;
                canvas.style.cursor = elements.length ? "pointer" : "default";
            },

            plugins: {

                legend: {
                    position: "bottom",
                    labels: {
                        font: {
                            size: 15,
                            weight: "bold"
                        },
                        padding: 20
                    }
                },

                tooltip: {
                    backgroundColor: "#1f2937",
                    titleFont: { size: 14 },
                    bodyFont: { size: 14 },
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a,b)=>a+b,0);
                            const value = context.raw;
                            const percentage = ((value/total)*100).toFixed(1);
                            return `${context.label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            },

            animation: {
                duration: 1200,
                easing: "easeOutQuart"
            }
        },

        plugins: [backgroundPlugin]

    });

}


function gestisciEventiClick(){

    /* ------- Eventi click sui pulsanti che effettuano le operazioni sulle Attività -------  */

    $(document).on('click', '#btnCercaAttivitaAdmin', function () {
     //   inizializzaMappaGantt();
     //   inizializzaMappaGruppi();
     //   resetPaginazioniSupervisor();
        mostraSezioneCercaAttivitaAdmin();
    });


    /* ------- Eventi click sui pulsanti che effettuano le operazioni sui Gantt -------  */

        $(document).on('click', '#btnCercaGanttAdmin', function () {
          //  resetPaginazioniSupervisor();
          //  paginaGanttCorrente = 1;
            mostraSezioneCercaGanttMultipliAdmin();
        });


    /* ------- Eventi click sui pulsanti che effettuano le operazioni sui Gruppi -------  */

    $(document).on('click', '#btnCercaGruppiAdmin', function () {
      //  resetPaginazioniSupervisor();
       // paginaGruppiCorrente = 1;
        mostraSezioneCercaGruppiDiLavoroAdmin();
    });


    /* ------- Eventi click sui pulsanti che effettuano le operazioni sul Calendario delle Scadenze -------  */

    $(document).on('click', '#btnCaricaCalendarAdmin', function () {
        mostraSezioneCaricaCalendarioScadenzeAdmin();
    });

}


function mostraSezioneCercaAttivitaAdmin() {

    // nascondo eventuali altre sezioni dashboard (se ne hai)
    $('#sezione-cerca-gantt-admin').addClass('d-none');
    $('#sezione-cerca-gruppi-admin').addClass('d-none');
    $('#sezione-controllo-scadenze-da-dashboard-admin').addClass('d-none');

    // mostro la sezione di ricerca attivita
    $('#sezione-cerca-attivita-admin').removeClass('d-none');

    // scroll automatico (opzionale ma consigliato)
    $('html, body').animate({
        scrollTop: $('#sezione-cerca-attivita-admin').offset().top
    }, 300);
}


function mostraSezioneCercaGanttMultipliAdmin() {

    // nascondo eventuali altre sezioni dashboard (se ne hai)

    $('#sezione-cerca-attivita-admin').addClass('d-none');
    $('#sezione-cerca-gruppi-admin').addClass('d-none');
    $('#sezione-controllo-scadenze-da-dashboard-admin').addClass('d-none');

    // mostro la sezione di ricerca gantt
    $('#sezione-cerca-gantt-admin').removeClass('d-none');

    // scroll automatico (opzionale ma consigliato)
    $('html, body').animate({
        scrollTop: $('#sezione-cerca-gantt-admin').offset().top
    }, 300);
}


function mostraSezioneCercaGruppiDiLavoroAdmin() {

    // nascondo eventuali altre sezioni dashboard (se ne hai)

    $('#sezione-cerca-attivita-admin').addClass('d-none');
    $('#sezione-cerca-gantt-admin').addClass('d-none');
    $('#sezione-controllo-scadenze-da-dashboard-admin').addClass('d-none');

    // mostro la sezione di ricerca gantt
    $('#sezione-cerca-gruppi-admin').removeClass('d-none');

    // scroll automatico (opzionale ma consigliato)
    $('html, body').animate({
        scrollTop: $('#sezione-cerca-gruppi-admin').offset().top
    }, 300);
}


function mostraSezioneCaricaCalendarioScadenzeAdmin() {

    // 🔒 Nascondo tutte le altre sezioni
    $('#sezione-cerca-attivita-admin').addClass('d-none');
    $('#sezione-cerca-gantt-admin').addClass('d-none');
    $('#sezione-cerca-gruppi-admin').addClass('d-none');

    // ✅ MOSTRO LA SEZIONE GIUSTA
    $('#sezione-controllo-scadenze-da-dashboard-admin').removeClass('d-none');

    /* Carico l input select che fa selezionare uno dei possibili Gantt che gestisce il Supervisor  */
   // popolaSelectGanttPerScadenze();

    // 📜 Scroll automatico
    $('html, body').animate({
        scrollTop: $('#sezione-controllo-scadenze-da-dashboard-admin').offset().top
    }, 300);

}