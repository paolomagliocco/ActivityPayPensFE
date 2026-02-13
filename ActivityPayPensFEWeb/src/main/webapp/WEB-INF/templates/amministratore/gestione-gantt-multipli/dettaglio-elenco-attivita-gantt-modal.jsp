<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<!-- Modale: Elenco Attività Gantt -->
<div class="modal fade" id="modalElencoAttivitaGantt" tabindex="-1" role="dialog" aria-labelledby="elencoAttivitaGanttLabel" aria-hidden="true">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="elencoAttivitaGanttLabel">Elenco Attivit&agrave; Gantt</h5>
        <button class="close" type="button" data-dismiss="modal" aria-label="Close">
          <svg class="icon">
             <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
          </svg>
        </button>
      </div>
      <div class="modal-body">
        <!-- Container per le card -->
        <div id="attivitaCardsContainer"  class="row row-cols-1 row-cols-md-2 gx-4 gy-4">
          <!-- qui JS inietterà le card -->
        </div>
      </div>
      <div class="modal-footer">
          <button id="btnCloseElencoAttivitaGanttModal" type="button" class="btn btn-outline-primary btn-sm" onclick="$('#modalElencoAttivitaGantt').modal('hide');" aria-label="Close">Chiudi</button>
      </div>
    </div>
  </div>
</div>

