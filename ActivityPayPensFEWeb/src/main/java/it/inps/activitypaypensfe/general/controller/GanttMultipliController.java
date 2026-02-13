package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.GanttMultipliLogic;
import it.inps.activitypaypensfe.general.model.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/ganttMultipli")
public class GanttMultipliController {

    @Autowired
    private GanttMultipliLogic ganttMultipliLogic;

    @Autowired
    private ObjectMapper objectMapper;

    @PostMapping(value = "/estraiGanttMultipli")
    public Map<String, Object> estraiGanttMultipli(HttpServletRequest request,
                                                        @RequestParam(value = "nome", required = false) String nome,
                                                        @RequestParam(value = "utenteCreatore", required = false) String utenteCreatore,
                                                        @RequestParam(value = "dataInizio", required = false) String dataInizio,
                                                        @RequestParam(value = "dataFine", required = false) String dataFine,
                                                        @RequestParam(value = "statoGantt", required = false) String statoGantt,
                                                        @RequestParam(value = "visibile", required = false) String visibile,
                                                        @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                        @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.ganttMultipliLogic.estraiGanttMultipli(request, nome, utenteCreatore, dataInizio, dataFine, statoGantt, visibile, paginaCorrente, numeroElementiPerPagina);
    }


    @PostMapping(value = "/estraiTuttiGliStatiDelGantt")
    public Map<String, Object> estraiTuttiGliStatiDelGantt(HttpServletRequest request,
                                                           @RequestParam(value = "id", required = false) String id,
                                                           @RequestParam(value = "descrizione", required = false) String descrizione,
                                                           @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                           @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {
        return this.ganttMultipliLogic.estraiTuttiGliStatiDelGantt(request, id, descrizione, paginaCorrente, numeroElementiPerPagina);
    }


    @PostMapping(value = "/estraiGanttDaModificareById")
    public Map<String, Object> estraiGanttDaModificareById(HttpServletRequest request, @RequestParam(value = "idGanttDaModificare", required = false) String idGanttDaModificare) throws ActivityPayPensFEException {

        return this.ganttMultipliLogic.estraiGanttDaModificareById(request, idGanttDaModificare);
    }


    @PostMapping(value = "/salvaStatoGanttInApprovato")
    public Map<String, Object> salvaStatoGanttInApprovato(HttpServletRequest request, @RequestParam("idGanttDaApprovare") String idGanttDaApprovare) throws Exception {
        return this.ganttMultipliLogic.salvaStatoGanttInApprovato(request, idGanttDaApprovare);
    }


    @PostMapping(value = "/salvaGanttInCreazione")
    public Map<String, Object> salvaGanttInCreazione(HttpServletRequest request,
                                                     @RequestParam("nomeGantt") String nomeGantt,
                                                     @RequestParam("dataPubblicazioneGantt") String dataPubblicazione,
                                                     @RequestParam("dataTestGantt") String dataTest,
                                                     @RequestParam("dataProduzioneGantt") String dataProduzione,
                                                     @RequestParam("statoGantt") String statoJson,
                                                     @RequestParam("prioritaGantt") String prioritaJson,
                                                     @RequestParam("direzioneGantt") String direzioneJson,
                                                     @RequestParam("listaApplicazioniGantt") String applicazioniJson,
                                                     @RequestParam("listaReferentiGantt") String referentiJson,
                                                     @RequestParam("listaGruppiGantt") String gruppiJson,
                                                     @RequestParam("listaAttivitaGantt") String attivitaJson,
                                                     @RequestParam(value = "files", required = false) MultipartFile[] files) throws Exception {
        try {
            return convertiCommonJsonToDTOPerLogicImpl(request, nomeGantt, dataPubblicazione, dataTest, dataProduzione, statoJson,
                    prioritaJson, direzioneJson, applicazioniJson, referentiJson, gruppiJson, attivitaJson, files, null);
        }catch (Exception ex){
            Map<String,Object> responseConErroreLetturaFile = new HashMap<>();
            responseConErroreLetturaFile.put("result", false);
            responseConErroreLetturaFile.put("message", "Errore durante il Salvataggio del Gantt. Ricontrolla i dati inseriti");
            return responseConErroreLetturaFile;

        }
    }


    @PostMapping(value = "/salvaGanttInModifica")
    public Map<String, Object> salvaGanttInModifica(HttpServletRequest request,
                                                    @RequestParam("nomeGantt") String nomeGantt,
                                                    @RequestParam("dataPubblicazioneGantt") String dataPubblicazione,
                                                    @RequestParam("dataTestGantt") String dataTest,
                                                    @RequestParam("dataProduzioneGantt") String dataProduzione,
                                                    @RequestParam("statoGantt") String statoJson,
                                                    @RequestParam("prioritaGantt") String prioritaJson,
                                                    @RequestParam("direzioneGantt") String direzioneJson,
                                                    @RequestParam("listaApplicazioniGantt") String applicazioniJson,
                                                    @RequestParam("listaReferentiGantt") String referentiJson,
                                                    @RequestParam("listaGruppiGantt") String gruppiJson,
                                                    @RequestParam("listaAttivitaGantt") String attivitaJson,
                                                    @RequestParam(value = "files", required = false) MultipartFile[] files,
                                                    @RequestParam("idGanttDaModificare") String idGanttDaModificare) throws Exception {

        try {
            return convertiCommonJsonToDTOPerLogicImpl(request, nomeGantt, dataPubblicazione, dataTest, dataProduzione, statoJson,
                    prioritaJson,direzioneJson,applicazioniJson, referentiJson, gruppiJson,attivitaJson, files, idGanttDaModificare);
        }catch (Exception ex){
            Map<String,Object> responseConErroreLetturaFile = new HashMap<>();
            responseConErroreLetturaFile.put("result", false);
            responseConErroreLetturaFile.put("message", "Errore durante il Salvataggio del Gantt. Ricontrolla i dati inseriti");
            return responseConErroreLetturaFile;

        }

    }

    @PostMapping(value = "/eliminaInteroGanttById")
    public Map<String, Object> eliminaInteroGanttById(HttpServletRequest request, @RequestParam(value = "idGantt", required = false) Long idGantt) throws ActivityPayPensFEException, JsonProcessingException {
        return this.ganttMultipliLogic.eliminaInteroGanttById(request, idGantt);
    }


    @PostMapping(value = "/cercaGanttCondivisiByNome")
    public Map<String, Object> cercaGanttCondivisiByNome(HttpServletRequest request,
                                                   @RequestParam(value = "nomeGantt", required = false) String nomeGantt) throws ActivityPayPensFEException {

        return this.ganttMultipliLogic.cercaGanttCondivisiByNome(request, nomeGantt);
    }



    @PostMapping(value = "/estraiTuttiGantt")
    public Map<String, Object> estraiTuttiGantt(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.ganttMultipliLogic.estraiTuttiGantt(request);
    }



    public Map<String, Object> convertiCommonJsonToDTOPerLogicImpl(HttpServletRequest request, String nomeGantt, String dataPubblicazione, String dataTest, String dataProduzione, String statoJson, String prioritaJson, String direzioneJson, String applicazioniJson, String referentiJson, String gruppiJson, String attivitaJson, MultipartFile[] files, String idGanttDaModificare) throws Exception {
        StatoGanttDTO statoGanttDTO = objectMapper.readValue(statoJson, StatoGanttDTO.class);
        PrioritaDTO prioritaDTO = objectMapper.readValue(prioritaJson, PrioritaDTO.class);
        DirezioneDTO direzioneDTO = objectMapper.readValue(direzioneJson, DirezioneDTO.class);
        List<ApplicazioneDTO> listaApplicazioniDto = objectMapper.readValue(applicazioniJson, new TypeReference<List<ApplicazioneDTO>>() {});
        List<ReferenteDTO> listaReferentiDTO = objectMapper.readValue(referentiJson, new TypeReference<List<ReferenteDTO>>() {});
        List<GruppoDTO> listaGruppiDTO = objectMapper.readValue(gruppiJson, new TypeReference<List<GruppoDTO>>() {});
        List<DettaglioAttivitaDTO> listaAttivitaDTO = objectMapper.readValue(attivitaJson, new TypeReference<List<DettaglioAttivitaDTO>>() {});
        List<Map<String, Object>> listaRaw = objectMapper.readValue(attivitaJson, new TypeReference<List<Map<String, Object>>>() {});
        // Ciclo parallelo tra listaRaw e listaAttivitaDTO per impostare idStatoAttivita
        for (int i = 0; i < listaAttivitaDTO.size(); i++) {
            Object rawValue = listaRaw.get(i).get("idStatoAttivita");
            if (rawValue != null) {
                listaAttivitaDTO.get(i).setIdStatoAttivita(Long.valueOf(rawValue.toString()));
            }
        }
        if(idGanttDaModificare == null){
            return this.ganttMultipliLogic.salvaGanttInCreazione(request, nomeGantt, dataPubblicazione, dataTest, dataProduzione, statoGanttDTO, prioritaDTO, direzioneDTO, listaApplicazioniDto, listaReferentiDTO, listaGruppiDTO, listaAttivitaDTO, files);
        }else {
            return this.ganttMultipliLogic.salvaGanttInModifica(request, nomeGantt, dataPubblicazione, dataTest, dataProduzione, statoGanttDTO, prioritaDTO, direzioneDTO, listaApplicazioniDto, listaReferentiDTO, listaGruppiDTO, listaAttivitaDTO, files,idGanttDaModificare);
        }
    }

}
