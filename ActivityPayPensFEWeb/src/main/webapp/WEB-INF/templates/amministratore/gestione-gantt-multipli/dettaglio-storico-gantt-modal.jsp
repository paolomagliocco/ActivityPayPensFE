<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page contentType="text/html; charset=UTF-8" %>
      <style type="text/css">
         #modalDettaglioStoricoStatoGantt .heigthAuto {
              height: auto!important;
         }
         #modalDettaglioStoricoStatoGantt .whiteSpaceBreak {
         white-space: break-spaces;
         }
      </style>

      <div id="modalDettaglioStoricoStatoGantt" class="modal fade" tabindex="-1">
        <div class="modal-dialog modal-xl">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Storico modifiche sul Gantt</h5>
                  <button class="close" type="button" data-dismiss="modal" aria-label="Close">
                     <svg class="icon">
                        <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
                     </svg>
                  </button>
            </div>
            <div class="modal-body">
              <!-- Qui verranno iniettate le tabelle -->
              <div id="historicalTablesContainer"></div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary btn-sm" id="btnScaricaStoricoPdf" style="display:none;" disabled>Scarica File Modifiche PDF</button>
                <button id="btnCloseGantt" type="button" class="btn btn-outline-primary btn-sm" onclick="$('#modalDettaglioStoricoStatoGantt').modal('hide');" aria-label="Close">Chiudi</button>
            </div>
          </div>
        </div>
      </div>
