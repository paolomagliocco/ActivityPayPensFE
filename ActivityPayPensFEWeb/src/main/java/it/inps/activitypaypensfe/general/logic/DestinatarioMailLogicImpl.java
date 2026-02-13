package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DestinatarioMailDTO;
import it.inps.activitypaypensfe.general.model.PrototipoMailDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.DestinatarioMaiService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@Service
public class DestinatarioMailLogicImpl implements DestinatarioMailLogic {

    @Autowired
    private DestinatarioMaiService destinatarioMaiService;

    @Override
    public Map<String, Object> ricercaDestinatari(HttpServletRequest request, String id, String alias, String nominativo, String indirizzoMail, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {

        try {
            DestinatarioMailDTO destinatarioMailDTO = new DestinatarioMailDTO();
            if(id != null && !id.trim().equals("")) destinatarioMailDTO.setId(Long.parseLong(id.trim()));
            if(alias != null && !alias.trim().equals("")) destinatarioMailDTO.setAlias(alias.trim());
            if(nominativo != null && !nominativo.trim().equals("")) destinatarioMailDTO.setNominativo(nominativo.trim());
            if(indirizzoMail != null && !indirizzoMail.trim().equals("")) destinatarioMailDTO.setIndirizzoMail(indirizzoMail.trim());
            if (paginaCorrente != null && !paginaCorrente.trim().equals("")) destinatarioMailDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals("")) destinatarioMailDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));
            return this.destinatarioMaiService.ricercaDestinatari(request, destinatarioMailDTO);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> salvaDestinatarioMail(HttpServletRequest request, String idDestinatario, String alias, String nominativo, String indirizzoMail) throws ActivityPayPensFEException {

        try {
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            DestinatarioMailDTO destinatarioMailDTO = new DestinatarioMailDTO();
            if(idDestinatario != null && !idDestinatario.trim().equals("")) destinatarioMailDTO.setId(Long.parseLong(idDestinatario.trim()));
            if(alias != null && !alias.trim().equals("")) destinatarioMailDTO.setAlias(alias.trim());
            if(nominativo != null && !nominativo.trim().equals("")) destinatarioMailDTO.setNominativo(nominativo.trim());
            if(indirizzoMail != null && !indirizzoMail.trim().equals("")) destinatarioMailDTO.setIndirizzoMail(indirizzoMail.trim());
            destinatarioMailDTO.setCodiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale());
            return this.destinatarioMaiService.salvaDestinatarioMail(request, destinatarioMailDTO);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> eliminaDestinatarioMailById(HttpServletRequest request, String id) throws ActivityPayPensFEException {

        try {
            return this.destinatarioMaiService.eliminaDestinatarioMailById(request, Long.parseLong(id));
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

}
