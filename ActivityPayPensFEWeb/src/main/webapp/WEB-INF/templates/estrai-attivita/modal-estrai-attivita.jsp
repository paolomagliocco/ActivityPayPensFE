<%@ page contentType="text/html; charset=UTF-8" %>
<style type="text/css">
#modalEstraiAttivita .form-group label.active{
    font-size: 1rem;
    padding: 0;
}
</style>
 <script type="text/javascript" src="${pageContext.request.contextPath}/js/estrai-attivita/estrai-attivita.js"></script>
<div class="modal fade" tabindex="-1" role="dialog" id="modalEstraiAttivita" data-keyboard="false" data-backdrop="static" style="z:index: 9999!important">
   <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 id="titolo" class="modal-title">Estrai Attività</h5>
            <button class="close" type="button" onclick="$('#modalEstraiAttivita').modal('hide');" aria-label="Close">
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>
         <div class="modal-body">
            <div class="form-row mt-5">
                    <div class="form-group col-md-6">
                        <label class="font-weight-bold w-100 active" for="dataInizioEstr">Data Inizio <span class="asterisco">*</span></label>
                        <input class="form-control" type="date" id="dataInizioEstr" name="dataInizioEstr">
                    </div>
                    <div class="form-group col-md-6">
                        <label class="font-weight-bold w-100 active" for="oraInizioEstr">Ora Inizio <span class="asterisco">*</span></label>
                        <input class="form-control" id="oraInizioEstr" name="oraInizioEstr" type="time">
                    </div>
            </div>
            <div class="form-row mt-5">
                <div class="col-md-6" >
                    <div class="form-group">
                        <label class="font-weight-bold w-100 active" for="dataFineEstr">Data Fine <span class="asterisco">*</span></label>
                        <input class="form-control" type="date" id="dataFineEstr" name="dataFineEstr">
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="form-group" >
                        <label class="font-weight-bold w-100 active" for="oraFineEstr">Ora Fine <span class="asterisco">*</span></label>
                        <input class="form-control" id="oraFineEstr" name="oraFineEstr" type="time">
                    </div>
                </div>
            </div>
            <div class="form-row mt-5">
              <div class="form-group col-md-6">
                 <label class="font-weight-bold w-100 active">Gantt da selezionare <span class="asterisco">*</span></label>
                   <div class="select-wrapper">
                      <select id="idSelectGanttPerScadenzeModal" class="form-control-plaintext btn">
                        <option value="">-- Gantt Generale Predefinito --</option>
                      </select>
                   </div>
              </div>
              <div class="form-group col-md-6">
                 <label class="font-weight-bold w-100 active">Tipologia File da Estrarre <span class="asterisco">*</span></label>
                   <div class="select-wrapper">
                      <select id="idTipologiaFile" class="form-control-plaintext btn">
                        <option value="Calendario DCSIT">Calendario DCSIT</option>
                        <option value="Calendario DC Pensioni">Calendario DC Pensioni</option>
                      </select>
                   </div>
              </div>
            </div>
         </div>
         <div class="modal-footer">
             <div class="form-row mt-5">
                <div class="col-xl-12 text-center">
                   <button id="btnClose" class="btn btn-outline-primary btn-sm" type="button" onclick="$('#modalEstraiAttivita').modal('hide');" aria-label="Close">Chiudi</button>
                   <button id="btnReset" type="button" class="btn btn-secondary btn-sm">Reset</button>
                   <button id="btnEstrai" type="button" class="btn btn-primary btn-sm">Estrai</button>
                </div>
             </div>
          </div>
      </div>
   </div>
</div>