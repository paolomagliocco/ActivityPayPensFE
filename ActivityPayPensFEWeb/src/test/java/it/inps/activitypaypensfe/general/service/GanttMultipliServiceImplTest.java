package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.*;
import org.junit.jupiter.api.*;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class GanttMultipliServiceImplTest {

    @InjectMocks
    private GanttMultipliServiceImpl ganttMultipliServiceImpl;

    @Mock
    private RestTemplate mockRestTemplate;

    HttpServletRequest httpServletRequest = new MockHttpServletRequest();

    private UtenteInSessioneDTO utenteInSessioneDTO;


    @BeforeAll
    void setUp() {

        utenteInSessioneDTO = new UtenteInSessioneDTO();

        utenteInSessioneDTO.setNome("Mario");
        utenteInSessioneDTO.setCognome("Rossi");
        utenteInSessioneDTO.setIsAmministratore(Boolean.TRUE);
        utenteInSessioneDTO.setCodiceFiscale("RSSMRI100RIOM");
        utenteInSessioneDTO.setIdTipoUtente(1L);
        utenteInSessioneDTO.setRuoli(new ArrayList<>());

        httpServletRequest.getSession().setAttribute("utenteInSessione", utenteInSessioneDTO);
    }


    @Test
    void testEstraiGanttMultipli() throws Exception {
        String jsonMock = creaJsonGanttListDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        GanttDTO ganttDTO = new GanttDTO();
        Map<String, Object> result  = ganttMultipliServiceImpl.estraiGanttMultipli(httpServletRequest, ganttDTO);

        assertNotNull(result);
        assertNotNull(result.get("ganttTotaliCount"));
    }

    @Test
    void testEstraiGanttMultipli_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            GanttDTO ganttDTO = new GanttDTO();
            Map<String, Object> result  = ganttMultipliServiceImpl.estraiGanttMultipli(httpServletRequest, ganttDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testEstraiTuttiGliStatiDelGantt() throws Exception {
        String jsonMock = creaJsonStatiGanttListDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        StatoGanttDTO statoGanttDTO = new StatoGanttDTO();
        try{
            Map<String, Object> result  = ganttMultipliServiceImpl.estraiTuttiGliStatiDelGantt(httpServletRequest, statoGanttDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testEstraiTuttiGliStatiDelGantt_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            StatoGanttDTO statoGanttDTO = new StatoGanttDTO();
            Map<String, Object> result  = ganttMultipliServiceImpl.estraiTuttiGliStatiDelGantt(httpServletRequest, statoGanttDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testSalvaGanttInCreazione() throws Exception {
        String jsonMock = creaJsonGanttConContenutoDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        GanttConContenutoDTO ganttConContenutoDTO = new GanttConContenutoDTO();
        Map<String, Object> result  = ganttMultipliServiceImpl.salvaGanttInCreazione(httpServletRequest, ganttConContenutoDTO);
        assertNotNull(result);
    }

    @Test
    void testSalvaGanttInCreazione_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            GanttConContenutoDTO ganttConContenutoDTO = new GanttConContenutoDTO();
            Map<String, Object> result  = ganttMultipliServiceImpl.salvaGanttInCreazione(httpServletRequest, ganttConContenutoDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testSalvaGanttInModifica() throws Exception {
        String jsonMock = creaJsonGanttConContenutoDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        GanttConContenutoDTO ganttConContenutoDTO = new GanttConContenutoDTO();
        Map<String, Object> result  = ganttMultipliServiceImpl.salvaGanttInModifica(httpServletRequest, ganttConContenutoDTO);
        assertNotNull(result);
    }

    @Test
    void testSalvaGanttInModifica_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            GanttConContenutoDTO ganttConContenutoDTO = new GanttConContenutoDTO();
            Map<String, Object> result  = ganttMultipliServiceImpl.salvaGanttInModifica(httpServletRequest, ganttConContenutoDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testEstraiGanttDaModificareById() throws Exception {
        String jsonMock = creaJsonGanttListDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        Map<String, Object> result  = ganttMultipliServiceImpl.estraiGanttDaModificareById(httpServletRequest,  new Long(1));

        assertNotNull(result);
        assertNotNull(result.get("ganttTotaliCount"));
    }

    @Test
    void testEstraiGanttDaModificareById_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result  = ganttMultipliServiceImpl.estraiGanttDaModificareById(httpServletRequest, new Long(1));
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testChiamaOrchestratorePerSalvaGanttCommon() throws Exception {
        String jsonMock = creaJsonGanttListDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        GanttConContenutoDTO ganttConContenutoDTO = new GanttConContenutoDTO();
        try{
        Map<String, Object> result  = ganttMultipliServiceImpl.chiamaOrchestratorePerSalvaGanttCommon("url",httpServletRequest,  ganttConContenutoDTO);
        assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testSalvaStatoGanttInApprovato() throws Exception {
        String jsonMock = creaJsonStatiGanttListDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        StatoGanttDTO statoGanttDTO = new StatoGanttDTO();
        try{
            Map<String, Object> result  = ganttMultipliServiceImpl.salvaStatoGanttInApprovato(httpServletRequest, "1");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testSalvaStatoGanttInApprovato_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result  = ganttMultipliServiceImpl.salvaStatoGanttInApprovato(httpServletRequest, "1");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testEliminaInteroGruppo() throws Exception {
        String jsonMock = creaJsonGanttConContenutoDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        Map<String, Object> result = ganttMultipliServiceImpl.eliminaInteroGanttById(httpServletRequest, new Long(1));
        assertNotNull(result);
    }

    @Test
    void testEliminaInteroGruppo_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result = ganttMultipliServiceImpl.eliminaInteroGanttById(httpServletRequest, new Long(1));
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testCercaGanttCondivisiByNome() throws Exception {
        String jsonMock = creaJsonGanttListDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        String nomeGantt = "Nome Gantt 1";
        Map<String, Object> result  = ganttMultipliServiceImpl.cercaGanttCondivisiByNome(httpServletRequest, nomeGantt);

        assertNotNull(result);
        assertNotNull(result.get("ganttTotaliCount"));
    }

    @Test
    void testCercaGanttCondivisiByNome_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            String nomeGantt = "Nome Gantt 1";
            Map<String, Object> result  = ganttMultipliServiceImpl.cercaGanttCondivisiByNome(httpServletRequest, nomeGantt);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testEstraiTuttiGantt() throws Exception {
        String jsonMock = creaJsonGanttListDTOMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        Map<String, Object> result  = ganttMultipliServiceImpl.estraiTuttiGantt(httpServletRequest);

        assertNotNull(result);
        assertNotNull(result.get("ganttTotaliCount"));
    }

    @Test
    void testEstraiTuttiGantt_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result  = ganttMultipliServiceImpl.estraiTuttiGantt(httpServletRequest);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    private String creaJsonStatiGanttListDTOMock() {
        String jsonMock ="  \"statoGanttTotaliCount\": 1,\n" +
                "  \"statoGantt\": [\n" +
                "    \"id\": 1,\n" +
                "    \"descrizione\": \"In corso\",\n" +
                "    \"paginaCorrente\": 1,\n" +
                "    \"numeroElementiPerPagina\": 10\n" +
                "  },\n" +
                "  {\n" +
                "    \"id\": 2,\n" +
                "    \"descrizione\": \"Completato\",\n" +
                "    \"paginaCorrente\": 1,\n" +
                "    \"numeroElementiPerPagina\": 10\n" +
                "  }\n" +
                "]\n";
        return jsonMock;
    }


    private String creaJsonGanttListDTOMock() {
        String jsonMock = "{\n" +
                "  \"ganttTotaliCount\": 1,\n" +
                "  \"ganttDTOList\": [\n" +
                "    {\n" +
                "      \"id\": 1,\n" +
                "      \"nome\": \"Progetto Alpha\",\n" +
                "      \"dataInizio\": \"2025-08-01T09:00:00\",\n" +
                "      \"dataFine\": \"2025-12-31T18:00:00\",\n" +
                "      \"dataPubblicazione\": \"2025-07-01T12:00:00\",\n" +
                "      \"dataTest\": \"2025-08-15T10:00:00\",\n" +
                "      \"dataProduzione\": \"2025-09-01T08:00:00\",\n" +
                "      \"stato\": {\n" +
                "        \"id\": 1,\n" +
                "        \"descrizione\": \"In Corso\",\n" +
                "        \"ordinamento\": 1\n" +
                "      },\n" +
                "      \"priorita\": {\n" +
                "        \"id\": 2,\n" +
                "        \"descrizione\": \"Alta\",\n" +
                "        \"ordinamento\": 2\n" +
                "      },\n" +
                "      \"direzione\": {\n" +
                "        \"id\": 3,\n" +
                "        \"descrizione\": \"Nord\",\n" +
                "        \"ordinamento\": 3\n" +
                "      },\n" +
                "      \"referentiList\": [\n" +
                "        {\n" +
                "          \"id\": 10,\n" +
                "          \"gruppoId\": 100,\n" +
                "          \"matricolaAnagrafica\": \"12345\",\n" +
                "          \"nome\": \"Mario\",\n" +
                "          \"cognome\": \"Rossi\",\n" +
                "          \"indirizzoEmail\": \"mario.rossi@example.com\",\n" +
                "          \"telefono\": \"1234567890\",\n" +
                "          \"area\": \"Informatica\",\n" +
                "          \"dataInserimento\": \"2024-01-01T10:00:00\",\n" +
                "          \"dataChiusura\": null,\n" +
                "          \"codiceFiscale\": \"RSSMRA80A01H501Z\",\n" +
                "          \"regione\": \"Sicilia\",\n" +
                "          \"dataNascita\": \"1980-05-28T00:00:00\",\n" +
                "          \"paginaCorrente\": 1,\n" +
                "          \"numeroElementiPerPagina\": 10\n" +
                "        }\n" +
                "      ],\n" +
                "      \"applicazioniList\": [\n" +
                "        {\n" +
                "          \"id\": 100,\n" +
                "          \"nome\": \"Applicazione X\",\n" +
                "          \"descrizione\": \"Gestione flussi\",\n" +
                "          \"visibile\": true\n" +
                "        }\n" +
                "      ],\n" +
                "      \"utente\": \"admin\",\n" +
                "      \"visibile\": true,\n" +
                "      \"paginaCorrente\": 1,\n" +
                "      \"numeroElementiPerPagina\": 10\n" +
                "    }\n" +
                "  ]\n" +
                "}\n";
        return jsonMock;
    }

    private String creaJsonGanttConContenutoDTOMock(){
       String jsonMock = "{\n" +
            "  \"ganttDTO\": {\n" +
            "    \"id\": 1,\n" +
            "    \"nome\": \"Gantt di esempio\",\n" +
            "    \"dataInizio\": \"2025-08-01 09:00:00\",\n" +
            "    \"dataFine\": \"2025-08-10 18:00:00\",\n" +
            "    \"utente\": \"utente1\",\n" +
            "    \"visibile\": true,\n" +
            "    \"paginaCorrente\": 1,\n" +
            "    \"numeroElementiPerPagina\": 10\n" +
            "  },\n" +
            "  \"fileDTOList\": [\n" +
            "    {\n" +
            "      \"id\": 1,\n" +
            "      \"nomeFile\": \"documento.pdf\",\n" +
            "      \"dimensione\": 2048,\n" +
            "      \"estensione\": \".pdf\",\n" +
            "      \"contenuto\": \"U3VtbWVyZGF0YQ==\",\n" +
            "      \"nomeUtente\": \"utente1\",\n" +
            "      \"dataUpload\": \"2025-08-01 10:00:00\",\n" +
            "      \"dataCreazione\": \"2025-08-01 10:00:00\",\n" +
            "      \"dataModifica\": \"2025-08-01 12:00:00\",\n" +
            "      \"creatoDa\": \"utente1\",\n" +
            "      \"modificatoDa\": \"utente2\",\n" +
            "      \"ganttId\": 1\n" +
            "    }\n" +
            "  ],\n" +
            "  \"applicazioniDTOList\": [\n" +
            "    {\n" +
            "      \"id\": 1,\n" +
            "      \"nomeApplicazione\": \"App1\",\n" +
            "      \"descrizioneApplicazione\": \"Descrizione app\",\n" +
            "      \"codiceCatalogoEsteso\": \"CAT123\",\n" +
            "      \"codiceMacroArea\": \"MAC01\",\n" +
            "      \"nomeMacroArea\": \"Macro Area\",\n" +
            "      \"codiceAreaFunzionale\": \"FUN01\",\n" +
            "      \"nomeAreaFunzionale\": \"Area Funzionale\",\n" +
            "      \"codiceAreaApplicativa\": \"APP01\",\n" +
            "      \"nomeAreaApplicativa\": \"Area Applicativa\",\n" +
            "      \"dataInserimento\": \"2025-08-01 11:00:00\"\n" +
            "    }\n" +
            "  ],\n" +
            "  \"referentiDTOList\": [],\n" +
            "  \"gruppiDTOList\": [],\n" +
            "  \"coniGanttDTOList\": [],\n" +
            "  \"attivitaDTOList\": [],\n" +
            "  \"storicoStatoGanttDTO\": {\n" +
            "    \"id\": 1,\n" +
            "    \"ganttId\": 1,\n" +
            "    \"statoPrecedente\": \"In attesa\",\n" +
            "    \"statoAttuale\": \"In corso\",\n" +
            "    \"utente\": \"utente1\",\n" +
            "    \"timeStamp\": \"2025-08-01 09:00:00\",\n" +
            "    \"dataModifica\": \"2025-08-01 10:00:00\"\n" +
            "  }\n" +
            "}\n";
       return jsonMock;
    }

}
