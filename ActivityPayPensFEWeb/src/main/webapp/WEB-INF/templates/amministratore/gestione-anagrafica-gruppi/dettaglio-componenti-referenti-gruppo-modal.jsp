<div class="modal fade" id="dettaglioComponentiReferentiGruppoModal" tabindex="-1" role="dialog"
     aria-labelledby="dettaglioComponentiReferentiGruppoLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-scrollable modal-xl" role="document">
    <div class="modal-content">

      <div class="modal-header">
        <h5 class="modal-title text-primary fw-bold">DETTAGLIO COMPONENTI E REFERENTI</h5>
          <button class="close" type="button" data-dismiss="modal" aria-label="Close">
             <svg class="icon">
                <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
             </svg>
          </button>
      </div>

      <div class="modal-body">

        <h5 id="nomeGruppoComponentiReferenti" class="text-primary text-center fw-bold text-uppercase mb-4"></h5>

        <div id="listaPersonaleGruppo" class="row g-3 justify-content-center">
        </div>
      </div>

      <div class="modal-footer">
         <button class="btn btn-outline-primary btn-sm" type="button" data-dismiss="modal">Chiudi</button>
      </div>

    </div>
  </div>
</div>
