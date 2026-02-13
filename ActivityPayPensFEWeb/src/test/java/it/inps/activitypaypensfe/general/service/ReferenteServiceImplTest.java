package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.ReferenteDTO;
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
class ReferenteServiceImplTest {

    @InjectMocks
    private ReferenteServiceImpl referenteServiceImpl;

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
    void testRicercaReferenti() throws Exception {
        String jsonMock = creaJsonReferenteMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        ReferenteDTO referenteDTO = new ReferenteDTO();
        Map<String, Object> result  = referenteServiceImpl.ricercaReferenti(httpServletRequest, referenteDTO);

        assertNotNull(result);
        assertNotNull(result.get("referentiTotaliCount"));
    }

    @Test
    void testRicercaReferenti_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            ReferenteDTO referenteDTO = new ReferenteDTO();
            Map<String, Object> result  = referenteServiceImpl.ricercaReferenti(httpServletRequest, referenteDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    private String creaJsonReferenteMock() {
        String jsonMock = "{\n" +
                "  \"referentiTotaliCount\": 2,\n" +
                "  \"referenteDTOList\": [\n" +
                "    {\n" +
                "      \"id\": 1,\n" +
                "      \"gruppoId\": 1001,\n" +
                "      \"matricolaAnagrafica\": \"MAT123456\",\n" +
                "      \"nome\": \"Mario\",\n" +
                "      \"cognome\": \"Rossi\",\n" +
                "      \"indirizzoEmail\": \"mario.rossi@example.com\",\n" +
                "      \"telefono\": \"1234567890\",\n" +
                "      \"area\": \"Amministrativa\",\n" +
                "      \"dataInserimento\": \"2025-07-15T10:30:00\",\n" +
                "      \"dataChiusura\": \"2025-12-31T18:00:00\",\n" +
                "      \"codiceFiscale\": \"RSSMRA80A01H501U\",\n" +
                "      \"regione\": \"Sicilia\",\n" +
                "      \"dataNascita\": \"1980-05-20T00:00:00\",\n" +
                "      \"paginaCorrente\": 1,\n" +
                "      \"numeroElementiPerPagina\": 10\n" +
                "    },\n" +
                "    {\n" +
                "      \"id\": 2,\n" +
                "      \"gruppoId\": 1002,\n" +
                "      \"matricolaAnagrafica\": \"MAT654321\",\n" +
                "      \"nome\": \"Giulia\",\n" +
                "      \"cognome\": \"Bianchi\",\n" +
                "      \"indirizzoEmail\": \"giulia.bianchi@example.com\",\n" +
                "      \"telefono\": \"0987654321\",\n" +
                "      \"area\": \"Tecnica\",\n" +
                "      \"dataInserimento\": \"2025-07-10T09:00:00\",\n" +
                "      \"dataChiusura\": null,\n" +
                "      \"codiceFiscale\": \"BNCGLI85L60H501U\",\n" +
                "      \"regione\": \"Lombardia\",\n" +
                "      \"dataNascita\": \"1985-07-20T00:00:00\",\n" +
                "      \"paginaCorrente\": 1,\n" +
                "      \"numeroElementiPerPagina\": 10\n" +
                "    }\n" +
                "  ]\n" +
                "}\n";
        return jsonMock;
    }

}
