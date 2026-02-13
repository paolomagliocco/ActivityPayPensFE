<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page contentType="text/html; charset=UTF-8" %>
<style type="text/css">
    #componentiGruppoContainer, #referentiGruppoContainer{
        display: flex;
        flex-direction: column;
        align-items: center; /* Centra orizzontalmente */
        justify-content: center; /* Centra verticalmente */
        text-align: center; /* Centra il testo interno */
    }
</style>
<script>
   var CONTEXT_PATH = '${pageContext.request.contextPath}';
</script>
<div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="modificaGruppoModal" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 id="titolo" class="modal-title"></h5>
            <button class="close" type="button" aria-label="Close" onclick="$('#modificaGruppoModal').modal('hide');" >
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>
         <div class="modal-body">
            <div class="form-row">
                <div class="form-group col-md-12">
                    <label class="font-weight-bold w-100 active">Nome <span class="asterisco">*</span></label>
                    <textarea type="textarea" id="nomeGruppo" name="nomeGruppo" class="form-control" rows="1" cols="50" placeholder="Inserire Nome"></textarea>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group col-md-12">
                    <label class="font-weight-bold w-100 active">Indirizzo Email <span class="asterisco">*</span></label>
                    <textarea type="textarea" id="emailGruppo" name="emailGruppo" class="form-control" rows="1" cols="50" placeholder="Inserire Indirizzo Email"></textarea>
                </div>
            </div>

            <div id="idDivCollapseComponentiGruppo" class="collapse-div collapse-background-active" role="tablist">
               <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapseComponentiGruppo" aria-expanded="true" aria-controls="collapseComponentiGruppo">
                   CERCA I COMPONENTI CHE DEVONO FORMARE IL GRUPPO
                  </button>
               </div>
               <div id="collapseComponentiGruppo" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                       <div id="componentiGruppoContainer" class="mt-3">

                           <div id="listaComponentiPerGruppo" class="col-md-12 text-center"></div>
                            <button id="btnRicercaComponentiDelGruppo" class="btn btn-outline-primary btn-lg btn-icon">
                              <span class="rounded-icon">
                                <svg class="icon cursorPointer">
                                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                                </svg>
                              </span>
                              Cerca i Componenti
                            </button>
                       </div>
                  </div>
               </div>
            </div>

          <!-- Separatore -->
          <hr class="my-4">

            <div id="idDivCollapseReferentiGruppo" class="collapse-div collapse-background-active" role="tablist">
               <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapseReferentiGruppo" aria-expanded="true" aria-controls="collapseComponentiGruppo">
                   CERCA I REFERENTI [RESPONSABILI] DEL GRUPPO
                  </button>
               </div>
               <div id="collapseReferentiGruppo" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                       <div id="referentiGruppoContainer" class="mt-3">

                           <div id="listaReferentiGruppo" class="col-md-12 text-center"></div>
                            <button id="btnRicercaReferentiDelGruppo" class="btn btn-outline-primary btn-lg btn-icon">
                              <span class="rounded-icon">
                                <svg class="icon cursorPointer">
                                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                                </svg>
                              </span>
                              Cerca i Referenti
                            </button>
                       </div>
                  </div>
               </div>
            </div>

         </div>
         <br>
         <div class="modal-footer">
            <div class="form-row">
                <div class="col-md-12 text-center">
                    <button id="btnCloseGruppo" type="button" class="btn btn-outline-primary btn-sm" onclick="$('#modificaGruppoModal').modal('hide');" aria-label="Close">Chiudi</button>
                    <button id="btnResetGruppo" type="button" class="btn btn-secondary btn-sm">Reset</button>
                    <button id="btnSalvaGruppo" type="button" class="btn btn-primary btn-sm">Salva</button>
                </div>
            </div>
         </div>
      </div>
   </div>
</div>