      <div class="form-row" id="ricercaAttivitaSuGantt">
         <div class="col-lg-12">
            <div id="collapseDiv1-sc1" class="collapse-div" role="tablist">
               <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapse1-sc1" aria-controls="collapse1-sc1">
                   Campi per la ricerca
                  </button>
               </div>
               <div id="collapse1-sc1" class="collapse show" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                  <div class="blocco-vuoto" style="height: 30px;"></div>
                     <div class="form-row col-md-12" style="margin:0 auto;">
                        <div class="form-group col-md-4 mt-5" style="margin:0 auto;">
                            <label class="font-weight-bold w-100 active" for="titoloRicercaGantt">Descrizione</label>
                            <input type="text" id="titoloRicercaGantt" class="form-control" placeholder="Inserire Descrizione">
                        </div>
                          <div class="form-group col-md-4" id="divDataInizio" style="margin:0 auto; margin-top:49px;">
                            <label class="font-weight-bold w-100 active" for="dataInizioRicercaGantt">Data e ora inizio</label>
                            <input type="datetime-local" id="dataInizioRicercaGantt" name="dataInizio">
                          </div>
                          <div class="form-group col-md-4" id="divDataFine" style="margin:0 auto; margin-top:49px;">
                            <label class="font-weight-bold w-100 active" for="dataFineRicercaGantt">Data e ora fine</label>
                            <input type="datetime-local" id="dataFineRicercaGantt" name="dataFine">
                        </div>
                     </div>

                     <div class="form-row">
                        <div class="col-md-12 mt-5 text-center">
                           <button type="button" id="btnResetRicercaAttivitaSuGantt" class="btn btn-outline-primary">Reset</button>
                           <button type="button" id="btnCercaRicercaAttivitaSuGantt" class="btn btn-primary">Cerca</button>
                           <button type="button" id="btnRipristinaAttivitaSuGantt" class="btn btn-success">Ripristina tutti i dati</button>
                       </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>