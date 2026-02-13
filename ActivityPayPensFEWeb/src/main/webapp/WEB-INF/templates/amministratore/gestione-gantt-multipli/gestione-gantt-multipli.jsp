<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page import="it.inps.activitypaypensfe.general.utility.Constants"%>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Gestione Gantt Multipli</title>
      <style type="text/css">
          .icon-yellow-approva {
            fill: #e6b800 !important;       /* giallo scuro */
            stroke: #cc9900 !important;     /* bordo leggermente più scuro */
            stroke-width: 1.0px;
           }
          /* Regole per tutti i .btn Bootstrap che hanno disabled o .disabled */
          .btn[disabled],
          .btn.disabled {
            opacity: 0.6;                /* abbassa l’opacità */
            cursor: not-allowed;         /* cursore “vietato” */
            color: #6c757d !important;   /* grigio testo */
            border-color: #6c757d !important; /* grigio bordo */
            background-color: #ced4da !important;
          }
      </style>
      <jsp:include page="../../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/amministratore/gestione-gantt-multipli/gestione-gantt-multipli.js"></script>
            <script>
               var CONTEXT_PATH = '${pageContext.request.contextPath}';
            </script>
   </head>
   <body>
      <jsp:include page="../../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include><br>
      <jsp:include page="dettaglio-gantt-modal.jsp"></jsp:include>
      <jsp:include page="dettaglio-storico-gantt-modal.jsp"></jsp:include>
      <jsp:include page="modifica-gantt-modal.jsp"></jsp:include>
      <jsp:include page="aggiungi-attivita-modal.jsp"></jsp:include>
      <jsp:include page="aggiungi-gruppi-di-lavoro-modal.jsp"></jsp:include>
      <jsp:include page="ricerca-applicazioni-gantt-modal.jsp"></jsp:include>
      <jsp:include page="ricerca-referenti-gantt-modal.jsp"></jsp:include>
      <jsp:include page="dettaglio-elenco-attivita-gantt-modal.jsp"></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneGantt"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm-gantt.jsp"><jsp:param name="idDivModal" value="modalConfirmEstraiGantt"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm-gantt.jsp"><jsp:param name="idDivModal" value="modalConfirmSalvaGanttInCreazione"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm-gantt.jsp"><jsp:param name="idDivModal" value="modalConfirmSalvaGanttInModifica"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm-gantt.jsp"><jsp:param name="idDivModal" value="modalConfirmApprovaGantt"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm-gantt.jsp"><jsp:param name="idDivModal" value="modalConfirmEliminaGantt"/></jsp:include>
      <div id="gestioneGanttMultipli" class="divHeightScreen">
         <div class="container">
             <div class="form-row mt-5">
                <div class="col-md-12 mb-5">
                   <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                      <div class="it-header-block">
                         <h2 class="text-uppercase">Gestione Gantt Multipli</h2>
                      </div>
                   </div>
                </div>
             </div>
             <div class="form-row">
                    <div class="col-md-12">
                       <div class="d-flex justify-content-center elenco-btn-gantt">
                            <button id="btnCaricaGanttMassivi" style="display:none;" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2 disabled">
                               <span class="rounded-icon">
                                  <svg class="icon cursorPointer">
                                     <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-file"></use>
                                  </svg>
                               </span>
                               <span>Caricamento Massivo dei Gantt</span>
                            </button>
                             <button id="btnAggiungiGantt" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                                <span class="rounded-icon">
                                   <svg class="icon cursorPointer">
                                      <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-plus"></use>
                                   </svg>
                                </span>
                                <span>Aggiungi Nuovo Gantt</span>
                             </button>
                          <button id="btnEstraiGantt" style="display:none;" data-value="gestione-gantt" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2 disabled">
                             <span class="rounded-icon">
                                <svg class="icon cursorPointer">
                                   <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-download"></use>
                                </svg>
                             </span>
                             <span>Estrai Gantt in PDF</span>
                          </button>
                       </div>
                    </div>
             </div>

            <div id="ricercaGanttMultipliFiltrati" class="form-row mt-3 mb-5">
                 <div class="container">
                    <!-- FILTRO DI RICERCA PER ESTRARRE L'ELENCO DEI GANTT -->
                    <jsp:include page="ricerca-gantt-multipli.jsp"></jsp:include>
                 </div>
            </div>


            <!-- TABELLA DINAMICA CHE CONTIENE LE VARIE RIGHE CHE CORRISPONDONO AI GANTT -->
            <div class="form-row" id="divTableGanttMultipli"></div>
         </div>
      </div>
      <jsp:include page="../../footer.jsp"></jsp:include>
   </body>
</html>