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

    .rowGanttCondiviso{
      background-color: #e7f3ff;
      transition: background-color 0.3s ease;
    }

    .rowGanttCondiviso:hover{
      background-color: #d4e8f8;
    }

    .hr-blu {
        border: 0;
        border-top: 1px solid #0066cc;
        opacity: 1;
    }

    /* Centra orizzontalmente tutto il contenuto della card */
    #idGanttOriginario .card-body {
        display: flex;
        flex-direction: column;
        align-items: center;  /* centra realmente tutto */
        text-align: center;
    }

    /* Rimuove eventuali margini laterali che spostano il contenuto */
    #idGanttOriginario .card-body > div {
        width: 100%;
    }
    </style>
</style>
<script>
   var CONTEXT_PATH = '${pageContext.request.contextPath}';
</script>
<div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="modificaAttivitaModal" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 id="titolo" class="modal-title"></h5>
            <button class="close" type="button" data-dismiss="modal" aria-label="Close" onclick="$('#modificaAttivitaModal').modal('hide');" >
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>
         <div class="modal-body">
            <div class="form-row align-items-center">
                 <div id='divAggiungiSottoattivita' class='col-md-8'></div>
                 <div class='col-md-4'>
                    <div class='form-check'>
                        <input id='checkboxAttivitaEstemporanea' type='checkbox'>
                        <label for='checkboxAttivitaEstemporanea' class='font-weight-bold w-100'>Attività Estemporanea</label>
                    </div>
                </div>
            </div>
              <!-- <div class="form-group col-md-6" style="margin-top:33px;"> -->
                  <!--  <label class="font-weight-bold w-100 active">Numero Progressivo</label>  -->
                    <input type="hidden" id="idProgressivo" name="progressivo" min="1" readonly>
               <!-- </div> -->
            <br/><br/>
            <div class="form-row">
                <div class="form-group col-md-12">
                    <label class="font-weight-bold w-100 active">Titolo <span class="asterisco">*</span></label>
                    <textarea type="textarea" id="txtTitolo" name="txtTitolo" class="form-control" rows="1" cols="50" placeholder="Inserire Titolo"></textarea>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="dataInizio">Data Inizio <span class="asterisco">*</span></label>
                    <input type="date" id="dataInizio">
                </div>
                <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="oraInizio">Ora Inizio <span class="asterisco">*</span></label>
                    <input class="form-control" id="oraInizio" type="time">
                </div>
               <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="dataFine">Data Fine <span class="asterisco">*</span></label>
                    <input type="date" id="dataFine" name="dataFine">
               </div>
               <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="oraFine">Ora Fine <span class="asterisco">*</span></label>
                    <input class="form-control" id="oraFine" type="time">
               </div>
            </div>

            <div class="form-row"">
                <div class="form-group col-md-12">
                     <label class="font-weight-bold w-100 active" for="txtDescrizione">Descrizione <span class="asterisco">*</span></label>
                     <textarea type="textarea" id="txtDescrizione" name="txtDescrizione" class="form-control" rows="2" cols="50" placeholder="Inserire Descrizione"></textarea>
                </div>
            </div>

           <div class="form-row">
                <div class="form-group col-md-6">
                    <label class="font-weight-bold w-100 active">Stato Attività <span class="asterisco">*</span></label>
                    <div class="select-wrapper">
                        <select id="selectStatoAttivita" class="select-wrapper cursorAuto ">
                            <option value="0">Seleziona Stato Attività</option>
                            <c:forEach items="${tipoStatoAttivitaList}" var="row">
                                <option value="${row.id}">${row.descrizione}</option>
                            </c:forEach>
                        </select>
                    </div>
                </div>
                <div class="form-group col-md-6">
                    <label class="font-weight-bold w-100 active">Prototipo Mail Associato </label>
                    <div class="select-wrapper">
                        <select id="idSelectPrototipoMail" class="form-control-plaintext btn">
                        </select>
                    </div>
                </div>
           </div>

            <div class="form-row">
                <div class="form-group col-md-12">
                     <label class="font-weight-bold w-100 active" for="idNote">Note</label>
                     <textarea type="textarea" id="idNote" name="idNote" class="form-control" rows="1" cols="50" placeholder="Inserire Note"></textarea>
                </div>
            </div>

            <div class="form-row justify-content-center">
                <div class="col-md-4 text-center">
                    <label class="font-weight-bold w-100 active">Percentuale Avanzamento</label>
                    <input  type="text"
                            id="idPercentualeAvanzamento"
                            class="form-control text-center"
                            style="width: 100px; margin: 0 auto;"
                            value="0%" placeholder="0%">
                </div>
            </div

            <hr class="hr-blu">

            <!-- ===================== SEZIONE GRUPPI DI COMPETENZA ===================== -->
            <div class="form-row text-center">
                    <div class="col-md-12 text-center mt-3">
                      <h5 class="font-weight-bold text-center">Gruppi associati a questa Attività </h5>
                    </div>
                     <div class="card border-info">
                       <div class="card-body p-3 text-center" id="gruppiAssociatiSuAttivita">
                         <!-- I gruppi saranno aggiunti qui via JS -->
                         <p class="text-muted mb-0 text-center">Nessun gruppo selezionato</p>
                       </div>
                     </div>
            </div>

            <hr class="hr-blu">

            <!-- ===== SEZIONE ATTIVITÀ COLLEGATE - PREDECESSORE / SUCCESSORE ========= -->
            <div id="idDivCollapseAttivitaPrecSucc" class="collapse-div collapse-background-active" role="tablist">
                   <div class="collapse-header" id="heading1-sc1">
                      <button data-toggle="collapse" data-target="#collapseAttivitaCollegate" aria-expanded="true" aria-controls="collapseGanttCondivisi">
                       CERCA E COLLEGA LE ATTIVITA PREDECESSORE E SUCCESSORE
                      </button>
                   </div>

                <div id="collapseAttivitaCollegate" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
                    <div class="row mt-2">
                        <!-- ===== ATTIVITÀ PREDECESSORE ===== -->
                        <div class="col-md-6 mb-3">
                            <label class="font-weight-bold w-100 text-center">Attività Predecessore</label>

                            <div id="contenitorePredecessori">
                                <p class="text-muted text-center" id="placeholderPredecessori">nessuna attività</p>
                            </div>
                        </div>

                        <!-- ===== ATTIVITÀ SUCCESSORE ===== -->
                        <div class="col-md-6 mb-3">
                            <label class="font-weight-bold w-100 text-center">Attività Successore</label>

                            <div id="contenitoreSuccessori">
                                <p class="text-muted text-center" id="placeholderSuccessori">nessuna attività</p>
                            </div>
                        </div>
                    </div>

                    <!-- Bottone centrale -->
                    <div class="text-center mt-2 mb-1">
                        <button id="btnCollegaAttivita" type="button" class="btn btn-outline-primary">
                            <svg class="icon icon-xs me-1">
                                <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-link"></use>
                            </svg>
                            Collega le Attività
                        </button>
                    </div>
                </div>
            </div> <br>

            <hr class="hr-blu">

            <div class="form-row text-center">
                    <div class="col-md-12 text-center mt-3">
                      <h5 class="font-weight-bold text-center">Gantt di Origine</h5>
                    </div>
                     <div class="card border-info">
                       <div class="card-body p-3 text-center" id="idGanttOriginario">
                         <!-- Il Gantt di Origine dell attività verrà aggiunto dinamicamente -->
                         <p class="text-muted mb-0 text-center">Gantt Generale Predefinito</p>
                       </div>
                     </div>
            </div>

            <hr class="hr-blu">

         <!-- ===================== SEZIONE GANTT CONDIVISI ===================== -->
         <div id="idDivCollapseGanttCondivisi" class="collapse-div collapse-background-active" role="tablist">
               <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapseGanttCondivisi" aria-expanded="true" aria-controls="collapseGanttCondivisi">
                   CERCA GANTT SUI QUALI CONDIVIDERE QUESTA ATTIVITA
                  </button>
               </div>
               <div id="collapseGanttCondivisi" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                       <div id="ganttCondivisiContainer" class="mt-3">

                           <div id="listaGanttCondivisi" class="col-md-12 text-center"></div>
                           <div class="row">
                             <div class="col-12 text-center">
                                 <button id="btnRicercaGanttCondivisi" type="button" class="btn btn-outline-primary btn-sm">Cerca i Gantt</button>
                             </div>
                           </div>
                       </div>
                  </div>
               </div>
         </div>
         </div>

         <div class="modal-footer">
            <div class="form-row">
                <div class="col-md-12 text-center">
                    <button type="button" class="btn btn-outline-primary btn-sm" onclick="$('#modificaAttivitaModal').modal('hide');" aria-label="Close">Chiudi</button>
                    <button id="btnReset" type="button" class="btn btn-secondary btn-sm">Reset</button>
                    <button id="btnSalva" type="button" class="btn btn-primary btn-sm">Salva</button>
                    <button id="btnElimina" type="button" class="btn btn-danger btn-sm">Elimina</button>
                </div>
            </div>
         </div>
      </div>
   </div>
</div>