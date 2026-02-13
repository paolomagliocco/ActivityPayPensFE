<div class="modal fade" id="aggiungiGruppiDiLavoroModal" tabindex="-1" role="dialog" data-backdrop="static">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title font-weight-bold">Scegli i Gruppi legati al Gantt</h5>
        <button class="close btnClose" type="button" onclick="document.getElementById('btnCloseGruppiGantt').click();" aria-label="Close">
          <svg class="icon">
            <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
          </svg>
        </button>
      </div>

      <div class="modal-body">

        <div id="listaGruppiSelezionabili">
          <!-- Qui verranno iniettate dinamicamente le righe dei gruppi con JS -->
        </div>
      </div>

      <div class="modal-footer text-center">
       <button type="button" id="btnCloseGruppiGantt" class="btn btn-outline-primary btn-sm" onclick="$('#aggiungiGruppiDiLavoroModal').modal('hide');" aria-label="Close">Chiudi</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btnResetGruppiGantt">Reset</button>
        <button type="button" class="btn btn-primary btn-sm" id="btnConfermaGruppiGantt">Conferma</button>
      </div>
    </div>
  </div>
</div>
