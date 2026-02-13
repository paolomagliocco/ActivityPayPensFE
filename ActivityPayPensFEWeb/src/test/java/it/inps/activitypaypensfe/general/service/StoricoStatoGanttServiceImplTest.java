package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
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
class StoricoStatoGanttServiceImplTest {

    @InjectMocks
    private StoricoStatoGanttServiceImpl storicoStatoGanttServiceImpl;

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
    void testRicercaStoricoStatoGanttByIdGantt() throws Exception {
        String jsonMock = creaJsonStoricoStatoGanttMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        Map<String, Object> result  = storicoStatoGanttServiceImpl.ricercaStoricoStatoGanttByIdGantt(httpServletRequest, "1");

        assertNotNull(result);
        assertNotNull(result.get("storicoStatiGanttTotaliCount"));
    }

    @Test
    void testRicercaStoricoStatoGanttByIdGantt_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result  = storicoStatoGanttServiceImpl.ricercaStoricoStatoGanttByIdGantt(httpServletRequest, "1");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    private String creaJsonStoricoStatoGanttMock() {
        String jsonMock = "{\n" +
                "  \"storicoStatiGanttTotaliCount\": 2,\n" +
                "  \"storicoStatoGanttDTOList\": [\n" +
                "    {\n" +
                "      \"id\": 1,\n" +
                "      \"ganttId\": 101,\n" +
                "      \"statoPrecedente\": \"In attesa\",\n" +
                "      \"statoAttuale\": \"Approvato\",\n" +
                "      \"prioritaPrecedente\": \"Bassa\",\n" +
                "      \"prioritaAttuale\": \"Alta\",\n" +
                "      \"direzionePrecedente\": \"Nord\",\n" +
                "      \"direzioneAttuale\": \"Sud\",\n" +
                "      \"nomePrecedente\": \"Progetto A\",\n" +
                "      \"nomeAttuale\": \"Progetto B\",\n" +
                "      \"visiblePrecedente\": true,\n" +
                "      \"visibleAttuale\": false,\n" +
                "      \"utente\": \"pmagliocco\",\n" +
                "      \"dataInizioPrecedente\": \"2025-07-01T08:00:00\",\n" +
                "      \"dataInizioAttuale\": \"2025-07-02T08:00:00\",\n" +
                "      \"dataFinePrecedente\": \"2025-07-31T18:00:00\",\n" +
                "      \"dataFineAttuale\": \"2025-08-01T18:00:00\",\n" +
                "      \"dataPubblicazionePrecedente\": \"2025-06-30T10:00:00\",\n" +
                "      \"dataPubblicazioneAttuale\": \"2025-07-01T10:00:00\",\n" +
                "      \"dataTestPrecedente\": \"2025-07-10T10:00:00\",\n" +
                "      \"dataTestAttuale\": \"2025-07-12T10:00:00\",\n" +
                "      \"dataProduzionePrecedente\": \"2025-07-15T10:00:00\",\n" +
                "      \"dataProduzioneAttuale\": \"2025-07-20T10:00:00\",\n" +
                "      \"timeStamp\": \"2025-07-30T15:30:00\",\n" +
                "      \"dataModifica\": \"2025-07-31T09:00:00\"\n" +
                "    },\n" +
                "    {\n" +
                "      \"id\": 2,\n" +
                "      \"ganttId\": 102,\n" +
                "      \"statoPrecedente\": \"Bozza\",\n" +
                "      \"statoAttuale\": \"Approvato\",\n" +
                "      \"prioritaPrecedente\": \"Media\",\n" +
                "      \"prioritaAttuale\": \"Alta\",\n" +
                "      \"direzionePrecedente\": \"Est\",\n" +
                "      \"direzioneAttuale\": \"Ovest\",\n" +
                "      \"nomePrecedente\": \"Gantt X\",\n" +
                "      \"nomeAttuale\": \"Gantt Y\",\n" +
                "      \"visiblePrecedente\": false,\n" +
                "      \"visibleAttuale\": true,\n" +
                "      \"utente\": \"user2\",\n" +
                "      \"dataInizioPrecedente\": \"2025-06-01T08:00:00\",\n" +
                "      \"dataInizioAttuale\": \"2025-06-02T08:00:00\",\n" +
                "      \"dataFinePrecedente\": \"2025-06-30T18:00:00\",\n" +
                "      \"dataFineAttuale\": \"2025-07-01T18:00:00\",\n" +
                "      \"dataPubblicazionePrecedente\": \"2025-05-30T10:00:00\",\n" +
                "      \"dataPubblicazioneAttuale\": \"2025-06-01T10:00:00\",\n" +
                "      \"dataTestPrecedente\": \"2025-06-10T10:00:00\",\n" +
                "      \"dataTestAttuale\": \"2025-06-12T10:00:00\",\n" +
                "      \"dataProduzionePrecedente\": \"2025-06-15T10:00:00\",\n" +
                "      \"dataProduzioneAttuale\": \"2025-06-20T10:00:00\",\n" +
                "      \"timeStamp\": \"2025-06-30T15:30:00\",\n" +
                "      \"dataModifica\": \"2025-07-01T09:00:00\"\n" +
                "    }\n" +
                "  ]\n" +
                "}\n";
        return jsonMock;
    }

}
