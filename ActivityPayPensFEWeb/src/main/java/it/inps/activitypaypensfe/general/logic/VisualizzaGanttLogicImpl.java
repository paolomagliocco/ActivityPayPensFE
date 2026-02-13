package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaRicercaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.DettaglioAttivitaService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class VisualizzaGanttLogicImpl implements VisualizzaGanttLogic {

    @Autowired
    private TipoStatoAttivitaLogic tipoStatoAttivitaLogic;

    @Autowired
    private DettaglioAttivitaService dettaglioAttivitaService;

    @Override
    public ModelAndView visualizzaGantt(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            ModelAndView modelAndView = new ModelAndView("/visualizza-gantt/visualizza-gantt");
            modelAndView.addObject("utenteInSessione", utenteInSessioneDTO);

            Map<String, Object> responseMap = this.tipoStatoAttivitaLogic.findAll(request);
            modelAndView.addObject("tipoStatoAttivitaList", responseMap.get("tipoStatoAttivitaList"));
            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaSuGantt(HttpServletRequest request, String idAttivitaPadre, String titolo, String dataInizio, String dataFine, String dataFineDa, String dataFineA, Integer valoreOrdinamento, Long idGantt, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);
            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = getDettaglioAttivitaRicercaDTOGantt(idAttivitaPadre, titolo, dataInizio, dataFine, dataFineDa, dataFineA, valoreOrdinamento, paginaCorrente, numeroElementiPerPagina);
            if(idGantt != null){
                dettaglioAttivitaRicercaDTO.setIdGantt(idGantt);
            }
            responseMap = this.dettaglioAttivitaService.ricercaAttivitaSuGantt(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaOrdinateSuGantt(HttpServletRequest request, String idAttivitaPadre, String dataInizio, String dataFine, Integer valoreOrdinamento, Long idGantt, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);
            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = getDettaglioAttivitaRicercaDTOGanttOrdinate(idAttivitaPadre, dataInizio, dataFine, valoreOrdinamento, paginaCorrente, numeroElementiPerPagina);
            if(idGantt != null)
                dettaglioAttivitaRicercaDTO.setIdGantt(idGantt);
            responseMap = this.dettaglioAttivitaService.ricercaAttivitaOrdinateSuGantt(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }


    public DettaglioAttivitaRicercaDTO getDettaglioAttivitaRicercaDTOGantt(String idAttivitaPadre, String titolo, String dataInizio, String dataFine, String dataFineDa, String dataFineA, Integer valoreOrdinamento, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();
        if (idAttivitaPadre != null && !idAttivitaPadre.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setIdAttivitaPadre(Long.parseLong(idAttivitaPadre));
        if (titolo != null && !titolo.trim().equals("")) dettaglioAttivitaRicercaDTO.setTitolo(titolo.trim());
        if (dataInizio != null && !dataInizio.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setDataInizio(Utility.dateStringToLocalDateTime(dataInizio.trim()));
        if (dataFine != null && !dataFine.trim().equals("")) {
            dettaglioAttivitaRicercaDTO.setDataFine(Utility.dateStringToLocalDateTime(dataFine.trim()));
        }
        if (dataFineDa != null && !dataFineDa.trim().equals("")) {
            dettaglioAttivitaRicercaDTO.setDataFineRicercaDa(Utility.dateStringToLocalDateTime(dataFineDa.trim()));
        }
        if (dataFineA != null && !dataFineA.trim().equals("")) {
            dettaglioAttivitaRicercaDTO.setDataFineRicercaA(Utility.dateStringToLocalDateTime(dataFineA.trim()));
        }
        if (valoreOrdinamento != null) {
            dettaglioAttivitaRicercaDTO.setValoreOrdinamento(valoreOrdinamento);
        }
        if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
        if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

        return dettaglioAttivitaRicercaDTO;
    }

    public DettaglioAttivitaRicercaDTO getDettaglioAttivitaRicercaDTOGanttOrdinate(String idAttivitaPadre, String dataInizio, String dataFine, Integer valoreOrdinamento, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();

        if (idAttivitaPadre != null && !idAttivitaPadre.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setIdAttivitaPadre(Long.parseLong(idAttivitaPadre));

        if (dataInizio != null && !dataInizio.trim().equals("")) {
            dettaglioAttivitaRicercaDTO.setDataFineRicercaDa(Utility.dateStringToLocalDateTime(dataInizio.trim()));
        }
        if (dataFine != null && !dataFine.trim().equals("")) {
            dettaglioAttivitaRicercaDTO.setDataFineRicercaA(Utility.dateStringToLocalDateTime(dataFine.trim()));
        }
        if (valoreOrdinamento != null) {
            dettaglioAttivitaRicercaDTO.setValoreOrdinamento(valoreOrdinamento);
        }
        if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
        if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

        return dettaglioAttivitaRicercaDTO;
    }

}
