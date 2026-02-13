<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
      <script>
         var CONTEXT_PATH = '${pageContext.request.contextPath}';
         var LIST_SIZE = '${listSize}';
         var PAGINA_CORRENTE = '${paginaCorrente}';
         var ELEMENTI_PER_PAGINA_SELEZIONATI = '${elementiPerPaginaSelezionati}';
      </script>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/paginazione/paginazione-attivita-supervisor.js"></script>
   </head>
   <body>
   <c:if test="${listSize ne null && listSize ne '' && listSize ne 0 && listSize > 9}">
      <div id="${idDivPaginazione}">
         <div class="form-row">
            <div class="col-md-4" id="divElementiPerPagina"></div>
            <div class="col-md-7" id="divPagine"></div>
            <div class="col-md-1" id="divJumpToPage"></div>
         </div>
         <div class="form-row" id="divRiepilogoPagine"></div>
      </div>
   </c:if>