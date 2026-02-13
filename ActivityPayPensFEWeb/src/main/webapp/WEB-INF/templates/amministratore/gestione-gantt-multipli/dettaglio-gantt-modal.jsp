<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page contentType="text/html; charset=UTF-8" %>
      <style type="text/css">
         #modalDettaglioGantt .heigthAuto {
              height: auto!important;
         }
         #modalDettaglioGantt .whiteSpaceBreak {
         white-space: break-spaces;
         }
      </style>
      <div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="modalDettaglioGantt" data-keyboard="false" data-backdrop="static">
         <div class="modal-dialog modal-lg" role="document">
            <div class="modal-content">
               <div class="modal-header text-center">
                  <h5 class="modal-title">Dettaglio Gantt</h5>
                  <button class="close" type="button" data-dismiss="modal" aria-label="Close">
                     <svg class="icon">
                        <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
                     </svg>
                  </button>
               </div>
                <div class="modal-body">
                    <h5 id="spanNomeGantt" class="text-primary text-center fw-bold text-uppercase mb-4"></h5>
                    <table class="table table-borderless">
                    <caption class="sr-only">Dettaglio attività del Gantt</caption>
                      <tbody>
                        <tr>
                            <th scope="row"><strong>Data Inizio:</strong></th>
                            <td><span id="spanDataInizio"></span></td>
                            <th scope="row"><strong>Data Fine:</strong></th>
                            <td><span id="spanDataFine"></span></td>
                        </tr>
                        <tr>
                            <th scope="row"><strong>Data Pubblicazione:</strong></th>
                            <td><span id="spanDataPubblicazione"></span></td>
                            <th scope="row"><strong>Data Test:</strong></th>
                            <td><span id="spanDataTest"></span></td>
                        </tr>
                        <tr>
                            <th scope="row"><strong>Data Produzione:</strong></th>
                            <td><span id="spanDataProduzione"></span></td>
                            <th scope="row"><strong>Visibile:</strong></th>
                            <td><span id="spanVisibileGantt"></span></td>
                        </tr>
                        <tr>
                            <th scope="row"><strong>Stato Gantt:</strong></th>
                            <td><span id="spanStatoGantt"></span></td>
                            <th scope="row"><strong>Priorità:</strong></th>
                            <td><span id="spanPrioritaGantt"></span></td>
                        </tr>
                        <tr>
                            <th scope="row"><strong>Autore:</strong></th>
                            <td><span id="spanAutoreGantt"></span></td>
                            <th scope="row"><strong>Direzione:</strong></th>
                            <td><span id="spanDirezioneGantt"></span></td>
                        </tr>
                        <tr>
                            <th scope="row"><strong>Applicazioni:</strong></th>
                            <td colspan="3"><span id="spanApplicazioniGantt"></span></td>
                        </tr>
                        <tr>
                            <th scope="row"><strong>Gruppi:</strong></th>
                            <td colspan="3"><span id="spanGruppoGantt"></span></td>
                        </tr>
                        <tr>
                            <th scope="row"><strong>Referenti:</strong></th>
                            <td colspan="3"><span id="spanReferentiGantt"></span></td>
                        </tr>
                      </tbody>
                    </table>
                </div>

               <div class="modal-footer">
                  <button class="btn btn-outline-primary btn-sm" type="button" data-dismiss="modal">Chiudi</button>
               </div>
            </div>
         </div>
      </div>