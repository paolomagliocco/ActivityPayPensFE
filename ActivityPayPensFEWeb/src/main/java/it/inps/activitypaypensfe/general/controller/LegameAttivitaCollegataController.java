package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.LegameAttivitaCollegataLogic;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/legameAttivitaCollegata")
public class LegameAttivitaCollegataController {

    @Autowired
    private LegameAttivitaCollegataLogic legameAttivitaCollegataLogic;

    @Autowired
    private ObjectMapper objectMapper;

    @PostMapping(value = "/salvaLegamiAttivitaCollegate")
    public Map<String, Object> salvaLegamiAttivitaCollegate(HttpServletRequest request,
                                             @RequestParam(value = "idAttivita", required = false) String idAttivita,
                                             @RequestParam(value = "listaAttivitaCollegate", required = false) String listaAttivitaCollegateJson) throws ActivityPayPensFEException, JsonProcessingException {

        List<DettaglioAttivitaDTO> attivitaCollegateDTOList = objectMapper.readValue(listaAttivitaCollegateJson, new TypeReference<List<DettaglioAttivitaDTO>>() {});
        return this.legameAttivitaCollegataLogic.salvaLegamiAttivitaCollegate(request, idAttivita, attivitaCollegateDTOList);
    }


    @PostMapping(value = "/ricercaLegamiAttivitaCollegateByIdAttivita")
    public Map<String, Object> ricercaLegamiAttivitaCollegateByIdAttivita(HttpServletRequest request,
                                                    @RequestParam(value = "idAttivita", required = false) String idAttivita) throws ActivityPayPensFEException {
        Long valoreIdAttivita = Long.valueOf(idAttivita);
        return this.legameAttivitaCollegataLogic.ricercaLegamiAttivitaCollegateByIdAttivita(request, valoreIdAttivita);
    }
}
