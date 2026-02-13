<%@ page import="it.inps.activitypaypensfe.general.utility.Constants"%>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>TimeLine</title>
      <style type="text/css">
      #timeLine .marginBottomZero{
        margin-bottom: 0px!important;
      }
      </style>
      <jsp:include page="../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/timeLine/timeLine.js"></script>
      <script>
            var CONTEXT_PATH = '${pageContext.request.contextPath}';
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
      <jsp:include page="../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericTimeline"/></jsp:include>
      <jsp:include page="../attivita/dettaglio-attivita-modal.jsp"></jsp:include>
      <div id="timeLine" class="divHeightScreen">
         <div class="container">
            <div class="form-row mt-5">
               <div class="col-md-12 mb-5">
                          <br/>
                          <jsp:include page="carica-selezione-gantt-per-timeline.jsp"></jsp:include>
                  <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                     <div class="it-header-block">
                        <h2 id="titolo" class="text-uppercase">TIMELINE SEI MESI</h2>
                     </div>
                  </div>
               </div>
            </div>
            <div class="form-row">
               <div class="col-md-12">
                  <div class="btn-example">
                     <button id="btnSeiMesi" type="button" class="btn btn-primary btn-icon btn-me">
                        <svg class="icon icon-white cursorPointer">
                           <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                        </svg>
                        Sei Mesi
                     </button>
                     <button id="btnUnAnno" type="button" class="btn btn-primary btn-icon btn-me">
                        <svg class="icon icon-white cursorPointer">
                           <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                        </svg>
                        Ultimo Anno
                     </button>
                     <button id="btnDueAnni" type="button" class="btn btn-primary btn-icon btn-me">
                        <svg class="icon icon-white cursorPointer">
                           <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                        </svg>
                        Ultimi Due Anni
                     </button>
                  </div>
               </div>
            </div>

            <div id="divLeggenda">
                <div class="form-row">
                    <div class="col-md-4">
                        <fieldset class="border p-2 customLegend">
                            <legend  class="w-auto customFieldset">Legenda Tipo Attivit&agrave;</legend>
                            <label>Ordinaria </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 20px; background:#0073e6; height:20px; width:40px;"> </span>
                            <label>Estemporanea </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 20px; background:orange; height:20px; width:40px;"> </span>
                        </fieldset>
                    </div>
                    <div class="col-md-8">
                        <fieldset class="border p-2 customLegend">
                            <legend  class="w-auto customFieldset">Legenda Stato Attivit&agrave;</legend>
                            <label>Da fare </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 20px; background:blue; height:20px; width:32px;"> </span>
                            <label>Iniziata </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 20px; background:yellow; height:20px; width:32px;"> </span>
                            <label>Completata </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 20px; background:green; height:20px; width:32px;"> </span>
                            <label>In ritardo </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 20px; background:red; height:20px; width:32px;"> </span>
                            <label>Annullata </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 20px; background:black; height:20px; width:32px;"> </span>
                            <label>In Errore </label>
                            <span class="badge badge-primary" style="margin-bottom: 12px; margin-right: 20px; background:brown; height:20px; width:32px;"> </span>

                        </fieldset>
                    </div>
                </div>
            </div>
            <div id="divTimeLine"></div>
         </div>
      </div>
      <jsp:include page="../footer.jsp"></jsp:include>
   </body>
</html>