<%@ page contentType="text/html; charset=UTF-8" %>
<style type="text/css">
 #nomeApplicativo .titolo {
       color: #06c;
       text-align: left;
   }
   #nomeApplicativo .logo {
   height: 120pt;
   max-width: 120px;
   width: 100%;
   }
</style>
<div id="nomeApplicativo" class="pt-3 pb-3">
   <div class="form-row">
      <div class="col-md-2 col-sm-3">
        <a href="${pageContext.request.contextPath}/home/home.html">
          <img class="logo" src="${pageContext.request.contextPath}/images/INPS_logo_positivo.png" alt="Logo INPS">
        </a>
      </div>
      <div class="col-md-6 col-sm-9">
         <h1 class="display-6 titolo">Attività Prestazioni Pensionistiche</h1>
         <h3 class="titolo">Pianificazione e Monitoraggio Attività</h3>
      </div>
      <div class="col-md-4 mt-3 text-center">
          <c:if test="${utenteInSessione ne null}">
            <div class="d-inline-flex">
               <div class="btn-group">
                  <button type="button" class="btn btn-primary dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                     ${utenteInSessione.nome} ${utenteInSessione.cognome}
                     <svg class="icon-expand icon icon-sm icon-light">
                        <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-expand"></use>
                     </svg>
                  </button>
                  <div class="dropdown-menu">
                     <div class="link-list-wrapper">
                        <ul class="link-list">
                           <li><a class="list-item" href=""><span>Logout</span></a></li>
                        </ul>
                     </div>
                  </div>
               </div>
            </div>
         </c:if>
      </div>
   </div>
</div>