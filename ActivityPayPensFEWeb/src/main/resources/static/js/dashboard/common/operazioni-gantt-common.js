window.GanttCommon = window.GanttCommon || {};

GanttCommon.tipoStatoGanttList = [];

GanttCommon.listaGanttPerTipoUtente = [];

/* ----------------------  ESTRAZIONE DEGLI STATI DEI GANTT ---------------------- */

function estraiTuttiGliStatiDelGantt(tipoUtente) {
   return new Promise(function(resolve, reject){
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
          GanttCommon.tipoStatoGanttList = response.statiGantt;
          gestisciEstraiTuttiGliStatiDelGantt(response, tipoUtente);
          resolve(response);
        },
        error: function(xhr, ajaxOptions, thrownError) {
          spinnerShowOff();
          if(tipoUtente == "user"){
             $("#modalGenericGanttUser #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericGanttUser").modal();
          } else if(tipoUtente == "supervisor"){
             $("#modalGenericGanttSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericGanttSupervisor").modal();
          } else if(tipoUtente == "admin"){
             $("#modalGenericGanttAdmin #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericGanttAdmin").modal();
           }
           reject(xhr);
        }
      });

   });  // chiudo la promise
}


function gestisciEstraiTuttiGliStatiDelGantt(response, tipoUtente){
   let select;
   if(tipoUtente == "user"){
       select = document.getElementById("selectStatoGanttUser");
   }else if(tipoUtente == "supervisor"){
        select = document.getElementById("selectStatoGanttSupervisor");
   }else if(tipoUtente == "admin"){
        select = document.getElementById("selectStatoGanttAdmin");
   }

   select.innerHTML = "";

   // ✅ option di default DA SISTEMARE
   select.appendChild(new Option("TUTTI GLI STATI", ""));

   if (response.result == true) {
        statiGantt = response.statiGantt;
          if(statiGantt != null){
                statiGantt.forEach(statoGantt => {
                        select.appendChild(
                            new Option(statoGantt.descrizione.toUpperCase(), statoGantt.id)
                        );
                });
          }
   } else {
          if(tipoUtente == "user"){
             $("#modalGenericGanttUser #messaggio").text("Si e' verificato un errore: " + response.descrizioneErrore);
             $("#modalGenericGanttUser").modal();
          } else if(tipoUtente == "supervisor"){
             $("#modalGenericGanttSupervisor #messaggio").text("Si e' verificato un errore: " + response.descrizioneErrore);
             $("#modalGenericGanttSupervisor").modal();
          } else if(tipoUtente == "admin"){
             $("#modalGenericGanttAdmin #messaggio").text("Si e' verificato un errore: " + response.descrizioneErrore);
             $("#modalGenericGanttAdmin").modal();
           }
   }
}


function cercaGanttPerTipoUtenteByIdGantt(tipoUtente, listaIdGanttUnivoci){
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
                    gestisciCercaGanttPerTipoUtenteByIdGantt(response);
                    resolve(response);
          },
          error: function(xhr, ajaxOptions, thrownError) {
            spinnerShowOff();
          if(tipoUtente == "user"){
             $("#modalGenericGanttUser #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericGanttUser").modal();
          } else if(tipoUtente == "supervisor"){
             $("#modalGenericGanttSupervisor #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericGanttSupervisor").modal();
          } else if(tipoUtente == "admin"){
             $("#modalGenericGanttAdmin #messaggio").text("Si e' verificato un errore: " + xhr.status);
             $("#modalGenericGanttAdmin").modal();
           }
            reject(xhr);
          }
      });

  });
}


function gestisciCercaGanttPerTipoUtenteByIdGantt(response){
    let option = "";
    if (response.result == true) {
     GanttCommon.listaGanttPerTipoUtente = response.ganttConContenutoList;
      /* Estratta la lista dei gantt (i loro nomi) servono per popolare la select del filtro di ricerca dei Gantt */
     //  popolaSelectNomeGanttSupervisor();
    } else {
          if(tipoUtente == "user"){
             $("#modalGenericGanttUser #messaggio").text("Si e' verificato un errore: " + response.descrizioneErrore);
             $("#modalGenericGanttUser").modal();
          } else if(tipoUtente == "supervisor"){
             $("#modalGenericGanttSupervisor #messaggio").text("Si e' verificato un errore: " + response.descrizioneErrore);
             $("#modalGenericGanttSupervisor").modal();
          } else if(tipoUtente == "admin"){
             $("#modalGenericGanttAdmin #messaggio").text("Si e' verificato un errore: " + response.descrizioneErrore);
             $("#modalGenericGanttAdmin").modal();
           }
    }
}
