<div id="sezione-cerca-attivita-user" class="mt-4 d-none">

  <div class="form-row" id="ricercaAttivitaUser">
    <div class="col-md-12">
      <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">

        <div class="collapse-header" id="heading1-sc1">
          <button data-toggle="collapse" data-target="#collapse-cerca-attivita-user"
                  aria-expanded="true" aria-controls="collapse-cerca-attivita-user">
            Cerca le attivita dei gruppi che gestisci
          </button>
        </div>

        <div id="collapse-cerca-attivita-user" class="collapse show" role="tabpanel">
          <div class="collapse-body">

            <!-- RIGA 1 -->
            <div class="form-row justify-content-center">
              <div class="form-group col-md-4 mt-5">
                <label class="font-weight-bold w-100 active" for="titoloAttivitaUser">Titolo</label>
                <input type="text" id="titoloAttivitaUser" class="form-control"
                       placeholder="Inserire Titolo">
              </div>

              <div class="form-group col-md-4 mt-5">
                <label class="font-weight-bold w-100 active" for="descrizioneAttivitaUser">Descrizione</label>
                <input type="text" id="descrizioneAttivitaUser" class="form-control"
                       placeholder="Inserire Descrizione">
              </div>
            </div>

            <!-- RIGA 2 -->
            <div class="form-row justify-content-center">
              <div class="form-group col-md-4" id="divDataInizio">
                <label class="font-weight-bold w-100 active" for="dataInizioUser">Data Inizio</label>
                <input type="date" id="dataInizioUser" name="dataInizio"
                       class="form-control">
              </div>

              <div class="form-group col-md-4" id="divDataFine">
                <label class="font-weight-bold w-100 active" for="dataFineUser">Data Fine</label>
                <input type="date" id="dataFineUser" name="dataFine"
                       class="form-control">
              </div>
            </div>

            <!-- PULSANTI -->
            <div class="form-row">
              <div class="col-md-12 mt-5 text-center">
                <button type="button" id="btnResetAttivitaPerUtenteUser" class="btn btn-outline-primary">Reset</button>
                <button type="button" id="btnCercaAttivitaPerUtenteUser" class="btn btn-primary">Cerca</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</div>
