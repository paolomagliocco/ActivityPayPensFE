<style>

.attivita-card {
    border: 1px solid #0b5ed7;
    border-radius: 6px;
    padding: 12px 14px;
    margin-bottom: 12px;
    background-color: #ffffff;
}

.attivita-row {
    display: flex;
    gap: 6px;
    margin-bottom: 4px;
}

.attivita-label {
    font-weight: 600;
    color: #0b5ed7;
    white-space: nowrap;
}

.attivita-value {
    color: #212529;
}

.attivita-meta {
    margin-top: 6px;
    font-size: 0.85rem;
    color: #495057;
    display: flex;
    gap: 18px;
    flex-wrap: wrap;
}
</style>

<!-- MODALE ATTIVITÀ GRUPPO -->
<div class="modal fade" id="modalAttivitaGruppo" tabindex="-1" role="dialog">
  <div class="modal-dialog modal-lg modal-dialog-scrollable" role="document">
    <div class="modal-content">

      <!-- HEADER -->
        <div class="modal-header bg-primary justify-content-center align-items-start">
            <h5 class="modal-title text-white font-weight-bold text-center"
                id="modalTitoloGruppo"
                style="font-size: 1.15rem;">
                ATTIVITÀ DEL GRUPPO
            </h5>

            <button type="button"
                    class="close position-absolute"
                    style="right: 16px; color: #fff;"
                    data-dismiss="modal">
                &times;
            </button>
        </div>

      <!-- BODY -->
      <div class="modal-body" id="modalBodyAttivita">
        <!-- popolato da JS -->
      </div>

      <!-- FOOTER -->
      <div class="modal-footer">
        <button type="button" class="btn btn-outline-primary" data-dismiss="modal">
          Chiudi scheda
        </button>
      </div>

    </div>
  </div>
</div>
