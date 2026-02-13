package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.*;
import it.inps.activitypaypensfe.general.service.PrototipoMailService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class PrototipoMailLogicImpl implements PrototipoMailLogic {

    @Autowired
    private PrototipoMailService prototipoMailService;

    @Override
    public Map<String, Object> ricercaMail(HttpServletRequest request, String id, String alias, String oggetto, String testo, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {

        try {
            Utility.getUtenteInSessione(request);
            PrototipoMailDTO prototipoMailDTO = new PrototipoMailDTO();
            if(id != null && !id.trim().equals("")) prototipoMailDTO.setId(Long.parseLong(id.trim()));
            if(alias != null && !alias.trim().equals("")) prototipoMailDTO.setAlias(alias.trim());
            if(oggetto != null && !oggetto.trim().equals("")) prototipoMailDTO.setOggetto(oggetto.trim());
            if(testo != null && !testo.trim().equals("")) prototipoMailDTO.setTesto(testo.trim());
            if (paginaCorrente != null && !paginaCorrente.trim().equals("")) prototipoMailDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals("")) prototipoMailDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));
            return this.prototipoMailService.ricercaMail(request, prototipoMailDTO);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> eliminaPrototipoMailById(HttpServletRequest request, String id) throws ActivityPayPensFEException {

        try {
            return this.prototipoMailService.eliminaPrototipoMailById(request, Long.parseLong(id));
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> salvaPrototipoMail(HttpServletRequest request, String idMail, String alias, String destinatariA, String destinatariCC, String destinatariCCN, String oggetto, String testo, String note) throws ActivityPayPensFEException {

        try {
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            PrototipoMailDTO prototipoMailDTO = new PrototipoMailDTO();
            if(idMail != null && !idMail.trim().equals("")) { prototipoMailDTO.setId(Long.parseLong(idMail.trim())); } else { prototipoMailDTO.setId(null); }
            if (alias != null && !alias.trim().equals("")) { prototipoMailDTO.setAlias(alias.trim()); } else { prototipoMailDTO.setAlias(null); }
            if(destinatariA != null && !destinatariA.trim().equals("")) { prototipoMailDTO.setDestinatarioMailA(destinatariA.trim()); } else { prototipoMailDTO.setDestinatarioMailA(null); }
            if(destinatariCC != null && !destinatariCC.trim().equals("")) { prototipoMailDTO.setDestinatarioMailCC(destinatariCC.trim()); } else { prototipoMailDTO.setDestinatarioMailCC(null); }
            if(destinatariCCN != null && !destinatariCCN.trim().equals("")) { prototipoMailDTO.setDestinatarioMailCCN(destinatariCCN.trim()); } else { prototipoMailDTO.setDestinatarioMailCCN(null); }
            if(oggetto != null && !oggetto.trim().equals("")) { prototipoMailDTO.setOggetto(oggetto.trim()); } else { prototipoMailDTO.setOggetto(null); }
            if(testo != null && !testo.trim().equals("")) { prototipoMailDTO.setTesto(testo.trim()); } else { prototipoMailDTO.setTesto(null); }
            if (note != null && !note.trim().equals("")) { prototipoMailDTO.setNote(note.trim()); } else { prototipoMailDTO.setNote(null); }
            prototipoMailDTO.setCodiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale());
            return this.prototipoMailService.salvaPrototipoMail(request, prototipoMailDTO);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> inviaMail(HttpServletRequest request, MultipartFile[] multipartFiles, String destinatariA, String destinatariCC, String destinatariCCN, String oggetto, String testo) throws ActivityPayPensFEException {

        try {
            Utility.getUtenteInSessione(request);
            InvioMailDTO invioMailDTO = new InvioMailDTO();
            if(destinatariA != null && !destinatariA.trim().equals("")) invioMailDTO.setDestinatarioMailA(destinatariA.trim());
            if(destinatariCC != null && !destinatariCC.trim().equals("")) invioMailDTO.setDestinatarioMailCC(destinatariCC.trim());
            if(destinatariCCN != null && !destinatariCCN.trim().equals("")) invioMailDTO.setDestinatarioMailCCN(destinatariCCN.trim());
            if(oggetto != null && !oggetto.trim().equals("")) invioMailDTO.setOggetto(oggetto.trim());
            if(testo != null && !testo.trim().equals("")) invioMailDTO.setTesto(testo.trim());

            if(multipartFiles != null) {
                List<AllegatoDTO> allegatoDTOList = new ArrayList<>();
                for (MultipartFile item: multipartFiles) {
                    allegatoDTOList.add(AllegatoDTO.builder()
                            .byteArray(Utility.inputStreamToByteArray(item.getInputStream()))
                            .fileName(item.getOriginalFilename())
                            .contentType(item.getContentType())
                            .dimensioneFile(item.getSize())
                            .build());
                }
                invioMailDTO.setAllegatoList(allegatoDTOList);
            }

            return this.prototipoMailService.inviaMail(request, invioMailDTO);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> inviaMailDiSalvataggioGantt(HttpServletRequest request, String titoloGantt, String statoGantt, String prioritaGantt, String direzioneGantt, String nomeUtenteCreatore, String destinatariA, String destinatariCC, String oggetto) throws ActivityPayPensFEException {
        String testoMail = "";
        try {
            Utility.getUtenteInSessione(request);
            InvioMailDTO invioMailDTO = new InvioMailDTO();
            if (destinatariA != null && !destinatariA.trim().equals(""))
                invioMailDTO.setDestinatarioMailA(destinatariA.trim());
            if (destinatariCC != null && !destinatariCC.trim().equals(""))
                invioMailDTO.setDestinatarioMailCC(destinatariCC.trim());
            if (oggetto != null && !oggetto.trim().equals("")) invioMailDTO.setOggetto(oggetto.trim());
            if(statoGantt.equalsIgnoreCase("DA APPROVARE")) {
                 testoMail = "<h3>È stato creato un nuovo Gantt.</h3>"
                        + "<p>Di seguito, le Informazioni Generali sul Gantt: </p>"
                        + "<p><b>TITOLO:</b> " + titoloGantt + "<br/>"
                        + "<b>STATO:</b> " + statoGantt + "<br/>"
                        + "<b>PRIORITA':</b> " + prioritaGantt + "<br/>"
                        + "<b>DIREZIONE:</b> " + direzioneGantt + "<br/>"
                        + "<b>CREATO DA:</b> " + nomeUtenteCreatore + "</p>"
                        + "<p>Per visualizzare il Gantt clicca qui: "
                        + "<a href='http://localhost:8081/ActivityPayPensFE/amministratore/gestioneGanttMultipli.html' target='_blank'><b>Vai Alla Pagina per Approvare e Gestire il Gantt</b></a></p>";
            }else if(statoGantt.equalsIgnoreCase("APPROVATO")) {
                testoMail = "<h3>Gantt Approvato</h3>"
                        + "<p>Di seguito, le Informazioni Generali sul Gantt: </p>"
                        + "<p><b>TITOLO:</b> " + titoloGantt + "<br/>"
                        + "<b>STATO:</b> " + statoGantt + "<br/>"
                        + "<b>PRIORITA':</b> " + prioritaGantt + "<br/>"
                        + "<b>DIREZIONE:</b> " + direzioneGantt + "<br/>"
                        + "<b>CREATO DA:</b> " + nomeUtenteCreatore + "</p>"
                        + "<p>Per visualizzare il Gantt clicca qui: "
                        + "<a href='http://localhost:8081/ActivityPayPensFE/amministratore/gestioneGanttMultipli.html' target='_blank'><b>Vai Alla Pagina per Approvare e Gestire il Gantt</b></a></p>";
            }
            invioMailDTO.setTesto(testoMail);

            return this.prototipoMailService.inviaMail(request, invioMailDTO);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }



}
