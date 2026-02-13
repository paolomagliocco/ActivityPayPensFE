<%@ page contentType="text/html; charset=UTF-8" %>
<div class="modal fade" tabindex="-1" role="dialog" id="modalCopiaAttivita" data-keyboard="false" data-backdrop="static" style="z:index: 9999!important">
   <div class="modal-dialog modal-xl" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 id="titolo" class="modal-title">Copia Attività</h5>
            <button class="close" type="button" onclick="$('#modalCopiaAttivita').modal('hide');" aria-label="Close">
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>
         <div class="modal-body">
            <div class="form-row mt-5">
               <div class="col-xl-6 col-sm-12">
                  <div class="form-group">
                     <div class="bootstrap-select-wrapper">
                        <label class="font-weight-bold labelSelect">Selezionare il mese di cui si vogliono copiare le attività<span class="asterisco">*</span></label>
                        <select id="selectMeseAttivitaDaCopiare" class="form-control-plaintext cursorAuto marginSelectRicerca" title="Seleziona Mese..." data-live-search="true" data-live-search-placeholder="Seleziona Mese">
                           <option value="01">Gennaio</option>
                           <option value="02">Febbraio</option>
                           <option value="03">Marzo</option>
                           <option value="04">Aprile</option>
                           <option value="05">Maggio</option>
                           <option value="06">Giugno</option>
                           <option value="07">Luglio</option>
                           <option value="08">Agosto</option>
                           <option value="09">Settembre</option>
                           <option value="10">Ottobre</option>
                           <option value="11">Novembre</option>
                           <option value="12">Dicembre</option>
                        </select>
                     </div>
                  </div>
               </div>
               <div class="col-xl-6 col-sm-12">
                  <div class="form-group">
                     <div class="bootstrap-select-wrapper">
                        <label class="font-weight-bold labelSelect">Selezionare l&rsquo;anno di cui si vogliono copiare le attività<span class="asterisco">*</span></label>
                        <select id="selectAnnoAttivitaDaCopiare" class="form-control-plaintext cursorAuto marginSelectRicerca" title="Seleziona Anno..." data-live-search="true" data-live-search-placeholder="Seleziona Anno">
                           <option value="2035">2035</option>
                           <option value="2034">2034</option>
                           <option value="2033">2033</option>
                           <option value="2032">2032</option>
                           <option value="2031">2031</option>
                           <option value="2030">2030</option>
                           <option value="2029">2029</option>
                           <option value="2028">2028</option>
                           <option value="2027">2027</option>
                           <option value="2026">2026</option>
                           <option value="2025">2025</option>
                           <option value="2024">2024</option>
                           <option value="2023">2023</option>
                        </select>
                     </div>
                  </div>
               </div>
            </div>
            <div class="form-row">
               <div class="col-xl-6 col-sm-12">
                  <div class="form-group">
                     <div class="bootstrap-select-wrapper">
                        <label class="font-weight-bold labelSelect">Selezionare il mese in cui si vogliono copiare le attività<span class="asterisco">*</span></label>
                        <select id="selectMeseInserimentoAttivita" class="form-control-plaintext cursorAuto marginSelectRicerca" title="Seleziona Mese..." data-live-search="true" data-live-search-placeholder="Seleziona Mese">
                            <option value="01">Gennaio</option>
                             <option value="02">Febbraio</option>
                             <option value="03">Marzo</option>
                             <option value="04">Aprile</option>
                             <option value="05">Maggio</option>
                             <option value="06">Giugno</option>
                             <option value="07">Luglio</option>
                             <option value="08">Agosto</option>
                             <option value="09">Settembre</option>
                             <option value="10">Ottobre</option>
                             <option value="11">Novembre</option>
                             <option value="12">Dicembre</option>
                        </select>
                     </div>
                  </div>
               </div>
               <div class="col-xl-6 col-sm-12">
                  <div class="form-group">
                     <div class="bootstrap-select-wrapper">
                        <label class="font-weight-bold labelSelect">Selezionare l&rsquo;anno di cui si vogliono copiare le attività<span class="asterisco">*</span></label>
                        <select id="selectAnnoInserimentoAttivita" class="form-control-plaintext cursorAuto marginSelectRicerca" title="Seleziona Anno..." data-live-search="true" data-live-search-placeholder="Seleziona Anno">
                           <option value="2035">2035</option>
                           <option value="2034">2034</option>
                           <option value="2033">2033</option>
                           <option value="2032">2032</option>
                           <option value="2031">2031</option>
                           <option value="2030">2030</option>
                           <option value="2029">2029</option>
                           <option value="2028">2028</option>
                           <option value="2027">2027</option>
                           <option value="2026">2026</option>
                           <option value="2025">2025</option>
                           <option value="2024">2024</option>
                           <option value="2023">2023</option>
                        </select>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div class="modal-footer">
            <div class="form-row">
               <div class="col-xl-12 text-center">
                  <button id="btnClose" class="btn btn-outline-primary btn-sm" type="button" onclick="$('#modalCopiaAttivita').modal('hide');" aria-label="Close">Chiudi</button>
                  <button id="btnReset" type="button" class="btn btn-secondary btn-sm">Reset</button>
                  <button id="btnCopia" type="button" class="btn btn-primary btn-sm">Copia</button>
               </div>
            </div>
         </div>
      </div>
   </div>
</div>