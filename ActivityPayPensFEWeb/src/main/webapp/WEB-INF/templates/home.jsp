<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/functions" prefix="fn" %>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>App Home</title>
      <style type="text/css">
         #home .aggiornaAttivita {
              color: red!important;
              text-decoration: underline;
         }

        .titolo-card-css {
            color: #435a70 !important;
            font-weight: bold;
        }
      </style>
      <jsp:include page="general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/home.js"></script>
      <script>
               var CONTEXT_PATH = '${pageContext.request.contextPath}';
            </script>
   </head>
   <body>
      <jsp:include page="nome-applicativo.jsp"></jsp:include>
      <jsp:include page="header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include>
      <jsp:include page="attivita/dettaglio-attivita-modal.jsp"></jsp:include>
      <div id="home" class="container mt-5 mb-5">
         <div class="divHeightScreen">
            <div class="form-row mt-5">
               <!-- COLONNA SINISTRA - INIZIO-->
               <div class="col-xl-7 col-md-12 col-sm-12">
                  <div class="form-row">
                     <div class="col-md-12 mb-3">
                        <div class="card card-teaser rounded shadow-lg bg-primary">
                           <div class="card-body bg-primary">
                              <p class="card-text bg-primary text-white">Ricerca Rapida</p>
                              <p class="text-center py-1">
                                 <button id="btnCercaDomanda" class="btn btn-outline-secondary btn-lg btn-icon" onclick="location.href ='${pageContext.request.contextPath}/attivita/attivita.html'">
                                    <span class="rounded-icon">
                                       <svg class="icon cursorPointer">
                                          <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                                       </svg>
                                    </span>
                                    <span>Cerca Una Attività</span>
                                 </button>
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div class="form-row" id="divVisualizzaGantt">
                     <div class="col-md-12 mb-3">
                        <div class="card card-teaser rounded shadow-lg cardDomandeHeight cursorPointer">
                           <div class="card-body">
                              <div class="form-row">
                                 <div class="col-md-12">
                                    <div>
                                       <h5 class="titolo-card-css">Visualizza Gantt</h5>
                                    </div>
                                 </div>
                              </div>
                              <p class="card-text">Accedi al Gantt delle attività</p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <!--
                  <div class="form-row" id="divVisualizzaScadenzarioCalendar">
                     <div class="col-md-12 mb-3">
                        <div class="card card-teaser rounded shadow-lg cardDomandeHeight cursorPointer">
                           <div class="card-body">
                              <div class="form-row">
                                 <div class="col-md-12">
                                    <div>
                                       <label class="titolo-card-css">Visualizza Scadenzario</label>
                                    </div>
                                 </div>
                              </div>
                              <p class="card-text">Visualizza il calendario con i attività</p>
                           </div>
                        </div>
                     </div>
                  </div>
                  -->
                  <div class="form-row" id="visualizzaCalendarioAttivitaInScadenza">
                     <div class="col-md-12 mb-3">
                        <div class="card card-teaser rounded shadow-lg cardDomandeHeight cursorPointer">
                           <div class="card-body">
                              <div class="form-row">
                                 <div class="col-md-12">
                                    <div>
                                       <h5 class="titolo-card-css">Calendario Attività In Scadenza</h5>
                                    </div>
                                 </div>
                              </div>
                              <p class="card-text">Visualizza il calendario delle attività in scadenza mensilmente</p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div class="form-row" id="divVisualizzaTimeLine">
                     <div class="col-md-12 mb-3">
                        <div class="card card-teaser rounded shadow-lg cardDomandeHeight cursorPointer">
                           <div class="card-body">
                              <div class="form-row">
                                 <div class="col-md-12">
                                    <div>
                                       <h5 class="titolo-card-css"> Visualizza TimeLine</h5>
                                    </div>
                                 </div>
                              </div>
                              <p class="card-text">Visualizza la TimeLine delle attività pianificate</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <!-- COLONNA SINISTRA - FINE-->
               <!-- NEWS - INIZIO-->
               <div class="col-xl-5 col-md-12 col-sm-12">
                  <div class="callout note marginTop maxWidthNone">
                     <div class="callout-title">
                        <svg class="icon cursorPointer">
                           <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-info-circle"></use>
                        </svg>
                        Attività in scadenza
                     </div>
                     <c:choose>
                        <c:when test="${attivitaList ne null}">
                           <c:forEach items="${attivitaList}" var="row">
                              <div class="form-row">
                                 <div class="col-12">
                                    <div class="card-wrapper card-space">
                                       <div class="card card-bg">
                                          <div class="card-body">
                                             <h5 class="card-title">${row.titolo}</h5>
                                             <p class="card-text">
                                                Data fine:
                                                <span class="font-weight-bold">
                                                   <c:out value="${fn:substring(row.dataFine, 8, '10')}"/>/<c:out value="${fn:substring(row.dataFine, 5, '7')}"/>/<c:out value="${fn:substring(row.dataFine, 0, '4')}"/>&nbsp;<c:out value="${fn:substring(row.dataFine, 11, '13')}"/>:<c:out value="${fn:substring(row.dataFine, 14, '16')}"/>
                                                </span>
                                             </p>
                                             <!--   <p class="card-text">${row.descrizione}</p> -->
                                             <button type="button" id="btnLeggiAttivita" class="btn btn-outline-primary btn-sm btnLeggiAttivita" data-id="${row.id}" data-statoAttivita="${row.xtipoStatoAttivita.descrizione}" data-categoria="${row.categoria}" data-datainizio="${row.dataInizio}" data-datafine="${row.dataFine}" data-titolo="${row.titolo}" data-descrizione="${row.descrizione}" data-autore="${row.autore}" data-datamodificastato="${row.dataModificaStato}">Leggi</button>
                                          </div>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </c:forEach>
                        </c:when>
                        <c:otherwise>
                           <div class="alert alert-warning" role="alert">
                              <b>Non Sono Presenti Attività In Scadenza</b>
                           </div>
                        </c:otherwise>
                     </c:choose>
                     <div class="row">
                        <div class="col-md-12">
                           <a class="read-more">
                              <span class="text cursorPointer" onclick="location.href ='${pageContext.request.contextPath}/attivita/attivitaInScadenza.html'">Tutti le attività in scadenza</span>
                              <svg class="icon">
                                 <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-arrow-right"></use>
                              </svg>
                           </a>
                        </div>
                     </div>
                  </div>
               </div>
               <!-- NEWS - FINE-->
            </div>
         </div>
      </div>
      <jsp:include page="footer.jsp"></jsp:include>
   </body>
</html>