<%@ page contentType="text/html; charset=UTF-8" %>
<style type="text/css">
   #footer {
   background-color: #0a3052;
   min-height: 250px;
   font-size: 13px;
   }
   #footer .colorFooter {
   color: white;
   }
   #footer .textDecorationNone {
   text-decoration: none;
   }
   #footer .borderBottom {
   border-bottom: 1px solid #c2e2f0!important;
   }
   #footer .logo {
   height: 81pt;
   max-width: 76px;
   width: 100%;
   }
   #footer .iconeSottoSede {
   background: none!important;
   colo: white;
   fill: white !important;
   }
</style>
<footer id="footer" class="text-center pt-5">
   <div class="container">
      <div class="row">
         <div class="col-xl-9 col-sm-6">
            <a href="${pageContext.request.contextPath}/home/home.html">
              <img class="logo" src="${pageContext.request.contextPath}/images/INPS_logo.png" alt="Logo INPS">
              <span class="fw-bolder colorFooter">
                Versione: ${applicationScope.appVersion}
              </span>
            </a>
         </div>
         <div class="col-xl-3 col-sm-6">
            <p class="colorFooter">
               <span class="fw-bolder colorFooter">Sede Legale: Via Ciro il Grande, 21</span>
               <br>
               <span class="fw-bolder colorFooter">00144 Roma</span>
               <br>
               <span class="fw-bolder colorFooter">P.IVA 02121151001</span>
            </p>
         </div>
      </div>
   </div>
   <div class="mt-4 mb-4 borderBottom"> </div>
   <div class="d-inline">
      <img src="${pageContext.request.contextPath}/images/img-istituzionale-footer.png" alt="INPS logo">
   </div>
   <div class="d-inline">
      <a class="colorFooter textDecorationNone">www.inps.gov.it</a>
   </div>
   <div class="d-inline ms-2 colorFooter">
      <span> - Istituto Nazionale Previdenza Sociale. Tutti i diritti riservati. </span>
   </div>
   <div class="pb-4"></div>
</footer>