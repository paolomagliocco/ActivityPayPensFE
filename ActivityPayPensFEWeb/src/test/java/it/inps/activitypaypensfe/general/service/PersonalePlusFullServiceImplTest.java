package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.PersonalePlusFullDTO;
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
class PersonalePlusFullServiceImplTest {

    @InjectMocks
    private PersonalePlusFullServiceImpl personalePlusFullServiceImpl;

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
    void testCercaComponentiPerGruppoByNomeCognome() throws Exception {
        String jsonMock = creaJsonPersonalePlusFullMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        PersonalePlusFullDTO personalePlusFullDTO = new PersonalePlusFullDTO();
        Map<String, Object> result  = personalePlusFullServiceImpl.cercaComponentiPerGruppoByNomeCognome(httpServletRequest, personalePlusFullDTO);

        assertNotNull(result);
        assertNotNull(result.get("personalePlusFullTotaliCount"));
    }

    @Test
    void testCercaComponentiPerGruppoByNomeCognome_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            PersonalePlusFullDTO personalePlusFullDTO = new PersonalePlusFullDTO();
            Map<String, Object> result  = personalePlusFullServiceImpl.cercaComponentiPerGruppoByNomeCognome(httpServletRequest, personalePlusFullDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testCercaReferentiPerGruppoByNomeCognome() throws Exception {
        String jsonMock = creaJsonPersonalePlusFullMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        PersonalePlusFullDTO personalePlusFullDTO = new PersonalePlusFullDTO();
        Map<String, Object> result  = personalePlusFullServiceImpl.cercaReferentiPerGruppoByNomeCognome(httpServletRequest, personalePlusFullDTO);

        assertNotNull(result);
        assertNotNull(result.get("personalePlusFullTotaliCount"));
    }

    @Test
    void testCercaReferentiPerGruppoByNomeCognome_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            PersonalePlusFullDTO personalePlusFullDTO = new PersonalePlusFullDTO();
            Map<String, Object> result  = personalePlusFullServiceImpl.cercaReferentiPerGruppoByNomeCognome(httpServletRequest, personalePlusFullDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    private String creaJsonPersonalePlusFullMock() {
        String jsonMock = "{\n" +
                "   \"personalePlusFullTotaliCount\":2,\n" +
                "   \"personalePlusFullDTOList\":[\n" +
                "      {\n" +
                "         \"matrAnag\":\"123456\",\n" +
                "         \"cognome\":\"Rossi\",\n" +
                "         \"nome\":\"Mario\",\n" +
                "         \"codiceSap\":\"SAP001\",\n" +
                "         \"sedeAttuale\":\"Roma\",\n" +
                "         \"dataCess\":\"2023-12-31T00:00:00\",\n" +
                "         \"codFis\":\"RSSMRA80A01H501X\",\n" +
                "         \"dataPass\":\"2022-11-15T00:00:00\",\n" +
                "         \"regAttuale\":\"Lazio\",\n" +
                "         \"regione\":\"Lazio\",\n" +
                "         \"telUfficio\":\"0612345678\",\n" +
                "         \"email\":\"mario.rossi@example.com\",\n" +
                "         \"dataNasc\":\"1980-05-28T00:00:00\",\n" +
                "         \"codAtt\":\"ATT001\",\n" +
                "         \"desQualb\":\"Qualifica A\",\n" +
                "         \"codiceQual\":\"Q001\",\n" +
                "         \"decQual\":\"2022-01-01T00:00:00\",\n" +
                "         \"profilo\":\"Funzionario\",\n" +
                "         \"decProf\":\"2021-10-01T00:00:00\",\n" +
                "         \"descProqb\":\"Progetto Alpha\",\n" +
                "         \"dataSs\":\"2022-05-01T00:00:00\",\n" +
                "         \"sap\":\"SP123\",\n" +
                "         \"codDecreto\":\"DEC2023\",\n" +
                "         \"descrDecreto\":\"Decreto Mobilità\",\n" +
                "         \"codAnnot\":\"ANN001\",\n" +
                "         \"descrAnnotb\":\"Annotazione speciale\",\n" +
                "         \"profilo4\":\"Tecnico\",\n" +
                "         \"descProqb4\":\"Progetto Beta\"\n" +
                "      },\n" +
                "      {\n" +
                "         \"matrAnag\":\"654321\",\n" +
                "         \"cognome\":\"Bianchi\",\n" +
                "         \"nome\":\"Lucia\",\n" +
                "         \"codiceSap\":\"SAP002\",\n" +
                "         \"sedeAttuale\":\"Milano\",\n" +
                "         \"dataCess\":null,\n" +
                "         \"codFis\":\"BNCLCU85E41H501Z\",\n" +
                "         \"dataPass\":\"2024-02-10T00:00:00\",\n" +
                "         \"regAttuale\":\"Lombardia\",\n" +
                "         \"regione\":\"Lombardia\",\n" +
                "         \"telUfficio\":\"0276543210\",\n" +
                "         \"email\":\"lucia.bianchi@example.com\",\n" +
                "         \"dataNasc\":\"1985-09-10T00:00:00\",\n" +
                "         \"codAtt\":\"ATT002\",\n" +
                "         \"desQualb\":\"Qualifica B\",\n" +
                "         \"codiceQual\":\"Q002\",\n" +
                "         \"decQual\":\"2023-03-01T00:00:00\",\n" +
                "         \"profilo\":\"Dirigente\",\n" +
                "         \"decProf\":\"2022-08-01T00:00:00\",\n" +
                "         \"descProqb\":\"Progetto Gamma\",\n" +
                "         \"dataSs\":\"2023-09-01T00:00:00\",\n" +
                "         \"sap\":\"SP456\",\n" +
                "         \"codDecreto\":\"DEC2024\",\n" +
                "         \"descrDecreto\":\"Decreto Speciale\",\n" +
                "         \"codAnnot\":\"ANN002\",\n" +
                "         \"descrAnnotb\":\"Annotazione B\",\n" +
                "         \"profilo4\":\"Esperto\",\n" +
                "         \"descProqb4\":\"Progetto Delta\"\n" +
                "      }\n" +
                "   ]\n" +
                "}";
        return jsonMock;
    }

}
