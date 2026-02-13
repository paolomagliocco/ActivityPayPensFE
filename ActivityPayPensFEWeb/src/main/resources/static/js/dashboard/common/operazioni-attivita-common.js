window.AttivitaCommon = window.AttivitaCommon || {};

AttivitaCommon.tipoStatoAttivitaList = [];


AttivitaCommon.attivitaListAdmin = [];


AttivitaCommon.idUnivociGanttList = [];


/* ----------------------  ESTRAZIONE DEGLI STATI DELLE ATTIVITA ---------------------- */

function estraiTuttiGliStatiAttivita(tipoUtente){
  return new Promise(function(resolve, reject){
      spinnerShowOn();
      $.ajax({
        type: "POST",
        url: CONTEXT_PATH + "/attivita/estraiTuttiGliStatiAttivita",
        data: {
          "paginaCorrente": 1,
          "numeroElementiPerPagina": 25
        },
        success: function(response) {
          spinnerShowOff();
          AttivitaCommon.tipoStatoAttivitaList = response.tipoStatoAttivitaList;
          gestisciEstraiTuttiGliStatiDelleAttivita(response, tipoUtente);
          resolve(response);
        },
        error: function(xhr, ajaxOptions, thrownError) {
          spinnerShowOff();
          if(tipoUtente == "user"){
             $("#modalGenericAttivitaUser #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericAttivita").modal();
          } else if(tipoUtente == "supervisor"){
             $("#modalGenericAttivitaSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericAttivitaSupervisor").modal();
          } else if(tipoUtente == "admin"){
             $("#modalGenericAttivitaAdmin #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericAttivitaAdmin").modal();
           }
           reject(xhr);
        }
      });

  }); // chiudo la promise
}

function gestisciEstraiTuttiGliStatiDelleAttivita(response, tipoUtente){
   let select;
   if(tipoUtente == "user"){
       select = document.getElementById("selectStatoAttivitaUser");
   }else if(tipoUtente == "supervisor"){
        select = document.getElementById("selectStatoAttivitaSupervisor");
   }else if(tipoUtente == "admin"){
        select = document.getElementById("selectStatoAttivitaAdmin");
   }

    select.innerHTML = "";

    // ✅ option di default
    select.appendChild(new Option("TUTTI GLI STATI", ""));

    if (response.result === true && Array.isArray(response.tipoStatoAttivitaList)) {
        response.tipoStatoAttivitaList.forEach(statoAttivita => {
            select.appendChild(
                new Option(statoAttivita.descrizione.toUpperCase(), statoAttivita.id)
            );
        });
    }
}




/* ----------------------  ESTRAZIONE DELLE ATTIVITA PER UTENTE ADMIN ---------------------- */



function cercaGanttPerTipoUtenteByIdGantt(listaIdGanttUnivoci){
return new Promise(function(resolve, reject){
    spinnerShowOn();
      $.ajax({
          type: "POST",
          url: CONTEXT_PATH + "/dashboard/cercaGanttPerTipoUtenteByIdGantt",
          data: {
              "listaGanttId": JSON.stringify(listaIdGanttUnivoci)
          },
          success: function(response) {
                    spinnerShowOff();
                    AttivitaCommon.attivitaListAdmin = response.attivitaList;
                    gestisciCercaGanttPerTipoUtenteByIdGantt(response);
          },
          error: function(xhr, ajaxOptions, thrownError) {
            spinnerShowOff();
            $("#modalGenericSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
            $("#modalGenericSupervisor").modal();
          }
      });
    });
}


function cercaTutteAttivitaLegateAlTipoUtente(tipoUtente){
  return new Promise(function(resolve, reject){
      spinnerShowOn();
      $.ajax({
        type: "POST",
        url: CONTEXT_PATH + "/dashboard/cercaTutteAttivitaLegateAlTipoUtente",
        success: function(response) {
          spinnerShowOff();
          AttivitaCommon.attivitaListAdmin = response.attivitaList;
          gestisciCercaTutteAttivitaLegateAlTipoUtente(response, tipoUtente);
          resolve(response);
        },
        error: function(xhr, ajaxOptions, thrownError) {
          spinnerShowOff();
          if(tipoUtente == "user"){
             $("#modalGenericAttivitaUser #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericAttivitaUser").modal();
          } else if(tipoUtente == "supervisor"){
             $("#modalGenericAttivitaSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericAttivitaSupervisor").modal();
          } else if(tipoUtente == "admin"){
             $("#modalGenericAttivitaAdmin #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericAttivitaAdmin").modal();
           }
           reject(xhr);
        }
      });

  }); // chiudo la promise
}


function gestisciCercaTutteAttivitaLegateAlTipoUtente(response,tipoUtente){
    let option = "";
    if (response.result == true && tipoUtente == "admin") {
       // non fare nulla
    } else if (response.result == true && tipoUtente == "user") {
        // fai qualcosa
    } else if (response.result == true && tipoUtente == "supervisor") {
        // fai qualcos'altro
    }
    if (response.result == false){
          if(tipoUtente == "user"){
             $("#modalGenericAttivitaUser #messaggio").text("Si e' verificato un errore: " + response.descrizioneErrore);
             $("#modalGenericAttivitaUser").modal();
          } else if(tipoUtente == "supervisor"){
             $("#modalGenericAttivitaSupervisor #messaggio").text("Si e' verificato un errore: " + response.descrizioneErrore);
             $("#modalGenericAttivitaSupervisor").modal();
          } else if(tipoUtente == "admin"){
             $("#modalGenericAttivitaAdmin #messaggio").text("Si e' verificato un errore: " + response.descrizioneErrore);
             $("#modalGenericAttivitaAdmin").modal();
           }
    }
}


function caricaIdGanttDaListaAttivita() {

    if (!Array.isArray(AttivitaCommon.attivitaListAdmin)) {
        return [];
    }

    const setIdGantt = new Set();

    AttivitaCommon.attivitaListAdmin.forEach(attivita => {
        if (attivita.idGantt != null) {
            setIdGantt.add(attivita.idGantt);
        }
    });

    const listaIdGanttUnivoci = Array.from(setIdGantt);
    AttivitaCommon.idUnivociGanttList = listaIdGanttUnivoci;
    console.log("ID Gantt univoci estratti:", listaIdGanttUnivoci);
}