<div class="modal fade" id="dettaglioGruppoModal" tabindex="-1" role="dialog" aria-labelledby="dettaglioGruppoLabel" aria-hidden="true">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">

      <div class="modal-header">
        <h5 class="modal-title" id="dettaglioGruppoLabel">DETTAGLIO GRUPPO</h5>
          <button class="close" type="button" data-dismiss="modal" aria-label="Close">
             <svg class="icon">
                <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
             </svg>
          </button>
      </div>

      <div class="modal-body">
        <h3 class="text-center mt-2">
          <span id="nomeGruppoDettaglio" class="badge badge-success text-uppercase"></span>
        </h3> <br>

        <div class="mb-3 mt-2">
          <span id="mailGruppoDettaglio" class="fw-bold fs-5" style="color: #8B0000;"></span>
        </div>

        <!-- Linea blu spessa -->
        <hr style="border-top: 3px solid #007bff; margin-top: 2rem; margin-bottom: 2rem;">

        <hr>
        <h6 class="text-center text-primary fw-bold">COMPONENTI</h6>
        <div id="listaComponentiDettaglio"></div>

        <!-- Linea blu spessa -->
        <hr style="border-top: 3px solid #007bff; margin-top: 2rem; margin-bottom: 2rem;">

        <hr>
        <h6 class="text-center text-primary fw-bold">REFERENTI</h6>
        <div id="listaReferentiDettaglio"></div>

      </div>

      <div class="modal-footer">
         <button class="btn btn-outline-primary btn-sm" type="button" data-dismiss="modal">Chiudi</button>
      </div>

    </div>
  </div>
</div>
