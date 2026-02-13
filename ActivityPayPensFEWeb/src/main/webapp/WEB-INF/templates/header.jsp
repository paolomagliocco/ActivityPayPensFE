<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<style>
#header .borderNone {
    border: none!important;
}
#header .customLabel {
    //font-size: 20px!important;
    font-weight: 600!important;
}
#header .borderNone {
    border: none!important;
}
#header .marginRigthZero {
    margin-right: 0px!important;
}
#header .widthDropDownAmministratore {
    min-width: 280px !important;
}
</style>
<div id="header" class="it-header-slim-wrapper theme-light" style="border-bottom: none!important;">
   <div class="it-header-slim-wrapper theme-light borderNone">
      <div class="container">
         <div class="row">
            <div class="col-12">
               <div class="it-header-slim-wrapper-content">
                  <div class="nav-mobile">
                     <nav aria-label="Navigazione accessoria">
                        <a class="it-opener d-lg-none" data-toggle="collapse" href="#menu1b" role="button" aria-expanded="false" aria-controls="menu4">
                           <span>Men&ugrave;</span>
                           <svg class="icon">
                              <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-expand"></use>
                           </svg>
                        </a>
                        <div class="link-list-wrapper collapse float-sm-left" id="menu1b">
                           <ul class="link-list borderNone">
                         <!--     <li> <a href="${pageContext.request.contextPath}/" class="customLabel" style="text-decoration: none;">LOGIN</a></li>   -->
                              <c:if test="${utenteInSessione ne null}">
                                 <li>
                                     <a href="${pageContext.request.contextPath}/home/home.html" class="customLabel">HOME</a>
                                 </li>
                                 <c:if test="${sessionScope.utenteRegistrato.tipoProfiloUtenteDTO.descrizione eq 'User'}">
                                     <li>
                                        <a href="${pageContext.request.contextPath}/dashboard/user/dashboard-user.html" class="customLabel">DASHBOARD PERSONALE USER</a>
                                     </li>
                                 </c:if>
                                 <c:if test="${sessionScope.utenteRegistrato.tipoProfiloUtenteDTO.descrizione eq 'Supervisor'}">
                                     <li>
                                        <a href="${pageContext.request.contextPath}/dashboard/supervisor/dashboard-supervisor.html" class="customLabel">DASHBOARD PERSONALE SUPERVISOR</a>
                                     </li>
                                 </c:if>
                                 <c:if test="${sessionScope.utenteRegistrato.tipoProfiloUtenteDTO.descrizione eq 'Admin'}">
                                     <li>
                                         <a href="${pageContext.request.contextPath}/dashboard/admin/dashboard-admin.html" class="customLabel">DASHBOARD PERSONALE ADMIN</a>
                                     </li>
                                 </c:if>
                                 <c:if test="${utenteInSessione.isAmministratore}">
                                     <li>
                                        <div class="dropdown">
                                           <a class="btn btn-dropdown dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                              <span class="customLabel marginRigthZero">AMMINISTRATORE</span>
                                              <svg class="icon-expand icon icon-sm icon-primary">
                                                 <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-expand"></use>
                                              </svg>
                                           </a>
                                           <div class="dropdown-menu widthDropDownAmministratore" aria-labelledby="dropdownMenuLink">
                                              <div class="link-list-wrapper">
                                                 <a class="list-item" href="${pageContext.request.contextPath}/amministratore/gestioneDestinatari.html"><span>Gestione Indirizzi Mail</span></a>
                                                 <a class="list-item" href="${pageContext.request.contextPath}/amministratore/gestioneMail.html"><span>Gestione Mail</span></a>
                                                 <a class="list-item" href="${pageContext.request.contextPath}/amministratore/gestioneStoricoEmail.html"><span>Gestione Storico Mail</span></a>
                                                 <a class="list-item" href="${pageContext.request.contextPath}/amministratore/gestioneGanttMultipli.html"><span>Gestione Gantt Multipli</span></a>
                                                 <a class="list-item" href="${pageContext.request.contextPath}/amministratore/gestioneAnagraficaGruppi.html"><span>Gestione Anagrafica Gruppi</span></a>
                                              </div>
                                           </div>
                                        </div>
                                     </li>
                                 </c:if>
                              </c:if>
                           </ul>
                        </div>
                     </nav>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
</div>