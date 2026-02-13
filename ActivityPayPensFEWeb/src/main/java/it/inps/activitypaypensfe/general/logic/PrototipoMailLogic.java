package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.GanttConContenutoDTO;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface PrototipoMailLogic {

    Map<String, Object> ricercaMail(HttpServletRequest request, String id, String alias, String oggetto, String testo, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> eliminaPrototipoMailById(HttpServletRequest request, String id) throws ActivityPayPensFEException;

    Map<String, Object> salvaPrototipoMail(HttpServletRequest request, String idMail, String alias, String destinatariA, String destinatariCC, String destinatariCCN, String oggetto, String testo, String note) throws ActivityPayPensFEException;

    Map<String, Object> inviaMail(HttpServletRequest request, MultipartFile[] multipartFiles, String destinatariA, String destinatariCC, String destinatariCCN, String oggetto, String testo) throws ActivityPayPensFEException;

    Map<String, Object> inviaMailDiSalvataggioGantt(HttpServletRequest request, String titoloGantt, String statoGantt, String prioritaGantt,
                                                    String direzioneGantt, String nomeUtenteCreatore, String destinatariA, String destinatariCC, String oggetto) throws ActivityPayPensFEException;

}
