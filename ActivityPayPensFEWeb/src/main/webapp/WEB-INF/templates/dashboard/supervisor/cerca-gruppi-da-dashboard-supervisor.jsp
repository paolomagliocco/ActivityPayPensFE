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

<div id="sezione-cerca-gruppi-supervisor" class="mt-4 d-none">

  <div class="form-row" id="ricercaGruppiSupervisor">
    <div class="col-md-12">
      <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">

        <div class="collapse-header" id="heading1-sc1">
          <button data-toggle="collapse" data-target="#collapse-cerca-gruppi-supervisor"
                  aria-expanded="true" aria-controls="collapse-cerca-gruppi-supervisor">
            Cerca i gruppi nei quali sei il referente
          </button>
        </div>

        <div id="collapse-cerca-gruppi-supervisor" class="collapse show" role="tabpanel">
          <div class="collapse-body">

            <br>
            <!-- RIGA 1 -->
            <div class="form-row justify-content-center">
              <div class="form-group col-md-4 mt-4">
                <label class="font-weight-bold w-100 active" for="nomeGruppoSupervisor">Nome</label>
                <input type="text" id="nomeGruppoSupervisor" class="form-control" placeholder="Inserire Nome">
              </div>

              <div class="form-group col-md-4 mt-4">
                <label class="font-weight-bold w-100 active" for="indirizzoMailGruppoSupervisor">Indirizzo Mail</label>
                <input type="text" id="indirizzoMailGruppoSupervisor" class="form-control" placeholder="Inserire Mail">
              </div>
            </div>

            <!-- PULSANTI -->
            <div class="form-row">
              <div class="col-md-12 mt-5 text-center">
                <button type="button" id="btnResetGruppiPerUtenteSupervisor" class="btn btn-outline-primary">Reset</button>
                <button type="button" id="btnCercaGruppiPerUtenteSupervisor" class="btn btn-primary">Cerca</button>
              </div>
            </div>

            <br>
            <!-- Elenco con tutte i Gruppi da modificare -->
            <div id="gruppiSupervisor">

                <div id="divTableGruppiSupervisor"></div>

                <div id="gruppiSupervisorPaginazione" class="mt-3"></div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>

</div>

