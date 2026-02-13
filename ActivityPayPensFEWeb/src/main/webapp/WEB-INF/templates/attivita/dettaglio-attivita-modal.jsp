<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page contentType="text/html; charset=UTF-8" %>
      <style type="text/css">
         #modalDettaglioAttivita .heigthAuto {
              height: auto!important;
         }
         #modalDettaglioAttivita .whiteSpaceBreak {
         white-space: break-spaces;
         }
      </style>
      <div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="modalDettaglioAttivita" data-keyboard="false" data-backdrop="static">
         <div class="modal-dialog modal-lg" role="document">
            <div class="modal-content">
               <div class="modal-header">
                  <h5 class="modal-title">Dettaglio Attivita</h5>
                  <button class="close" type="button" data-dismiss="modal" aria-label="Close">
                     <svg class="icon">
                        <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
                     </svg>
                  </button>
               </div>
               <div class="modal-body heigthAuto">
                  <div class="form-row">
                     <div class="col-md-12">
                        <div class="card-wrapper">
                           <div class="card">

                                <div class="card-body heigthAuto ">
                                    <div class="form-row mt-12">
                                        <h5 id="titolo" class="card-title whiteSpaceBreak text-uppercase mt-3" ></h5>
                                    </div>
                                    <hr class="hr" />
                                    <div class="form-row mt-6 card-text">
                                        <div class="col-md-5">
                                            Data Inizio
                                            <span id="spanDataInizio" class="font-weight-bold"></span>
                                        </div>
                                        <div class="vr"></div>
                                        <div class="col-md-7">
                                            Data fine
                                            <span id="spanDataFine" class="font-weight-bold"></span>
                                        </div>
                                    </div>
                                    <hr class="hr" />
                                    <div class="form-row mt-12 card-text">
                                        <div class="col-md-5">
                                            <p class="card-text whiteSpaceBreak mt-6">Stato Attività: <span id="statoAttivita" class="font-weight-bold"></span></p>
                                        </div>
                                        <div class="col-md-7">
                                            <p class="card-text whiteSpaceBreak mt-6">Data aggiornamento stato: <span id="dataModificaStato" class="font-weight-bold"></span></p>
                                        </div>
                                    </div>
                                    <hr class="hr" />
                                    <div class="form-row mt-12 card-text">
                                        <div class="col-md-12">
                                            <p class="card-text whiteSpaceBreak mt-12">Descrizione: <span id="descrizione" class="font-weight-bold"></span></p>
                                        </div>
                                    </div>
                                    <hr class="hr" />
                                    <div class="form-row mt-12 card-text">
                                        <div class="col-md-12">
                                            <p class="card-text whiteSpaceBreak mt-12">Job Collegati: <span id="jobCollegati" class="font-weight-bold">${param.jobCollegati}</span></p>
                                        </div>
                                    </div>
                                    <hr class="hr" />
                                    <div class="form-row mt-6 card-text">
                                        <div class="col-md-12">
                                            <p class="card-text whiteSpaceBreak mt-12">Gruppo di Lavoro: <span id="gruppoLavoro" class="font-weight-bold">${param.gruppoLavoro}</span></p>
                                        </div>
                                    </div>
                                    <hr class="hr" />
                                    <div>
                                        <p style="padding-top:40px; padding-bottom:-10px;">
                                            <span class="card-signature"  style="text-align: center;">Autore: &nbsp;<span id="autore" class="text-uppercase">${param.autore}</span></span>
                                        </p>
                                    </div>
                                </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="modal-footer">
                  <button class="btn btn-outline-primary btn-sm" type="button" data-dismiss="modal">Chiudi</button>
               </div>
            </div>
         </div>
      </div>