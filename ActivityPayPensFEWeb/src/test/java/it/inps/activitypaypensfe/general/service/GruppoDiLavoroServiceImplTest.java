package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.GruppoConContenutoDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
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
class GruppoDiLavoroServiceImplTest {

    @InjectMocks
    private GruppoDiLavoroServiceImpl gruppoDiLavoroServiceImpl;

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
    void testEstraiTuttiGruppiDiLavoro() throws Exception {
        String jsonMock = creaJsonGruppiDiLavoroConContenutoMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        Map<String, Object> result = gruppoDiLavoroServiceImpl.estraiTuttiGruppiDiLavoro(httpServletRequest);
        assertNotNull(result);
        assertNotNull(result.get("gruppiConContenutoTotaliCount"));
    }

    @Test
    void testEstraiTuttiGruppiDiLavoro_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result = gruppoDiLavoroServiceImpl.estraiTuttiGruppiDiLavoro(httpServletRequest);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testCercaGruppiByGanttId() throws Exception {
        String jsonMock = creaJsonGruppiDiLavoroConContenutoMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        Map<String, Object> result = gruppoDiLavoroServiceImpl.cercaGruppiByGanttId(httpServletRequest, new Long(1));
        assertNotNull(result);
        assertNotNull(result.get("gruppiConContenutoTotaliCount"));
    }

    @Test
    void testCercaGruppiByGanttId_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result = gruppoDiLavoroServiceImpl.cercaGruppiByGanttId(httpServletRequest, new Long(1));
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testEstraiGruppiConFiltro() throws Exception {
        String jsonMock = creaJsonGruppiDiLavoroConContenutoMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        Map<String, Object> result = gruppoDiLavoroServiceImpl.estraiGruppiConFiltro(httpServletRequest,gruppoConContenutoDTO);
        assertNotNull(result);
        assertNotNull(result.get("gruppiConContenutoTotaliCount"));
    }

    @Test
    void testEstraiGruppiConFiltro_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
            Map<String, Object> result = gruppoDiLavoroServiceImpl.estraiGruppiConFiltro(httpServletRequest,gruppoConContenutoDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testChiamaOrchestratorePerSalvaGruppoCommon() throws Exception {
        String jsonMock = creaJsonPerSalvaGruppo();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        Map<String, Object> result = gruppoDiLavoroServiceImpl.chiamaOrchestratorePerSalvaGruppoCommon("url",httpServletRequest,gruppoConContenutoDTO);
        assertNotNull(result);
        assertNotNull(result.get("gruppoDTO"));
    }

    @Test
    void testChiamaOrchestratorePerSalvaGruppoCommon_exception() throws Exception {
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        try{
            Map<String, Object> result = gruppoDiLavoroServiceImpl.chiamaOrchestratorePerSalvaGruppoCommon("url",httpServletRequest,gruppoConContenutoDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testSalvaGruppoInCreazione() throws Exception {
        String jsonMock = creaJsonPerSalvaGruppo();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        Map<String, Object> result = gruppoDiLavoroServiceImpl.salvaGruppoInCreazione(httpServletRequest,gruppoConContenutoDTO);
        assertNotNull(result);
        assertNotNull(result.get("gruppoDTO"));
    }

    @Test
    void testSalvaGruppoInCreazione_exception() throws Exception {
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        try{
            Map<String, Object> result = gruppoDiLavoroServiceImpl.salvaGruppoInCreazione(httpServletRequest,gruppoConContenutoDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testSalvaGruppoInModifica() throws Exception {
        String jsonMock = creaJsonPerSalvaGruppo();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        Map<String, Object> result = gruppoDiLavoroServiceImpl.salvaGruppoInModifica(httpServletRequest,gruppoConContenutoDTO);
        assertNotNull(result);
        assertNotNull(result.get("gruppoDTO"));
    }

    @Test
    void testSalvaGruppoInModifica_exception() throws Exception {
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        try{
            Map<String, Object> result = gruppoDiLavoroServiceImpl.salvaGruppoInModifica(httpServletRequest,gruppoConContenutoDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testEstraiGruppoDaModificareById() throws Exception {
        String jsonMock = creaJsonGruppiDiLavoroConContenutoMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        Map<String, Object> result = gruppoDiLavoroServiceImpl.estraiGruppoDaModificareById(httpServletRequest, new Long(1));
        assertNotNull(result);
        assertNotNull(result.get("gruppiConContenutoTotaliCount"));
    }

    @Test
    void testEstraiGruppoDaModificareById_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result = gruppoDiLavoroServiceImpl.estraiGruppoDaModificareById(httpServletRequest, new Long(1));
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    @Test
    void testEliminaInteroGruppo() throws Exception {
        String jsonMock = creaJsonGruppiDiLavoroConContenutoMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        Map<String, Object> result = gruppoDiLavoroServiceImpl.eliminaInteroGruppo(httpServletRequest, gruppoConContenutoDTO);
        assertNotNull(result);
    }

    @Test
    void testEliminaInteroGruppo_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
            Map<String, Object> result = gruppoDiLavoroServiceImpl.eliminaInteroGruppo(httpServletRequest, gruppoConContenutoDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    private String creaJsonPerSalvaGruppo(){
        String jsonMock = "{\n" +
                "   \"gruppoDTO\":{\n" +
                "      \"id\":null,\n" +
                "      \"nome\":\"prova gruppo\",\n" +
                "      \"mail\":\"prova@inps.it\",\n" +
                "      \"visualizzabile\":null,\n" +
                "      \"modificabile\":null,\n" +
                "      \"paginaCorrente\":0,\n" +
                "      \"numeroElementiPerPagina\":0\n" +
                "   },\n" +
                "   \"referenteDTOList\":[\n" +
                "      {\n" +
                "         \"id\":null,\n" +
                "         \"gruppoId\":null,\n" +
                "         \"matricolaAnagrafica\":\"82570000\",\n" +
                "         \"nome\":\"LUCIA\",\n" +
                "         \"cognome\":\"FUOCO\",\n" +
                "         \"indirizzoEmail\":\"lucia.fuoco@inps.it\",\n" +
                "         \"telefono\":\"0285621204\",\n" +
                "         \"area\":null,\n" +
                "         \"dataInserimento\":[\n" +
                "            2001,\n" +
                "            12,\n" +
                "            17,\n" +
                "            0,\n" +
                "            0\n" +
                "         ],\n" +
                "         \"dataChiusura\":null,\n" +
                "         \"codiceFiscale\":\"FCULCU72A53D086W\",\n" +
                "         \"regione\":\"LOMBARDIA\",\n" +
                "         \"dataNascita\":[\n" +
                "            1972,\n" +
                "            1,\n" +
                "            13,\n" +
                "            0,\n" +
                "            0\n" +
                "         ],\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      }\n" +
                "   ],\n" +
                "   \"ganttDTOList\":null,\n" +
                "   \"componenteDTOList\":[\n" +
                "      {\n" +
                "         \"id\":null,\n" +
                "         \"gruppoId\":null,\n" +
                "         \"matricolaAnagrafica\":\"00000120\",\n" +
                "         \"nome\":\"ORNELLA\",\n" +
                "         \"cognome\":\"ABATE\",\n" +
                "         \"idmRuolo\":null,\n" +
                "         \"indirizzoEmail\":null,\n" +
                "         \"telefono\":null,\n" +
                "         \"codiceFiscale\":\"BTARLL61D64A508S\",\n" +
                "         \"regione\":\"CAMPANIA\",\n" +
                "         \"dataNascita\":[\n" +
                "            1961,\n" +
                "            4,\n" +
                "            24,\n" +
                "            0,\n" +
                "            0\n" +
                "         ]\n" +
                "      }\n" +
                "   ],\n" +
                "   \"attivitaDTOList\":null\n" +
                "}";
        return jsonMock;
    }

    private String creaJsonGruppiDiLavoroConContenutoMock() {
        String jsonMock = "{\n" +
                "  \"gruppiConContenutoTotaliCount\": 1,\n" +
                "  \"gruppoConContenutoDTOList\": [\n" +
                "    {\n" +
                "      \"gruppoDTO\": {\n" +
                "        \"id\": 1,\n" +
                "        \"nome\": \"Gruppo A\",\n" +
                "        \"mail\": \"gruppoA@example.com\",\n" +
                "        \"visualizzabile\": true,\n" +
                "        \"modificabile\": false,\n" +
                "        \"paginaCorrente\": 1,\n" +
                "        \"numeroElementiPerPagina\": 10\n" +
                "      },\n" +
                "      \"referenteDTOList\": [\n" +
                "        {\n" +
                "          \"id\": 101,\n" +
                "          \"gruppoId\": 1,\n" +
                "          \"matricolaAnagrafica\": \"123ABC\",\n" +
                "          \"nome\": \"Mario\",\n" +
                "          \"cognome\": \"Rossi\",\n" +
                "          \"indirizzoEmail\": \"m.rossi@example.com\",\n" +
                "          \"telefono\": \"3331234567\",\n" +
                "          \"area\": \"IT\",\n" +
                "          \"dataInserimento\": \"2025-07-01T08:00:00\",\n" +
                "          \"dataChiusura\": null,\n" +
                "          \"codiceFiscale\": \"RSSMRA80A01H501X\",\n" +
                "          \"regione\": \"Lazio\",\n" +
                "          \"dataNascita\": \"1980-05-28T00:00:00\",\n" +
                "          \"paginaCorrente\": 1,\n" +
                "          \"numeroElementiPerPagina\": 10\n" +
                "        }\n" +
                "      ],\n" +
                "      \"ganttDTOList\": [],\n" +
                "      \"componenteDTOList\": [\n" +
                "        {\n" +
                "          \"id\": 201,\n" +
                "          \"gruppoId\": 1,\n" +
                "          \"matricolaAnagrafica\": \"456DEF\",\n" +
                "          \"nome\": \"Lucia\",\n" +
                "          \"cognome\": \"Bianchi\",\n" +
                "          \"idmRuolo\": \"RUOLO01\",\n" +
                "          \"indirizzoEmail\": \"l.bianchi@example.com\",\n" +
                "          \"telefono\": \"3347654321\",\n" +
                "          \"codiceFiscale\": \"BNCLCU85E41H501Z\",\n" +
                "          \"regione\": \"Lombardia\",\n" +
                "          \"dataNascita\": \"1985-09-10T00:00:00\"\n" +
                "        }\n" +
                "      ],\n" +
                "      \"attivitaDTOList\": []\n" +
                "    }\n" +
                "  ]\n" +
                "}\n";
        return jsonMock;
    }


}
