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


<div id="sezione-cerca-attivita-admin" class="mt-4 d-none">

  <div class="form-row" id="ricercaAttivitaAdmin">
    <div class="col-md-12">
      <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">

        <div class="collapse-header" id="heading1-sc1">
          <button data-toggle="collapse" data-target="#collapse-cerca-attivita-admin"
                  aria-expanded="true" aria-controls="collapse-cerca-attivita-admin">
            Cerca tutte le attivita
          </button>
        </div>

        <div id="collapse-cerca-attivita-admin" class="collapse show" role="tabpanel">
          <div class="collapse-body">

            <!-- RIGA 1 -->
            <div class="form-row justify-content-center">
              <div class="form-group col-md-4 mt-5">
                <label class="font-weight-bold w-100 active" for="titoloAttivitaAdmin">Titolo</label>
                <input type="text" id="titoloAttivitaAdmin" class="form-control"
                       placeholder="Inserire Titolo">
              </div>

              <div class="form-group col-md-4 mt-5">
                <label class="font-weight-bold w-100 active" for="descrizioneAttivitaAdmin">Descrizione</label>
                <input type="text" id="descrizioneAttivitaAdmin" class="form-control"
                       placeholder="Inserire Descrizione">
              </div>
            </div>

            <!-- RIGA 2 -->
            <div class="form-row justify-content-center">
              <div class="form-group col-md-2" id="divDataInizio">
                <label class="font-weight-bold w-100 active" for="dataInizioAdmin">Data Inizio</label>
                <input type="date" id="dataInizioAdmin" name="dataInizio"
                       class="form-control">
              </div>

              <div class="form-group col-md-2" id="divDataFine">
                <label class="font-weight-bold w-100 active" for="dataFineAdmin">Data Fine</label>
                <input type="date" id="dataFineAdmin" name="dataFine"
                       class="form-control">
               </div>
                  <div class="form-group col-md-4">
                       <label class="font-weight-bold w-100 active">Stato Attivita</label>
                       <div class="select-wrapper">
                           <select id="selectStatoAttivitaAdmin" class="form-control">
                           </select>
                       </div>
                  </div>
            </div>

            <!-- RIGA 3 -->
            <div class="form-row justify-content-center">
                  <div class="form-group col-md-4">
                       <label class="font-weight-bold w-100 active">Nome Gruppo</label>
                       <div class="select-wrapper">
                           <select id="selectNomeGruppoAttivitaAdmin" class="form-control">
                           </select>
                       </div>
                  </div>
                  <div class="form-group col-md-4">
                       <label class="font-weight-bold w-100 active">Nome Gantt</label>
                       <div class="select-wrapper">
                           <select id="selectNomeGanttAttivitaAdmin" class="form-control">
                           </select>
                       </div>
                  </div>
            </div>

            <!-- PULSANTI -->
            <div class="form-row">
              <div class="col-md-12 mt-5 text-center">
                <button type="button" id="btnResetAttivitaPerUtenteAdmin" class="btn btn-outline-primary">Reset</button>
                <button type="button" id="btnCercaAttivitaPerUtenteAdmin" class="btn btn-primary">Cerca</button>
              </div>
            </div>

            <!-- Elenco con tutte le attività da modificare -->
            <div id="attivitaSupervisor">

                <div id="divTableAttivitaAdmin"></div>

                <div id= "attivitaAdminPaginazione" class="paginazioneAdmin mt-3"></div>
            </div>


          </div>
        </div>
      </div>
    </div>
  </div>

</div>
