package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.model.XTipoProfiloRicercaDTO;
import it.inps.activitypaypensfe.general.service.TipoProfiloService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@Service
public class TipoProfiloLogicImpl implements TipoProfiloLogic {

    @Autowired
    private TipoProfiloService tipoProfiloService;

    @Override
    public Map<String, Object> ricercaTipoProfilo(HttpServletRequest request, String idTipoProfilo, String descrizione, String amLibCodice, String dataInserimento, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            XTipoProfiloRicercaDTO xTipoProfiloRicercaDTO = new XTipoProfiloRicercaDTO();
            if(idTipoProfilo != null && !idTipoProfilo.trim().equals("")) xTipoProfiloRicercaDTO.setId(Long.parseLong(idTipoProfilo.trim()));
            if(descrizione != null && !descrizione.trim().equals("")) xTipoProfiloRicercaDTO.setDescrizione(descrizione.trim());
            if(amLibCodice != null && !amLibCodice.trim().equals("")) xTipoProfiloRicercaDTO.setAmLibCodice(amLibCodice.trim());
            if (paginaCorrente != null && !paginaCorrente.trim().equals("")) xTipoProfiloRicercaDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals("")) xTipoProfiloRicercaDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

            responseMap = this.tipoProfiloService.ricercaTipoProfilo(request, xTipoProfiloRicercaDTO);

            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

}
