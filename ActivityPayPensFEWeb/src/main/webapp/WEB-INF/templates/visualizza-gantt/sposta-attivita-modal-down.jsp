<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page contentType="text/html; charset=UTF-8" %>
<style type="text/css">
    #modificaAttivitaModal .marginBottomZero {
        margin-bottom: 0px!important;
    }
    #modificaAttivitaModal .form-group label.active{
        font-size: 1rem;
        padding: 0;
    }

    #modificaAttivitaModal .select-wrapper{
        border-bottom: 1px solid black;
    }

    .custom-radio {
        width: 0.7rem;  /* Aumenta la dimensione del pallino */
        height: 0.7rem;
        transform: scale(1.5); /* Ingrossa il radio button */
        margin-right: 20px; /* Aggiunge spazio accanto al titolo */
    }

    .form-check-label {
        font-weight: bold;
        color: #0056b3; /* Blu INPS */
        font-size: 1.1rem;
        cursor: pointer;
    }
    </style>
</style>
<script>
   var CONTEXT_PATH = '${pageContext.request.contextPath}';
</script>
<div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="spostaAttivitaModalDown" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content">
         <div class="modal-header">
         <h4 class="modal-title">ORDINAMENTO [DOWN] ATTIVITA</h4>
            <button class="close" type="button" data-dismiss="modal" aria-label="Close" onclick="$('#modificaAttivitaModal').modal('hide');" >
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>

         <div class="modal-body">
           <div id="idSottotitolo">
              <h6 class="modal-title center-text">SPOSTA LA TUA ATTIVITA VERSO
                    <svg class="icon">
                       <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-arrow-down-circle"></use>
                    </svg> E DECIDI DOVE INSERIRLA</h6>
           </div>
            <div class="container mt-4">
                <h4 id="titoloAttivitaDown"></h4>
                <br/>
            </div>
            <div id="divListaAttivitaParalleleDown" class="mt-3">
               <!-- Qui verranno inserite le attività -->
            </div>
         </div>
         <div class="modal-footer">
            <div class="form-row">
                <div class="col-md-12 text-center">
                    <button type="button" class="btn btn-outline-primary btn-sm" onclick="$('#spostaAttivitaModalDown').modal('hide');" aria-label="Close">Chiudi</button>
                    <button id="btnSpostaAttivita" type="button" class="btn btn-primary btn-sm">Conferma Spostamento</button>
                </div>
            </div>
         </div>
      </div>
   </div>
</div>