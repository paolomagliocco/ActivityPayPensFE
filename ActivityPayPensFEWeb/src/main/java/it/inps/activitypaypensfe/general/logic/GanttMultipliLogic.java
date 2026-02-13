package it.inps.activitypaypensfe.general.logic;


import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

public interface GanttMultipliLogic {

    Map<String, Object> estraiGanttMultipli(HttpServletRequest request, String nome, String utenteCreatore, String dataInizio, String dataFine, String statoGantt, String visibile, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> estraiTuttiGliStatiDelGantt(HttpServletRequest request, String id, String descrizione, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> salvaGanttInCreazione(HttpServletRequest request, String nomeGantt, String dataPubblicazioneGantt, String dataTestGantt, String dataProduzioneGantt, StatoGanttDTO statoGantt,
                                   PrioritaDTO prioritaDTO, DirezioneDTO direzioneDTO, List<ApplicazioneDTO> listaApplicazioniGantt,
                                   List<ReferenteDTO> listaReferentiGantt, List<GruppoDTO> listaGruppiGanttDaSalvare, List<DettaglioAttivitaDTO> listaAttivitaGantt, MultipartFile[] multipartFile) throws Exception;

    Map<String, Object> salvaGanttInModifica(HttpServletRequest request, String nomeGantt, String dataPubblicazioneGantt, String dataTestGantt, String dataProduzioneGantt, StatoGanttDTO statoGantt,
                                             PrioritaDTO prioritaDTO, DirezioneDTO direzioneDTO, List<ApplicazioneDTO> listaApplicazioniGantt,
                                             List<ReferenteDTO> listaReferentiGantt, List<GruppoDTO> listaGruppiGanttDaSalvare, List<DettaglioAttivitaDTO> listaAttivitaGantt, MultipartFile[] multipartFile, String idGanttDaModificare) throws Exception;

    Map<String, Object> estraiGanttDaModificareById(HttpServletRequest request, String idGanttDaModificare) throws ActivityPayPensFEException;

    Map<String, Object> salvaStatoGanttInApprovato(HttpServletRequest request, String idGanttDaApprovare) throws ActivityPayPensFEException;

    Map<String, Object> eliminaInteroGanttById(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException;

    Map<String, Object> cercaGanttCondivisiByNome(HttpServletRequest request, String nomeGantt) throws ActivityPayPensFEException;

    Map<String, Object> estraiTuttiGantt(HttpServletRequest request) throws ActivityPayPensFEException;
}
