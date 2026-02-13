<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Visualizza Scadenzario</title>
      <style type="text/css">
      body {
        --grey-100: #e4e9f0;
        --grey-200: #cfd7e3;
        --grey-300: #b5c0cd;
        --grey-800: #3e4e63;
        --grid-gap: 1px;
        --day-label-size: 20px;
      }
      ol, li {
        padding: 0;
        margin: 0;
        list-style: none;
      }
      .calendar-month {
        position: relative;
        background-color: var(--grey-200);
        border: solid 1px var(--grey-200);
      }
      .calendar-month-header {
        display: flex;
        background-color: #fff;
        padding: 10px;
      }
      .calendar-month-header-selectors {
        display: flex;
        align-items: center;
        width: 80px;
      }
      .calendar-month-header-selectors > * {
        cursor: pointer;
      }
      .day-of-week {
        color: var(--grey-800);
        font-size: 18px;
        background-color: #fff;
        padding-bottom: 5px;
        padding-top: 10px;
      }
      .day-of-week, .days-grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
      }
      .day-of-week > * {
        text-align: right;
        padding-right: 5px;
      }
      .days-grid {
        height: 100%;
        position: relative;
        grid-column-gap: var(--grid-gap);
        grid-row-gap: var(--grid-gap);
        border-top: solid 1px var(--grey-200);
      }
      .calendar-day {
        position: relative;
        min-height: 100px;
        font-size: 16px;
        background-color: #fff;
        color: var(--grey-800);
        padding: 5px;
      }
      .calendar-day > span {
        display: flex;
        justify-content: center;
        align-items: center;
        position: absolute;
        right: 2px;
        width: var(--day-label-size);
        height: var(--day-label-size);
      }
      li.inactive{
                    color: #aaa!important;
               }
               li>span.active {
               color: #fff!important;
                   background: #9B59B6;
                   border-radius: 50%;
                   width: 34px;
                   height: 34px;
                   }
/*popover - INIZIO*/
                .btnPopover {
                    color: black!important;
                    font-size: 1.50rem;
                    font-weight: bold;
                    background: transparent!important;
                    border: none;
                    box-shadow: none!important;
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
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/visualizza-scadenzario-calendar/visualizza-scadenzario-calendar.js"></script>
      <script>
               var CONTEXT_PATH = '${pageContext.request.contextPath}';
            </script>
   </head>
   <body>
      <jsp:include page="../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../header.jsp">
         <jsp:param name="utenteInSessione" value="utenteInSessione" />
      </jsp:include>
      <div id="visualizzaScadenzarioCalendar" class="divHeightScreen">
         <div class="container">
            <div class="form-row mt-5">
               <div class="col-md-12 mb-5">
                  <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                     <div class="it-header-block">
                        <h2 class="text-uppercase">Scadenzario</h2>
                     </div>
                  </div>
               </div>
            </div>
            <div id="divCalendar"></div>
         </div>
      </div>
      <jsp:include page="../footer.jsp"></jsp:include>
   </body>
</html>

https://ui.toast.com/tui-calendar