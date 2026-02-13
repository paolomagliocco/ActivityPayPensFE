      <div class="form-row" id="ordinamentoAttivitaSuGantt">
         <div class="col-lg-12">
            <div id="collapseDiv1-sc1" class="collapse-div" role="tablist">
               <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapse1-sc1" aria-controls="collapse1-sc1">
                   Ordinamento delle Attivita del Gantt
                  </button>
               </div>
               <div id="collapse1-sc1" class="collapse show" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                  <div class="blocco-vuoto" style="height: 30px;"></div>
                     <div class="form-row col-md-12" style="margin:0 auto;">
                       <div class="form-group col-md-12">
                         <label class="font-weight-bold w-100 active">Tipologia di Ordinamento <span class="asterisco">*</span></label>
                       <div class="bootstrap-select-wrapper">
                          <select id="selectOrdineAttivita" class="form-control-plaintext cursorAuto ">
                            <option value="0">Data Inizio Crescente (ordinamento di default)</option>
                            <option value="1">Data Inizio Decrescente</option>
                            <option value="2">Data Fine Crescente</option>
                            <option value="3">Data Fine Decrescente</option>
                          </select>
                       </div>
                        <div class="col-md-12 mt-5 text-center">
                           <button type="button" id="btnOrdinaAttivitaSuGantt" class="btn btn-outline-primary">Ordina le Attivita</button>
                        </div>
                     </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>