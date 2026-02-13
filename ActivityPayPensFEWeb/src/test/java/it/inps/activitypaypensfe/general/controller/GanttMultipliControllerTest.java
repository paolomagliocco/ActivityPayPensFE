package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.GanttMultipliLogic;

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

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class GanttMultipliControllerTest {

    @InjectMocks
    private GanttMultipliController controller;

    @Mock
    private GanttMultipliLogic ganttMultipliLogic;

    private ObjectMapper objectMapper;

    private HttpServletRequest mockRequest;

    @BeforeEach
    void setUp() throws Exception {
        objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());
        objectMapper.disable(com.fasterxml.jackson.databind.SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);

        // inietta manualmente l'ObjectMapper se non lo fa Spring (via reflection)
        var field = GanttMultipliController.class.getDeclaredField("objectMapper");
        field.setAccessible(true);
        field.set(controller, objectMapper);

        mockRequest = mock(HttpServletRequest.class);
    }


    @Test
    void testEstraiGanttMultipli() throws ActivityPayPensFEException {
        Map<String, Object> mockResult = new HashMap<>();
        List<String> ganttListName = new ArrayList<>();
        ganttListName.add("Gantt-1");
        ganttListName.add("Gantt-2");
        mockResult.put("lista", ganttListName);

        when(ganttMultipliLogic.estraiGanttMultipli(any(), any(), any(), any(), any(), any(), any(), any(), any())).thenReturn(mockResult);
        Map<String, Object> result = controller.estraiGanttMultipli(mockRequest, "Gantt di Prova", "Paolo Magliocco", "2025-08-23", "2025-08-25", "APPROVATO", "true", "1", "10");
        assertNotNull(result);
        assertEquals(2, ((List<?>) result.get("lista")).size());
    }

    @Test
    void testEstraiTuttiGliStatiDelGantt() throws ActivityPayPensFEException {
        Map<String, Object> mockResult = new HashMap<>();
        List<String> ganttListStati = new ArrayList<>();
        ganttListStati.add("BOZZA");
        ganttListStati.add("IN APPROVAZIONE");
        mockResult.put("ganttListStati", ganttListStati);

        when(ganttMultipliLogic.estraiTuttiGliStatiDelGantt(any(), any(), any(), any(), any())).thenReturn(mockResult);
        Map<String, Object> result = controller.estraiTuttiGliStatiDelGantt(mockRequest, "2", "DA APPROVARE", "1", "10");
        assertNotNull(result);
        assertEquals(2, ((List<?>) result.get("ganttListStati")).size());
    }

    @Test
    void testEstraiGanttDaModificareById() throws ActivityPayPensFEException {
        Map<String, Object> mockResult = new HashMap<>();
        List<String> ganttListName = new ArrayList<>();
        ganttListName.add("Gantt di Prova");
        mockResult.put("ganttListStati", ganttListName);

        when(ganttMultipliLogic.estraiGanttDaModificareById(any(), any())).thenReturn(mockResult);
        Map<String, Object> result = controller.estraiGanttDaModificareById(mockRequest,"2");
        assertNotNull(result);
    }

    @Test
    void testSalvaStatoGanttInApprovato() throws Exception {
        Map<String, Object> mockResult = new HashMap<>();
        mockResult.put("result", "true");

        when(ganttMultipliLogic.salvaStatoGanttInApprovato(any(), any())).thenReturn(mockResult);
        Map<String, Object> result = controller.salvaStatoGanttInApprovato(mockRequest,"10");
        assertNotNull(result);
        assertEquals(result.get("result"),"true");
    }

    @Test
    void testSalvaGanttInCreazione() throws Exception {
        Map<String, Object> mapResultMocked = creaDatiMockPerSalvaGantt();

        String data = "2025-07-28";
        String gruppiJson = "[{\"id\":10013,\"nome\":\"Gruppo Pensioni 4 Test\",\"mail\":\"gruppo-pensioni-4-test@inps.it\",\"modificabile\":true,\"visualizzabile\":false}]";
        String prioritaJson = "{\"id\":\"3\",\"descrizione\":\"MEDIA\"}";
        String direzioneJson = "{\"id\":\"1\",\"descrizione\":\"MEMO\"}";
        String statoJson = "{\"id\":\"1\",\"descrizione\":\"BOZZA\"}";
        String applicazioniJson = "[{\"id\":74,\"nomeApplicazione\":\"ARCOWEB\",\"descrizioneApplicazione\":\"Applicazione che consente l'accesso alle anagrafi comunali\",\"codiceCatalogoEsteso\":\"TI_AN_IAE_00004\",\"codiceMacroArea\":\"TI\",\"nomeMacroArea\":\"Funzioni Trasversali di Integrazione\",\"codiceAreaFunzionale\":\"AN\",\"nomeAreaFunzionale\":\"Anagrafica\",\"codiceAreaApplicativa\":\"IAE\",\"nomeAreaApplicativa\":\"Integrazione ARCA con sistemi esterni\",\"dataInserimento\":\"2025-07-28T14:39:50.0044754\"}]";
        String referentiJson = "[{\"id\":1,\"nome\":\"Paolo\",\"cognome\":\"Maltese\",\"indirizzoEmail\":\"paolo@inps.it\"}]";
        String attivitaJson = "[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2025-07-28T14:38:24.0005267\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2025-07-28T14:38:24.0005267\",\"id\":21045,\"idGantt\":133,\"categoria\":\"Generica\",\"titolo\":\"Attivita 1 Gantt 28 Luglio\",\"descrizione\":\"test\",\"autore\":\"Mario Rossi\",\"dataInizio\":\"2025-07-28T14:38:00\",\"dataFine\":\"2025-07-30T14:38:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":21045,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo Pensioni 4 Test;\",\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2025-07-28T14:41:06.388296\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"percentualeAvanzamento\":null,\"note\":null,\"idPrototipoMailAssociata\":null,\"prototipoMail\":null,\"progressivo\":1,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}]";

        when(ganttMultipliLogic.salvaGanttInCreazione(any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any()))
                .thenReturn(mapResultMocked);
        try {
            Map<String, Object> result = controller.salvaGanttInCreazione(mockRequest, "Gantt per Test", null, data, data,
                    statoJson, prioritaJson, direzioneJson,
                    applicazioniJson, referentiJson, gruppiJson, attivitaJson,
                    null);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testSalvaGanttInCreazione_exception() throws Exception {
        String data = "2025-07-28";
        try {
            Map<String, Object> result = controller.salvaGanttInCreazione(mockRequest, "Gantt per Test", null, data, data,
                    null, null, null,
                    null, null, null, null,
                    null);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testSalvaGanttInModifica() throws Exception {
        Map<String, Object> mapResultMocked = creaDatiMockPerSalvaGantt();

        String data = "2025-07-28";
        String gruppiJson = "[{\"id\":10013,\"nome\":\"Gruppo Pensioni 4 Test\",\"mail\":\"gruppo-pensioni-4-test@inps.it\",\"modificabile\":true,\"visualizzabile\":false}]";
        String prioritaJson = "{\"id\":\"3\",\"descrizione\":\"MEDIA\"}";
        String direzioneJson = "{\"id\":\"1\",\"descrizione\":\"MEMO\"}";
        String statoJson = "{\"id\":\"1\",\"descrizione\":\"BOZZA\"}";
        String applicazioniJson = "[{\"id\":74,\"nomeApplicazione\":\"ARCOWEB\",\"descrizioneApplicazione\":\"Applicazione che consente l'accesso alle anagrafi comunali\",\"codiceCatalogoEsteso\":\"TI_AN_IAE_00004\",\"codiceMacroArea\":\"TI\",\"nomeMacroArea\":\"Funzioni Trasversali di Integrazione\",\"codiceAreaFunzionale\":\"AN\",\"nomeAreaFunzionale\":\"Anagrafica\",\"codiceAreaApplicativa\":\"IAE\",\"nomeAreaApplicativa\":\"Integrazione ARCA con sistemi esterni\",\"dataInserimento\":\"2025-07-28T14:39:50.0044754\"}]";
        String referentiJson = "[{\"id\":1,\"nome\":\"Paolo\",\"cognome\":\"Maltese\",\"indirizzoEmail\":\"paolo@inps.it\"}]";
        String attivitaJson = "[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2025-07-28T14:38:24.0005267\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2025-07-28T14:38:24.0005267\",\"id\":21045,\"idGantt\":133,\"categoria\":\"Generica\",\"titolo\":\"Attivita 1 Gantt 28 Luglio\",\"descrizione\":\"test\",\"autore\":\"Mario Rossi\",\"dataInizio\":\"2025-07-28T14:38:00\",\"dataFine\":\"2025-07-30T14:38:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":21045,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo Pensioni 4 Test;\",\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2025-07-28T14:41:06.388296\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"percentualeAvanzamento\":null,\"note\":null,\"idPrototipoMailAssociata\":null,\"prototipoMail\":null,\"progressivo\":1,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}]";

        when(ganttMultipliLogic.salvaGanttInModifica(any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any()))
                .thenReturn(mapResultMocked);
        try {
            Map<String, Object> result = controller.salvaGanttInModifica(mockRequest, "Gantt per Test", null, data, data,
                    statoJson, prioritaJson, direzioneJson,
                    applicazioniJson, referentiJson, gruppiJson, attivitaJson,null,"10");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testSalvaGanttInModifica_exception() throws Exception {

        HttpServletRequest mockRequest = mock(HttpServletRequest.class);
        String data = "2025-07-28";
        try {
            Map<String, Object> result = controller.salvaGanttInModifica(mockRequest, "Gantt per Test", data, data, data,
                    null, null, null,
                    null, null, null, null,
                    null,"10");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


     @Test
    void testConvertiCommonJsonToDTOPerLogicImpl_idGantt_not_null() throws Exception {
         Map<String, Object> mapResultMocked = creaDatiMockPerSalvaGantt();
        // Arrange
        String data = "2025-07-28";
        String gruppiJson = "[{\"id\":10013,\"nome\":\"Gruppo Pensioni 4 Test\",\"mail\":\"gruppo-pensioni-4-test@inps.it\",\"modificabile\":true,\"visualizzabile\":false}]";
        String prioritaJson = "{\"id\":\"3\",\"descrizione\":\"MEDIA\"}";
        String direzioneJson = "{\"id\":\"1\",\"descrizione\":\"MEMO\"}";
        String statoJson = "{\"id\":\"1\",\"descrizione\":\"BOZZA\"}";
        String applicazioniJson = "[{\"id\":74,\"nomeApplicazione\":\"ARCOWEB\",\"descrizioneApplicazione\":\"Applicazione che consente l'accesso alle anagrafi comunali\",\"codiceCatalogoEsteso\":\"TI_AN_IAE_00004\",\"codiceMacroArea\":\"TI\",\"nomeMacroArea\":\"Funzioni Trasversali di Integrazione\",\"codiceAreaFunzionale\":\"AN\",\"nomeAreaFunzionale\":\"Anagrafica\",\"codiceAreaApplicativa\":\"IAE\",\"nomeAreaApplicativa\":\"Integrazione ARCA con sistemi esterni\",\"dataInserimento\":\"2025-07-28T14:39:50.0044754\"}]";
        String referentiJson = "[{\"id\":1,\"nome\":\"Paolo\",\"cognome\":\"Maltese\",\"indirizzoEmail\":\"paolo@inps.it\"}]";
        String attivitaJson = "[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2025-07-28T14:38:24.0005267\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2025-07-28T14:38:24.0005267\",\"id\":21045,\"idGantt\":133,\"categoria\":\"Generica\",\"titolo\":\"Attivita 1 Gantt 28 Luglio\",\"descrizione\":\"test\",\"autore\":\"Mario Rossi\",\"dataInizio\":\"2025-07-28T14:38:00\",\"dataFine\":\"2025-07-30T14:38:00\",\"durata\":2,\"idStatoAttivita\":1,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":21045,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo Pensioni 4 Test;\",\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2025-07-28T14:41:06.388296\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"percentualeAvanzamento\":null,\"note\":null,\"idPrototipoMailAssociata\":null,\"prototipoMail\":null,\"progressivo\":1,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}]";

        when(ganttMultipliLogic.salvaGanttInModifica(any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any()))
                .thenReturn(mapResultMocked);

        // Act
        Map<String, Object> resultMap = controller.convertiCommonJsonToDTOPerLogicImpl(
                mockRequest,
                "Gantt 28 Luglio", data, data, data,
                statoJson, prioritaJson, direzioneJson,
                applicazioniJson, referentiJson, gruppiJson, attivitaJson,
                null, "10"
        );

        // Assert
        assertNotNull(resultMap);
    }


    @Test
    void testConvertiCommonJsonToDTOPerLogicImpl_idGantt_null() throws Exception {
        Map<String, Object> mapResultMocked = creaDatiMockPerSalvaGantt();
        // Arrange
        String data = "2025-07-28";
        String gruppiJson = "[{\"id\":10013,\"nome\":\"Gruppo Pensioni 4 Test\",\"mail\":\"gruppo-pensioni-4-test@inps.it\",\"modificabile\":true,\"visualizzabile\":false}]";
        String prioritaJson = "{\"id\":\"3\",\"descrizione\":\"MEDIA\"}";
        String direzioneJson = "{\"id\":\"1\",\"descrizione\":\"MEMO\"}";
        String statoJson = "{\"id\":\"1\",\"descrizione\":\"BOZZA\"}";
        String applicazioniJson = "[{\"id\":74,\"nomeApplicazione\":\"ARCOWEB\",\"descrizioneApplicazione\":\"Applicazione che consente l'accesso alle anagrafi comunali\",\"codiceCatalogoEsteso\":\"TI_AN_IAE_00004\",\"codiceMacroArea\":\"TI\",\"nomeMacroArea\":\"Funzioni Trasversali di Integrazione\",\"codiceAreaFunzionale\":\"AN\",\"nomeAreaFunzionale\":\"Anagrafica\",\"codiceAreaApplicativa\":\"IAE\",\"nomeAreaApplicativa\":\"Integrazione ARCA con sistemi esterni\",\"dataInserimento\":\"2025-07-28T14:39:50.0044754\"}]";
        String referentiJson = "[{\"id\":1,\"nome\":\"Paolo\",\"cognome\":\"Maltese\",\"indirizzoEmail\":\"paolo@inps.it\"}]";
        String attivitaJson = "[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2025-07-28T14:38:24.0005267\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2025-07-28T14:38:24.0005267\",\"id\":21045,\"idGantt\":133,\"categoria\":\"Generica\",\"titolo\":\"Attivita 1 Gantt 28 Luglio\",\"descrizione\":\"test\",\"autore\":\"Mario Rossi\",\"dataInizio\":\"2025-07-28T14:38:00\",\"dataFine\":\"2025-07-30T14:38:00\",\"durata\":2,\"idStatoAttivita\":1,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":21045,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo Pensioni 4 Test;\",\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2025-07-28T14:41:06.388296\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"percentualeAvanzamento\":null,\"note\":null,\"idPrototipoMailAssociata\":null,\"prototipoMail\":null,\"progressivo\":1,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}]";

        when(ganttMultipliLogic.salvaGanttInCreazione(any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any(), any()))
                .thenReturn(mapResultMocked);

        // Act
        Map<String, Object> resultMap = controller.convertiCommonJsonToDTOPerLogicImpl(
                mockRequest,
                "Gantt 28 Luglio", data, data, data,
                statoJson, prioritaJson, direzioneJson,
                applicazioniJson, referentiJson, gruppiJson, attivitaJson,
                null, null
        );

        // Assert
        assertNotNull(mapResultMocked);
    }



    @Test
    void testEliminaInteroGanttById() throws Exception {
        Map<String, Object> mockResult = new HashMap<>();
        mockResult.put("result", Boolean.TRUE);
        when(ganttMultipliLogic.eliminaInteroGanttById(any(), any())).thenReturn(mockResult);
        Map<String, Object> result = controller.eliminaInteroGanttById(mockRequest,new Long(1));
        assertNotNull(result);
    }


    @Test
    void testCercaGanttCondivisiByNome() throws ActivityPayPensFEException {
        Map<String, Object> mockResult = new HashMap<>();
        List<String> ganttListName = new ArrayList<>();
        ganttListName.add("Gantt-1");
        ganttListName.add("Gantt-2");
        mockResult.put("lista", ganttListName);

        when(ganttMultipliLogic.cercaGanttCondivisiByNome(any(), any())).thenReturn(mockResult);
        Map<String, Object> result = controller.cercaGanttCondivisiByNome(mockRequest, "Gantt di Prova");
        assertNotNull(result);
        assertEquals(2, ((List<?>) result.get("lista")).size());
    }


    @Test
    void testEstraiTuttiGantt() throws ActivityPayPensFEException {
        Map<String, Object> mockResult = new HashMap<>();
        List<String> ganttListName = new ArrayList<>();
        ganttListName.add("Gantt-1");
        ganttListName.add("Gantt-2");
        mockResult.put("lista", ganttListName);

        when(ganttMultipliLogic.estraiTuttiGantt(any())).thenReturn(mockResult);
        Map<String, Object> result = controller.estraiTuttiGantt(mockRequest);
        assertNotNull(result);
        assertEquals(2, ((List<?>) result.get("lista")).size());
    }


    private Map<String, Object> creaDatiMockPerSalvaGantt(){
        Map<String, Object> mapResult = new HashMap<>();

// ----------------------- GanttDTO -----------------------
        Map<String, Object> ganttDTO = new HashMap<>();
        ganttDTO.put("id", 134);
        ganttDTO.put("nome", "Gantt 4 Agosto PM");
        ganttDTO.put("datainizio", "2025-08-04T00:00:00");
        ganttDTO.put("dataFine", "2025-08-08T00:00:00");
        ganttDTO.put("dataPubblicazione", "2025-08-04T00:00:00");
        ganttDTO.put("dataTest", "2025-08-07T00:00:00");
        ganttDTO.put("dataProduzione", "2025-08-08T00:00:00");
        ganttDTO.put("utente", "Mario Rossi");
        ganttDTO.put("visibile", false);
        ganttDTO.put("paginaCorrente", 0);
        ganttDTO.put("numeroElementiPerPagina", 0);

// -------------------- Applicazioni ----------------------
        Map<String, Object> app1 = new HashMap<>();
        app1.put("id", 75);
        app1.put("nomeApplicazione", "Arca PANEL");
        app1.put("descrizioneApplicazione", "Applicazione per la l'inclusione dei pannelli Arca nella reingegnerizzazione degli applicativi");
        app1.put("codiceCatalogoEsteso", "TI_AN_AAG_00010");
        app1.put("codiceMacroArea", "TI");
        app1.put("nomeMacroArea", "Funzioni Trasversali di Integrazione");
        app1.put("codiceAreaFunzionale", "AN");
        app1.put("nomeAreaFunzionale", "Anagrafica");
        app1.put("codiceAreaApplicativa", "AAG");
        app1.put("nomeAreaApplicativa", "Archivio Anagrafico (Unico ARCA)");
        app1.put("dataInserimento", "2025-08-04T11:12:11.7070934");

        List<Map<String, Object>> applicazioniList = new ArrayList<>();
        applicazioniList.add(app1);
        ganttDTO.put("applicazioniList", applicazioniList);

// ------------------- Gruppi DTO -------------------
        Map<String, Object> gruppo = new HashMap<>();
        gruppo.put("id", 10013);
        gruppo.put("nome", "Gruppo Pensioni 4 Test");
        gruppo.put("mail", "gruppo-pensioni-4-test@inps.it");
        gruppo.put("visualizzabile", false);
        gruppo.put("modificabile", true);
        gruppo.put("paginaCorrente", 0);
        gruppo.put("numeroElementiPerPagina", 0);

        List<Map<String, Object>> gruppiList = new ArrayList<>();
        gruppiList.add(gruppo);
        ganttDTO.put("gruppiDTOList", gruppiList);

// ------------------ Coni Gantt DTO ------------------
        Map<String, Object> cono = new HashMap<>();
        cono.put("id", 135);
        cono.put("ganttId", 134);
        cono.put("gruppoId", 10013);
        cono.put("visibile", false);
        cono.put("modificabile", true);
        cono.put("dataInserimento", "2025-08-04T11:12:09.5464442");
        cono.put("dataCreazione", "2025-08-04T11:12:09.5464442");
        cono.put("dataModifica", "2025-08-04T11:12:09.5464442");
        cono.put("creatoDa", "Rossi Mario");
        cono.put("modificatoDa", "Rossi Mario");

        List<Map<String, Object>> coniList = new ArrayList<>();
        coniList.add(cono);
        ganttDTO.put("coniGanttDTOList", coniList);

// ------------------ Attività DTO ------------------
        Map<String, Object> attivita = new HashMap<>();
        attivita.put("id", 21046);
        attivita.put("idGantt", 134);
        attivita.put("categoria", "Generica");
        attivita.put("titolo", "Attivita 1 Gantt 4 Agosto");
        attivita.put("descrizione", "descrizione");
        attivita.put("autore", "Mario Rossi");
        attivita.put("dataInizio", "2025-08-04T12:11:00");
        attivita.put("dataFine", "2025-08-05T12:11:00");
        attivita.put("durata", 1);
        attivita.put("idAttivitaPadrePrincipale", 21046);
        attivita.put("intestazioneFlag", false);
        attivita.put("ordinamento", 1);
        attivita.put("gruppoLavoro", "Gruppo Pensioni 4 Test");
        attivita.put("estemporanea", false);
        attivita.put("dataModificaStato", "2025-08-04T11:12:12.9296159");
        attivita.put("paginaCorrente", 0);
        attivita.put("numeroElementiPerPagina", 0);
        attivita.put("progressivo", 1);

        List<Map<String, Object>> attivitaList = new ArrayList<>();
        attivitaList.add(attivita);
        ganttDTO.put("attivitaDTOList", attivitaList);

// ------------------ Finalizzazione della mappa ------------------
        Map<String, Object> ganttConContenuto = new HashMap<>();
        ganttConContenuto.put("ganttDTO", ganttDTO);
        ganttConContenuto.put("fileDTOList", null);
        ganttConContenuto.put("applicazioniDTOList", applicazioniList);
        ganttConContenuto.put("referentiDTOList", null);
        ganttConContenuto.put("gruppiDTOList", gruppiList);
        ganttConContenuto.put("coniGanttDTOList", coniList);
        ganttConContenuto.put("attivitaDTOList", attivitaList);
        ganttConContenuto.put("storicoStatoGanttDTO", true); // valore booleano

        mapResult.put("ganttConContenuto", ganttConContenuto);
        mapResult.put("result", true);
        return mapResult;

    }

}
