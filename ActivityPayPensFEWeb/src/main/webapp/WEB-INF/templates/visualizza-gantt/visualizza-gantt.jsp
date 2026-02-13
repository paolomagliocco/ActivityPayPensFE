<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page import="it.inps.activitypaypensfe.general.utility.Constants"%>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Visualizza Gantt</title>
      <style type="text/css">
         #visualizzaGantt .customWidth {
              max-width: 85%!important;
         }
          #visualizzaGantt table {
              display: block;
              overflow-x: auto;
              white-space: nowrap;
              /*max-height: 600px;*/
         }
          #visualizzaGantt table thead tr th{
              cursor: auto!important;
         }
        #visualizzaGantt th {
            padding: 4px;
            background-color: lightgrey!important;
            border: 1px solid;
            position: sticky;
            top: 0;
            z-index: 1;
            font-size: 10px;
        }

        #visualizzaGantt th:first-child {
            min-width: 90px;
            max-width: 90px;
            position: sticky;
            left: 0;
            z-index: 2;
            font-size: 10px;
        }

        #visualizzaGantt th:nth-child(2){
            min-width: 350px;
            max-width: 350px;
            position: sticky;
            left: 0;
            z-index: 2;
            font-size: 10px;
        }

        #visualizzaGantt td {
            padding: 4px; /* Riduce il padding */
            min-height: 20px; /* Imposta un'altezza minima per le celle */
            white-space: break-spaces;
            background-color: white!important;
            border: 1px solid;
            vertical-align: middle!important;
            z-index: 1;
        }
        #visualizzaGantt td:first-child {
          position: sticky!important;
          left: 0!important;
          min-width: 50px!important;
          max-width: 50px!important;
          text-align: center!important;
        }

        #visualizzaGantt td:nth-child(2) {
          position: sticky!important;
          left: 0!important;
          min-width: 350px!important;
          max-width: 350px!important;
          text-align: center!important;
        }
        .small-font {
             font-size: 10px!important;
         }
        .small-icon svg {
            transform: scale(0.75);
            margin-right: 0!important;
            padding: 0;
        }
        .small-btn {
            transform: scale(0.65);
            transform-origin: center; /* Mantiene il centro del pulsante come punto di riferimento per la trasformazione */
        }

          #visualizzaGantt .tdDescrizioneAttivita {
              white-space: pre-wrap!important;
         }
          #visualizzaGantt .textAlignRight {
              text-align:right;
         }
          #visualizzaGantt .spanFormatMensileMain{
              height: 20px!important;
              display: block!important;
         }
          #visualizzaGantt .spanFormatMensileSub{
              height: 10px!important;
              display: block!important;
         }
          #visualizzaGantt .spanFormatSeiMesiMain{
              height: 20px!important;
              float:left;
              display: inline-block!important;
         }

           #visualizzaGantt .spanFormatStessoGiorno{
                height: 10px!important;
                display: block!important;
                margin-left: 30%;
            }

          #visualizzaGantt .spanFormatSeiMesiSub{
               height: 10px!important;
               float:left;
               margin-top: 2px;
               display: inline-block!important;
         }

          #visualizzaGantt .spanFormatStessoGiornoSub{
                height: 10px!important;
                display: block!important;
                margin-left: 30%;
          }

          #visualizzaGantt .blue{
              background: #0073e6!important;
         }
          #visualizzaGantt .orange{
            background: #ff8c00!important;
         }
          #visualizzaGantt .grey{
              background: grey!important;
         }
         #visualizzaGantt .blueSub{
              background: blue!important;
         }
         #visualizzaGantt .greenSub{
              background: green!important;
         }
         #visualizzaGantt .yellowSub{
               background: yellow!important;
          }
         #visualizzaGantt .redSub{
               background: red!important;
          }
         #visualizzaGantt .blackSub{
                background: black!important;
           }

         #visualizzaGantt .brownSub{
               background: brown!important;
          }
          #visualizzaGantt .tdPaddingZero {
              padding: 0px;
         }
         /*serve per far comparire il cursor move quando tengo premuto su una cella*/
          td:active {
              cursor: move;
         }
         /*popover - INIZIO*/
          #visualizzaGantt .btnPopover {
              color: black;
              font-size: 1.50rem;
              font-weight: bold;
              background: transparent;
              border: none;
              box-shadow: none;
         }
          .popover {
              min-width: 400px;
         }
          .popover-body {
              max-height: 400px;
              overflow: auto;
         }
          .activePopover {
              background: #0073e6!important;
              color: white;
             /*border-radius: 20%;
             */
         }
          .sectionBox-child:hover {
              border: 1px solid #aaa;
         }
         /*popover - FINE*/
          .mensileWidth {
              width: 250px;
         }
          #visualizzaGantt .backGroundColorSezione {
              background: lavender!important;
         }
          #visualizzaGantt .intestazioneBackground{
              background: aliceblue!important;
         }

         #divLeggenda {
             margin-bottom: 20px!important; /* Aggiunge spazio sotto il blocco delle leggende */
         }

         #divGantt {
             margin-bottom: 5px!important; /* Aggiunge spazio sotto la tabella Gantt */
         }

         input[readonly] {
             background-color: #e9ecef; /* Grigio chiaro come i campi disabilitati */
             color: #6c757d; /* Testo grigio */
             cursor: not-allowed; /* Cambia il cursore per indicare che non è modificabile */
         }

      </style>
      <jsp:include page="../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/visualizza-gantt/visualizza-gantt.js"></script>
      <script>
         var CONTEXT_PATH = '${pageContext.request.contextPath}';
         var AMMINISTRATORE_FLAG = '${utenteInSessione.isAmministratore}';
         var UTENTE_IN = '${utenteInSessione.nome} ${utenteInSessione.cognome}'
         var MODIFICA_PERMESSI_FLAG = '${utenteInSessione.modificaPermessiFlag}';
         var X_TIPO_STATO_ATTIVITA_DA_FARE = "<%=Constants.X_TIPO_STATO_ATTIVITA_DA_FARE %>";
         var X_TIPO_STATO_ATTIVITA_INIZIATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_INIZIATA %>";
         var X_TIPO_STATO_ATTIVITA_ANNULLATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_ANNULLATA %>";
         var X_TIPO_STATO_ATTIVITA_COMPLETATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_COMPLETATA %>";
         var X_TIPO_STATO_ATTIVITA_ELIMINATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_ELIMINATA %>";
         var X_TIPO_STATO_ATTIVITA_IN_ERRORE = "<%=Constants.X_TIPO_STATO_ATTIVITA_IN_ERRORE %>";
      </script>
   </head>
   <body>
      <jsp:include page="../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione" /></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericVisualizzaGantt"/></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericAggiornaAttivitaParallele"/></jsp:include>
      <jsp:include page="../modals/modal-confirm-gantt.jsp"><jsp:param name="idDivModal" value="modalConfirmVisualizzaGantt"/></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericCopiaAttivita"/></jsp:include>
      <jsp:include page="../modals/modal-confirm.jsp"><jsp:param name="idDivModal" value="modalConfirmCopiaAttivita"/></jsp:include>
      <jsp:include page="../modals/modal-confirm-gantt.jsp"><jsp:param name="idDivModal" value="modalConfirmDeleteAttivita"/></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalDeleteRiuscita"/></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericCopiaAttivitaRicaricaPagina"/></jsp:include>
      <jsp:include page="../attivita/dettaglio-attivita-modal.jsp"></jsp:include>
      <jsp:include page="ricerca-gantt-modal.jsp"></jsp:include>
      <jsp:include page="modifica-attivita-modal.jsp"></jsp:include>
      <jsp:include page="ricerca-attivita-collegate-modal.jsp"></jsp:include>
      <jsp:include page="../mail/modal-invio-mail.jsp"></jsp:include>
      <jsp:include page="modal-copia-attivita.jsp"></jsp:include>
      <jsp:include page="sposta-attivita-modal-up.jsp"></jsp:include>
      <jsp:include page="sposta-attivita-modal-down.jsp"></jsp:include>
      <jsp:include page="../estrai-attivita/modal-estrai-attivita.jsp"></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalCercaTemplateMail"/></jsp:include>

      <jsp:include page="../modals/modal-generic.jsp">
        <jsp:param name="idDivModal" value="modalGenericEstraiAttivita"/>
      </jsp:include>
      <jsp:include page="../modals/modal-confirm.jsp">
        <jsp:param name="idDivModal" value="modalConfirmEstraiAttivita"/>
      </jsp:include>
      <div id="visualizzaGantt" class="divHeightScreen">
         <div class="container customWidth">
            <div class="form-row mt-5">
               <div class="col-md-12 mb-5">
                  <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                     <div class="it-header-block">
                        <h2 class="text-uppercase" id="idTitoloGraficoGantt">Gantt</h2>
                     </div>
                  </div>
               </div>
            </div>
            <div class="form-row">
               <div class="col-md-12">
                  <div class="btn-example">
                     <button id="btnMensile" type="button" class="btn btn-primary btn-icon btn-me">
                        <svg class="icon icon-white cursorPointer">
                           <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                        </svg>
                        Mensile
                     </button>
                     <button id="btnSeiMesi" type="button" class="btn btn-primary btn-icon btn-me">
                        <svg class="icon icon-white cursorPointer">
                           <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                        </svg>
                        Sei Mesi
                     </button>
                     <button id="btnAnnuale" type="button" class="btn btn-primary btn-icon btn-me">
                        <svg class="icon icon-white cursorPointer">
                           <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                        </svg>
                        Annuale
                     </button>
                     <c:if test="${utenteInSessione.isAmministratore || utenteInSessione.modificaPermessiFlag}">
                        <button id="btnAggiungiAttivita" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                           <span class="rounded-icon">
                              <svg class="icon cursorPointer">
                                 <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-plus"></use>
                              </svg>
                           </span>
                           <span>Aggiungi Attività</span>
                        </button>
                        <c:if test="${utenteInSessione.isAmministratore}" >
                            <button id="btnApriModalInvioMail" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                               <span class="rounded-icon">
                                  <svg class="icon cursorPointer">
                                     <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-mail"></use>
                                  </svg>
                               </span>
                               <span>Invio Mail</span>
                            </button>
                        </c:if>
                        <button id="btnCopiaAttivita" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                           <span class="rounded-icon">
                              <svg class="icon cursorPointer">
                                 <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-copy"></use>
                              </svg>
                           </span>
                           <span>Copia Attività</span>
                        </button>
                     </c:if>
                     <button id="btnEstraiAttivita" data-value="visualizzazione-gantt" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                        <span class="rounded-icon">
                           <svg class="icon cursorPointer">
                              <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-download"></use>
                           </svg>
                        </span>
                        <span>Estrai Attività</span>
                     </button>
                  </div>
               </div>
            </div>

            <div id="ricercaAttivitaGantt" class="form-row mt-3 mb-5">
                 <div class="container">
                       <div class="col-md-12 mb-5">
                          <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                          </div>
                       </div>
                    <jsp:include page="ricerca-attivita-su-gantt.jsp"></jsp:include>
                 </div>
                 <div class="form-row mt-3 mb-5" id="divGantt"></div>
            </div>

            <div id="divLeggenda">
                <div class="form-row">
                    <div class="col-md-4">
                        <fieldset class="border p-2 customLegend">
                            <legend  class="w-auto customFieldset">Legenda Tipo Attivit&agrave;</legend>
                            <label>Ordinaria </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 10px; background:#0073e6; height:15px; width:30px;"> </span>
                            <label>Estemporanea </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 10px; background:orange; height:15px; width:30px;"> </span>
                        </fieldset>
                    </div>
                    <div class="col-md-8">
                        <fieldset class="border p-2 customLegend">
                            <legend  class="w-auto customFieldset">Legenda Stato Attivit&agrave;</legend>
                            <label>Da fare </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 10px; background:blue; height:15px; width:30px;"> </span>
                            <label>Iniziata </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 10px; background:yellow; height:15px; width:30px;"> </span>
                            <label>Completata </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 10px; background:green; height:15px; width:30px;"> </span>
                            <label>In ritardo </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 10px; background:red; height:15px; width:30px;"> </span>
                            <label>Annullata </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 10px; background:black; height:15px; width:30px;"> </span>
                            <label>In Errore </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 10px; background:brown; height:15px; width:30px;"> </span>
                        </fieldset>
                    </div>
                </div>
                <!-- Legenda Spostamento -->
                <div id="divLeggendaFreccette" class="col-md-4">
                    <fieldset class="border p-2 customLegend">
                        <legend class="w-auto customFieldset">Legenda Spostamento/Ordinamento Attivit&agrave; Parallele</legend>
                        <div class="d-flex align-items-center mb-2">
                            <svg class="icon mr-2">
                                <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-arrow-up-circle"></use>
                            </svg>
                            <label class="mb-0">Sposta verso su tra le Attivit&agrave; che hanno la stessa data e ora inizio</label>
                        </div>
                        <div class="d-flex align-items-center">
                            <svg class="icon mr-2">
                                <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-arrow-down-circle"></use>
                            </svg>
                            <label class="mb-0">Sposta verso giù tra le Attivit&agrave; che hanno la stessa data e ora inizio</label>
                        </div>
                    </fieldset>
                </div>

            <div id="ordinaAttivitaGantt" class="form-row mt-3 mb-5">
                 <div class="container">
                       <div class="col-md-12 mb-5">
                          <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                          </div>
                       </div>
                    <jsp:include page="ordina-attivita-su-gantt.jsp"></jsp:include>
                 </div>
                 <div class="form-row mt-3 mb-5" id="divGantt"></div>
            </div>

            </div>
         </div>
      </div>
      <jsp:include page="../footer.jsp"></jsp:include>
   </body>
</html>