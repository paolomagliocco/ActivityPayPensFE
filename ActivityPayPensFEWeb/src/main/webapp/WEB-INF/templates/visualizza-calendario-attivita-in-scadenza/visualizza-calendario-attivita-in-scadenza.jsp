<!DOCTYPE html>
<html lang="it">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Visualizza Calendario Attivita in Scadenza</title>
      <style type="text/css">
          #visualizzaCalendarAttivita .textAlignNone {
              text-align: none!important;
         }
          #visualizzaCalendarAttivita .borderCalendar {
              border-radius: 10px;
              box-shadow: 0 15px 40px rgb(0 0 0 / 12%);
         }
          #visualizzaCalendarAttivita .dataFont {
              font-size: 1.50rem;
              font-weight: bold;
         }
          #visualizzaCalendarAttivita .calendar {
              padding: 20px;
         }
          #visualizzaCalendarAttivita .calendar ul {
              display: flex;
              flex-wrap: wrap;
              list-style: none;
              text-align: center;
         }
          #visualizzaCalendarAttivita .calendar .days{
              margin-bottom: 20px;
         }
          #visualizzaCalendarAttivita .calendar li{
              color: #333;
              width: calc(100% / 7);
              font-size: 1.07rem;
              text-align: center!important;
         }
          #visualizzaCalendarAttivita .calendar .weeks li{
              font-weight: bold;
              cursor: default;
         }
          #visualizzaCalendarAttivita .calendar .days li{
              z-index: 1;
              cursor: pointer;
              position: relative;
              margin-top: 30px;
             /* border-style: solid;
              height: 100px;
              margin: 10px;
              */
         }
          #visualizzaCalendarAttivita .days li.inactive{
              color: #aaa;
         }
          #visualizzaCalendarAttivita .days li.active{
              color: #fff;
         }
          #visualizzaCalendarAttivita .days li::before{
              position: absolute;
              content: "";
              left: 50%;
              top: 50%;
              height: 40px;
              width: 40px;
              z-index: -1;
              border-radius: 50%;
              transform: translate(-50%, -50%);
         }
          #visualizzaCalendarAttivita .days li.active::before{
              background: #9B59B6;
         }
          #visualizzaCalendarAttivita .days li:not(.active):hover::before{
              background: #f2f2f2;
         }
          #visualizzaCalendarAttivita .badge {
              position:relative;
         }
          #visualizzaCalendarAttivita .badge[data-badge]:after {
              content:attr(data-badge);
              position:absolute;
              top:-10px;
              right:-10px;
              font-size:.7em;
              background:green;
              color:white;
              width:18px;
             height:18px;
              text-align:center;
              line-height:18px;
              border-radius:50%;
              box-shadow:0 0 1px #333;
         }
          #visualizzaCalendarAttivita .minHeight {
              min-height: 550px;
         }
          #visualizzaCalendarAttivita .divDettaglioScroll {
              overflow-y: auto;
              max-height: 600px;
         }
         /*popover - INIZIO*/
                #visualizzaCalendarAttivita .btnPopover {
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
                          border-radius: 20%;
                     }
             /*popover - FINE*/
      </style>
      <jsp:include page="../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/visualizza-calendario-attivita-in-scadenza/visualizza-calendario-attivita-in-scadenza.js"></script>
      <script>
         var CONTEXT_PATH = '${pageContext.request.contextPath}';
         var AMMINISTRATORE_FLAG = '${utenteInSessione.isAmministratore}';
         var MODIFICA_FLAG = '${utenteInSessione.isAmministratore}';
      </script>
   </head>
   <body>
      <jsp:include page="../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../header.jsp">
         <jsp:param name="utenteInSessione" value="utenteInSessione" />
      </jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="id-modal-generic-calendario-attivita-in-scadenza"/></jsp:include>
      <jsp:include page="../attivita/dettaglio-attivita-modal.jsp"></jsp:include>
      <jsp:include page="../estrai-attivita/modal-estrai-attivita.jsp"></jsp:include>
            <jsp:include page="../modals/modal-generic.jsp">
              <jsp:param name="idDivModal" value="modalGenericEstraiAttivita"/>
            </jsp:include>
            <jsp:include page="../modals/modal-confirm.jsp">
              <jsp:param name="idDivModal" value="modalConfirmEstraiAttivitaInScadenza"/>
            </jsp:include>
      <div id="visualizzaCalendarAttivita" class="divHeightScreen">
         <div class="container">
            <div class="form-row mt-5">
               <div class="col-md-12 mb-5">
                  <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                     <div class="it-header-block">
                        <h2 class="text-uppercase">Visualizza Calendario Attivita In Scadenza</h2>
                     </div>
                  </div>
               </div>
            </div>
            <div class="form-row">
               <div class="col-md-12">
                  <div class="btn-example">
                    <button id="btnEstraiAttivitaInScadenza" data-value="attivita-in-scadenza" class="btn btn-outline-primary btn-lg btn-icon float-right">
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
            <jsp:include page="carica-selezione-gantt-per-calendario-scadenze.jsp" />
            <div class="form-row">
               <div class="col-md-12 text-center">
                  <div id="borderCalendar">
                     <div class="form-row mt-5 mb-5">
                        <div class="col-md-6 pt-3 shadow minHeight">
                           <div class="form-row">
                              <div class="col-md-12">
                                 <span id="divData"></span>
                              </div>
                           </div>
                           <div class="form-row">
                              <div class="col-md-12">
                                 <div class="calendar textAlignNone">
                                    <ul class="weeks">
                                       <li>Lun</li>
                                       <li>Mar</li>
                                       <li>Mer</li>
                                       <li>Giov</li>
                                       <li>Ven</li>
                                       <li>Sab</li>
                                       <li>Dom</li>
                                    </ul>
                                    <ul id="days" class="days"></ul>
                                 </div>
                              </div>
                           </div>
                        </div>
                        <div class="col-md-1"></div>
                        <div id="divDettaglioGiorno" class="col-md-5 pt-3 shadow minHeight divDettaglioScroll"></div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
      <jsp:include page="../footer.jsp"></jsp:include>
   </body>
</html>