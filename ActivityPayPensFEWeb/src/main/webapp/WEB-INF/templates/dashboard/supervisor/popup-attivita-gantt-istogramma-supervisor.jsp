<style>

.attivita-card {
    border: 1.5px solid #0d6efd;          /* blu Bootstrap Italia */
    border-radius: 8px;
    padding: 14px 16px;
    margin-bottom: 14px;
    background-color: #ffffff;
}

/* Riga titolo / descrizione / stato */
.attivita-row {
    display: flex;
    gap: 6px;
    margin-bottom: 6px;
    align-items: baseline;
}

/* Label (Titolo, Descrizione, Stato attività) */
.attivita-label {
    font-weight: 600;
    color: #0d6efd;
    white-space: nowrap;
}

/* Valore */
.attivita-value {
    color: #212529;
    line-height: 1.35;
}

/* Metadati in basso */
.attivita-meta {
    margin-top: 8px;
    font-size: 0.85rem;
    color: #495057;
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
}

/* Badge stato */
.badge-stato {
    font-size: 0.75rem;
    padding: 0.35em 0.6em;
    border-radius: 0.25rem;
}

/* Hover leggero (UX migliore) */
.attivita-card:hover {
    background-color: #f8f9fa;
}

</style>


<!-- MODALE ATTIVITÀ GRUPPO -->
<div class="modal fade" id="popupDettaglioGanttConAttivita" tabindex="-1" role="dialog">
  <div class="modal-dialog modal-lg modal-dialog-scrollable" role="document">
    <div class="modal-content">

      <!-- HEADER -->
        <div class="modal-header bg-primary justify-content-center align-items-start">
            <h5 class="modal-title text-white font-weight-bold text-center"
                id="titoloPopupDettaglioGanttConAttivita"
                style="font-size: 1.15rem;">
                ATTIVITÀ DEL GANTT
            </h5>

            <button type="button"
                    class="close position-absolute"
                    style="right: 16px; color: #fff;"
                    data-dismiss="modal">
                &times;
            </button>
        </div>

      <!-- BODY -->
      <div class="modal-body" id="bodyPopupDettaglioGanttConAttivita">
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
