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
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
  }

  /* Placeholder quando l’azione non è disponibile */
  .placeholder-icon {
      width: 24px;
      height: 24px;
  }

  /* Cursore */
  .cursorPointer {
      cursor: pointer;
  }

</style>

<div id="sezione-cerca-gantt-supervisor" class="mt-4 d-none">

  <div class="form-row" id="ricercaGanttSupervisor">
    <div class="col-md-12">
      <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">

        <div class="collapse-header" id="heading1-sc1">
          <button data-toggle="collapse" data-target="#collapse-cerca-gantt-supervisor"
                  aria-expanded="true" aria-controls="collapse-cerca-gantt-supervisor">
            Cerca i gantt nei quali sei il referente
          </button>
        </div>

        <div id="collapse-cerca-gantt-supervisor" class="collapse show" role="tabpanel">
          <div class="collapse-body">

            <br>
            <!-- RIGA 1 -->
            <div class="form-row justify-content-center">

              <div class="form-group col-md-4 mt-4">
                <label class="font-weight-bold w-100 active" for="nomeGanttSupervisor">Titolo</label>
                <input type="text" id="nomeGanttSupervisor" class="form-control" placeholder="Inserire Nome">
              </div>

              <div class="form-group col-md-4 mt-4">
                <label class="font-weight-bold w-100 active">Stato Gantt</label>
                <div class="select-wrapper">
                  <select id="selectStatoGanttSupervisor" class="form-control"></select>
                </div>
              </div>

            </div>

            <!-- RIGA 2 -->

            <div class="form-row justify-content-center mt-3">

              <div class="form-group col-md-2" id="divDataInizio">
                <label class="font-weight-bold w-100 active" for="dataInizioGanttSupervisor">Data Inizio</label>
                <input type="date" id="dataInizioGanttSupervisor" name="dataInizio" class="form-control">
              </div>

              <div class="form-group col-md-2" id="divDataFine">
                <label class="font-weight-bold w-100 active" for="dataFineGanttSupervisor">Data Fine</label>
                <input type="date" id="dataFineGanttSupervisor" name="dataFine" class="form-control">
              </div>

            </div>

            <!-- PULSANTI -->
            <div class="form-row">
              <div class="col-md-12 mt-5 text-center">
                <button type="button" id="btnResetGanttPerUtenteSupervisor" class="btn btn-outline-primary">Reset</button>
                <button type="button" id="btnCercaGanttPerUtenteSupervisor" class="btn btn-primary">Cerca</button>
              </div>
            </div>

            <br>
            <!-- Elenco con tutte i Gantt da modificare -->
            <div id="ganttSupervisor">

                <div id="divTableGanttSupervisor"></div>

                <div id="ganttSupervisorPaginazione" class="paginazioneSupervisor mt-3"></div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>

</div>

