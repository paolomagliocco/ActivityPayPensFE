package it.inps.activitypaypensfe.general.logic;

import com.fasterxml.jackson.core.JsonProcessingException;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.*;

import it.inps.activitypaypensfe.general.service.GruppoDiLavoroService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class GruppoDiLavoroLogicImpl implements GruppoDiLavoroLogic {

    @Autowired
    private GruppoDiLavoroService gruppoDiLavoroService;


    @Override
    public Map<String, Object> estraiTuttiGruppiDiLavoro(HttpServletRequest request) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);
            responseMap = this.gruppoDiLavoroService.estraiTuttiGruppiDiLavoro(request);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> cercaGruppiByGanttId(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);
            responseMap = this.gruppoDiLavoroService.cercaGruppiByGanttId(request, idGantt);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> estraiGruppiConFiltro(HttpServletRequest request, String nomeGruppo, String emailGruppo, String referenteGruppo, String paginaCorrente, String numeroElementiPerPagina) {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);
            GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
            GruppoDTO gruppoDTO = new GruppoDTO();
            if (nomeGruppo != null && !nomeGruppo.trim().equals(""))
                gruppoDTO.setNome(nomeGruppo);
            if (emailGruppo != null && !emailGruppo.trim().equals(""))
                gruppoDTO.setMail(emailGruppo);
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                gruppoDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                gruppoDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));
            gruppoConContenutoDTO.setGruppoDTO(gruppoDTO);
            ReferenteDTO referenteDTO = new ReferenteDTO();
            referenteDTO.setNome(referenteGruppo);
            if (referenteGruppo != null && !referenteGruppo.trim().equals("")) {
                List<ReferenteDTO> referenteDTOList = new ArrayList<>();
                referenteDTOList.add(referenteDTO);
                 gruppoConContenutoDTO.setReferenteDTOList(referenteDTOList);
            }
            responseMap = this.gruppoDiLavoroService.estraiGruppiConFiltro(request, gruppoConContenutoDTO);
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }


    @Override
    public Map<String, Object> salvaGruppoInCreazione(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException, JsonProcessingException {
        return this.gruppoDiLavoroService.salvaGruppoInCreazione(request,gruppoConContenutoDTO);
    }

    @Override
    public Map<String, Object> estraiGruppoDaModificareById(HttpServletRequest request, String idGruppoDaModificare) throws ActivityPayPensFEException, JsonProcessingException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            Long valoreIdGruppoDaModificare = Long.valueOf(idGruppoDaModificare);
            return this.gruppoDiLavoroService.estraiGruppoDaModificareById(request, valoreIdGruppoDaModificare);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> salvaGruppoInModifica(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException {
        return this.gruppoDiLavoroService.salvaGruppoInModifica(request,gruppoConContenutoDTO);
    }

    @Override
    public Map<String, Object> eliminaInteroGruppo(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return this.gruppoDiLavoroService.eliminaInteroGruppo(request, gruppoConContenutoDTO);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }


}
