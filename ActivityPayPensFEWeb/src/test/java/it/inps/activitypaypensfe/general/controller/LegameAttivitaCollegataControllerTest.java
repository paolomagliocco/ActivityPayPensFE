package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.LegameAttivitaCollegataLogic;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.LegameAttivitaDTO;
import lombok.var;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class LegameAttivitaCollegataControllerTest {

    @InjectMocks
    private LegameAttivitaCollegataController controller;

    @Mock
    private LegameAttivitaCollegataLogic legameAttivitaCollegataLogic;

    private ObjectMapper objectMapper;

    private HttpServletRequest mockRequest;

    @BeforeEach
    void setUp() throws Exception {
        objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());
        objectMapper.disable(com.fasterxml.jackson.databind.SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);

        // inietta manualmente l'ObjectMapper se non lo fa Spring (via reflection)
        var field = LegameAttivitaCollegataController.class.getDeclaredField("objectMapper");
        field.setAccessible(true);
        field.set(controller, objectMapper);

        mockRequest = mock(HttpServletRequest.class);
    }


    @Test
    void testSalvaLegamiAttivitaCollegate() throws Exception {
        Map<String, Object> mockResult = new HashMap<>();
        LegameAttivitaDTO legameAttivitaDTO = new LegameAttivitaDTO();
        legameAttivitaDTO.setIdAttivitaOrigine(new Long(1));
        List<DettaglioAttivitaDTO> dettaglioAttivitaDTOList = new ArrayList<>();
        DettaglioAttivitaDTO dto1 = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTOList.add(dto1);
        legameAttivitaDTO.setAttivitaCollegateDTOList(dettaglioAttivitaDTOList);
        mockResult.put("legameAttivitaCollegate", legameAttivitaDTO);
        when(legameAttivitaCollegataLogic.salvaLegamiAttivitaCollegate(any(), any(), any())).thenReturn(mockResult);
        String listaAttivitaCollegateJsonMock = creaListaAttivitaCollegateJsonMock();
        Map<String, Object> result = controller.salvaLegamiAttivitaCollegate(mockRequest, "1", listaAttivitaCollegateJsonMock);
        assertNotNull(result);
        assertNotNull(result.get("legameAttivitaCollegate"));
    }

    @Test
    void testRicercaLegamiAttivitaCollegateByIdAttivita() throws ActivityPayPensFEException {
        Map<String, Object> mockResult = new HashMap<>();
        LegameAttivitaDTO legameAttivitaDTO = new LegameAttivitaDTO();
        legameAttivitaDTO.setIdAttivitaOrigine(new Long(1));
        List<DettaglioAttivitaDTO> dettaglioAttivitaDTOList = new ArrayList<>();
        DettaglioAttivitaDTO dto1 = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTOList.add(dto1);
        legameAttivitaDTO.setAttivitaCollegateDTOList(dettaglioAttivitaDTOList);
        mockResult.put("legameAttivitaCollegate", legameAttivitaDTO);
        when(legameAttivitaCollegataLogic.ricercaLegamiAttivitaCollegateByIdAttivita(any(), any())).thenReturn(mockResult);
        String listaAttivitaCollegateJsonMock = creaListaAttivitaCollegateJsonMock();
        Map<String, Object> result = controller.ricercaLegamiAttivitaCollegateByIdAttivita(mockRequest, "1");
        assertNotNull(result);
        assertNotNull(result.get("legameAttivitaCollegate"));
    }



    private String creaListaAttivitaCollegateJsonMock(){
        return "[\n" +
                "   {\n" +
                "      \"creatoDa\":\"ZMMNGL76R04G273B\",\n" +
                "      \"dataCreazione\":\"2025-09-17T15:25:56.942\",\n" +
                "      \"modificatoDa\":\"RSSMRI100RIOM\",\n" +
                "      \"dataUltimaModifica\":\"2025-10-14T17:12:34.0626523\",\n" +
                "      \"id\":21120,\n" +
                "      \"idGantt\":156,\n" +
                "      \"categoria\":\"Generica\",\n" +
                "      \"titolo\":\"Attivita 1 Excel Gantt Pre Collaudo\",\n" +
                "      \"descrizione\":\"Aggiornamento Attivita 1\",\n" +
                "      \"autore\":\"Mario Rossi\",\n" +
                "      \"dataInizio\":\"2025-09-02T00:00:00\",\n" +
                "      \"dataFine\":\"2025-09-07T00:00:00\",\n" +
                "      \"durata\":5,\n" +
                "      \"idStatoAttivita\":null,\n" +
                "      \"idAttivitaPadre\":null,\n" +
                "      \"idAttivitaPadrePrincipale\":21120,\n" +
                "      \"intestazioneFlag\":false,\n" +
                "      \"sottoattivitaFlag\":null,\n" +
                "      \"ordinamento\":1,\n" +
                "      \"gruppoLavoro\":null,\n" +
                "      \"jobCollegati\":null,\n" +
                "      \"estemporanea\":false,\n" +
                "      \"sottoAttivitaList\":null,\n" +
                "      \"dataModificaStato\":\"2025-10-14T15:07:11.3070832\",\n" +
                "      \"dataFineRicercaDa\":null,\n" +
                "      \"dataFineRicercaA\":null,\n" +
                "      \"giorno\":null,\n" +
                "      \"mese\":null,\n" +
                "      \"anno\":null,\n" +
                "      \"paginaCorrente\":0,\n" +
                "      \"numeroElementiPerPagina\":0,\n" +
                "      \"percentualeAvanzamento\":\"90.0\",\n" +
                "      \"note\":null,\n" +
                "      \"idPrototipoMailAssociata\":null,\n" +
                "      \"prototipoMail\":null,\n" +
                "      \"progressivo\":24,\n" +
                "      \"ganttDTOList\":null,\n" +
                "      \"tipoCollegamento\":\"SUC\",\n" +
                "      \"xtipoStatoAttivita\":{\n" +
                "         \"creatoDa\":\"xxx\",\n" +
                "         \"dataCreazione\":\"2023-03-17T17:26:27.365\",\n" +
                "         \"modificatoDa\":\"xxx\",\n" +
                "         \"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\n" +
                "         \"id\":1,\n" +
                "         \"descrizione\":\"DA FARE\",\n" +
                "         \"ordinamento\":1\n" +
                "      }\n" +
                "   },\n" +
                "   {\n" +
                "      \"creatoDa\":\"ZMMNGL76R04G273B\",\n" +
                "      \"dataCreazione\":\"2025-09-17T15:25:56.943\",\n" +
                "      \"modificatoDa\":\"RSSMRI100RIOM\",\n" +
                "      \"dataUltimaModifica\":\"2025-10-15T15:34:20.1394642\",\n" +
                "      \"id\":21121,\n" +
                "      \"idGantt\":156,\n" +
                "      \"categoria\":\"Generica\",\n" +
                "      \"titolo\":\"Attivita 2 Excel Gantt Pre Collaudo\",\n" +
                "      \"descrizione\":\"Aggiornamento Attivita 2\",\n" +
                "      \"autore\":\"Mario Rossi\",\n" +
                "      \"dataInizio\":\"2025-09-05T00:00:00\",\n" +
                "      \"dataFine\":\"2025-09-11T00:00:00\",\n" +
                "      \"durata\":6,\n" +
                "      \"idStatoAttivita\":null,\n" +
                "      \"idAttivitaPadre\":null,\n" +
                "      \"idAttivitaPadrePrincipale\":21121,\n" +
                "      \"intestazioneFlag\":false,\n" +
                "      \"sottoattivitaFlag\":null,\n" +
                "      \"ordinamento\":1,\n" +
                "      \"gruppoLavoro\":\"Gruppo Pre Collaudo;Gruppo PM AZ\",\n" +
                "      \"jobCollegati\":null,\n" +
                "      \"estemporanea\":false,\n" +
                "      \"sottoAttivitaList\":null,\n" +
                "      \"dataModificaStato\":\"2025-10-14T15:07:11.3070832\",\n" +
                "      \"dataFineRicercaDa\":null,\n" +
                "      \"dataFineRicercaA\":null,\n" +
                "      \"giorno\":null,\n" +
                "      \"mese\":null,\n" +
                "      \"anno\":null,\n" +
                "      \"paginaCorrente\":0,\n" +
                "      \"numeroElementiPerPagina\":0,\n" +
                "      \"percentualeAvanzamento\":\"50.0\",\n" +
                "      \"note\":\"ok\",\n" +
                "      \"idPrototipoMailAssociata\":null,\n" +
                "      \"prototipoMail\":null,\n" +
                "      \"progressivo\":25,\n" +
                "      \"ganttDTOList\":null,\n" +
                "      \"tipoCollegamento\":\"PRE\",\n" +
                "      \"xtipoStatoAttivita\":{\n" +
                "         \"creatoDa\":\"xxx\",\n" +
                "         \"dataCreazione\":\"2023-03-17T17:26:27.365\",\n" +
                "         \"modificatoDa\":\"xxx\",\n" +
                "         \"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\n" +
                "         \"id\":1,\n" +
                "         \"descrizione\":\"DA FARE\",\n" +
                "         \"ordinamento\":1\n" +
                "      }\n" +
                "   }\n" +
                "]";
    }

}
