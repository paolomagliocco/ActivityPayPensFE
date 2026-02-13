
      <div class="form-row" id="ricercaAttivita">
         <div class="col-md-12">
            <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">
               <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapse1-sc1" aria-expanded="true" aria-controls="collapse1-sc1">
                   Campi per la ricerca
                  </button>
               </div>
               <div id="collapse1-sc1" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                     <div class="form-row">

                        <div class="form-group col-md-4 mt-5">
                            <label class="font-weight-bold w-100 active" for="txtTitolo">Titolo</label>
                            <input type="text" id="txtTitolo" class="form-control" placeholder="Inserire Titolo">
                        </div>
                        <div class="form-group col-md-4 mt-5">
                            <label class="font-weight-bold w-100 active" for="txtDescrizione">Descrizione</label>
                            <input type="text" id="txtDescrizione" class="form-control" placeholder="Inserire Descrizione">
                        </div>
                     </div>
                     <div class="form-row">
                        <div class="form-group col-md-4" id="divDataInizio">
                            <label class="font-weight-bold w-100 active" for="txtDataInizio">Data Inizio</label>
                            <input type="date" id="txtDataInizio" name="dataInizio">
                        </div>
                        <div class="form-group col-md-4" id="divDataFine">
                            <label class="font-weight-bold w-100 active" for="txtDataFine">Data Fine</label>
                            <input type="date" id="txtDataFine" name="dataFine">
                        </div>

                     </div>
                     <div class="form-row">
                         <div class="form-group col-md-4" id="divGruppoLavoro">
                            <label class="font-weight-bold w-100 active" for="txtGruppoLavoro">Gruppo di lavoro</label>
                            <input type="text" id="txtGruppoLavoro" class="form-control" placeholder="Inserire Gruppo di Lavoro">
                         </div>
                         <div class="form-group col-md-4" id="divJobCollegati">
                            <label class="font-weight-bold w-100 active" for="txtJobCollegati">Job Collegati</label>
                            <input type="text" id="txtJobCollegati" class="form-control" placeholder="Inserire Job Collegati">
                         </div>
                         <div class="form-group col-md-4"> </div>
                      </div>
                     <div class="form-row">
                        <div class="col-md-12 mt-5 text-center">
                           <button type="button" id="btnResetRicercaAttivita" class="btn btn-outline-primary">Reset</button>
                           <button type="button" id="btnCercaRicercaAttivita" class="btn btn-primary">Cerca</button>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>