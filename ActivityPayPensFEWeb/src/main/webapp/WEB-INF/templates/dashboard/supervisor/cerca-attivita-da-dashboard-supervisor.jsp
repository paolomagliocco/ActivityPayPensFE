<style>

    .table thead.bg-primary th {
        color: #fff !important;
    }

  /* Colonna azioni */
  td.azioni {
    white-space: nowrap;
    text-align: center;
  }

  /* 🔥 SOLUZIONE DEFINITIVA Bootstrap Italia */
  td.azioni svg.icon {
    width: 40px;
    height: 40px;
  }

  .placeholder-icon {
    width: 40px;
    height: 40px;
    visibility: hidden;
  }

  /* Contenitore azioni: colonna centrata */
  .azioni-wrapper {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 6px;
  }

  /* Slot fisso per ogni icona */
  .azione-slot {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
  }

  /* Placeholder quando l’azione non è disponibile */
  .placeholder-icon {
      width: 40px;
      height: 40px;
  }

  /* Cursore */
  .cursorPointer {
      cursor: pointer;
  }

</style>


<div id="sezione-cerca-attivita-supervisor" class="mt-4 d-none">

  <div class="form-row" id="ricercaAttivitaSupervisor">
    <div class="col-md-12">
      <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">

        <div class="collapse-header" id="heading1-sc1">
          <button data-toggle="collapse" data-target="#collapse-cerca-attivita-supervisor"
                  aria-expanded="true" aria-controls="collapse-cerca-attivita-supervisor">
            Cerca le attivita dei gruppi che gestisci
          </button>
        </div>

        <div id="collapse-cerca-attivita-supervisor" class="collapse show" role="tabpanel">
          <div class="collapse-body">

            <!-- RIGA 1 -->
            <div class="form-row justify-content-center">
              <div class="form-group col-md-4 mt-5">
                <label class="font-weight-bold w-100 active" for="titoloAttivitaSupervisor">Titolo</label>
                <input type="text" id="titoloAttivitaSupervisor" class="form-control"
                       placeholder="Inserire Titolo">
              </div>

              <div class="form-group col-md-4 mt-5">
                <label class="font-weight-bold w-100 active" for="descrizioneAttivitaSupervisor">Descrizione</label>
                <input type="text" id="descrizioneAttivitaSupervisor" class="form-control"
                       placeholder="Inserire Descrizione">
              </div>
            </div>

            <!-- RIGA 2 -->
            <div class="form-row justify-content-center">
              <div class="form-group col-md-2" id="divDataInizio">
                <label class="font-weight-bold w-100 active" for="dataInizioSupervisor">Data Inizio</label>
                <input type="date" id="dataInizioSupervisor" name="dataInizio"
                       class="form-control">
              </div>

              <div class="form-group col-md-2" id="divDataFine">
                <label class="font-weight-bold w-100 active" for="dataFineSupervisor">Data Fine</label>
                <input type="date" id="dataFineSupervisor" name="dataFine"
                       class="form-control">
               </div>
                  <div class="form-group col-md-4">
                       <label class="font-weight-bold w-100 active">Stato Attivita</label>
                       <div class="select-wrapper">
                           <select id="selectStatoAttivitaSupervisor" class="form-control">
                           </select>
                       </div>
                  </div>
            </div>

            <!-- RIGA 3 -->
            <div class="form-row justify-content-center">
                  <div class="form-group col-md-4">
                       <label class="font-weight-bold w-100 active">Nome Gruppo</label>
                       <div class="select-wrapper">
                           <select id="selectNomeGruppoAttivitaSupervisor" class="form-control">
                           </select>
                       </div>
                  </div>
                  <div class="form-group col-md-4">
                       <label class="font-weight-bold w-100 active">Nome Gantt</label>
                       <div class="select-wrapper">
                           <select id="selectNomeGanttAttivitaSupervisor" class="form-control">
                           </select>
                       </div>
                  </div>
            </div>

            <!-- PULSANTI -->
            <div class="form-row">
              <div class="col-md-12 mt-5 text-center">
                <button type="button" id="btnResetAttivitaPerUtenteSupervisor" class="btn btn-outline-primary">Reset</button>
                <button type="button" id="btnCercaAttivitaPerUtenteSupervisor" class="btn btn-primary">Cerca</button>
              </div>
            </div>

            <!-- Elenco con tutte le attività da modificare -->
            <div id="attivitaSupervisor">

                <div id="divTableAttivitaSupervisor"></div>

                <div id= "attivitaSupervisorPaginazione" class="paginazioneSupervisor mt-3"></div>
            </div>


          </div>
        </div>
      </div>
    </div>
  </div>

</div>
