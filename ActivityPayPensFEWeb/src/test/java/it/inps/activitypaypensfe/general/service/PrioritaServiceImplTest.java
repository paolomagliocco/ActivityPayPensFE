package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.PrioritaDTO;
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
class PrioritaServiceImplTest {

    @InjectMocks
    private PrioritaServiceImpl prioritaServiceImpl;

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
    void testEstraiTutteLePriorita() throws Exception {
        String jsonMock = creaJsonPrioritaMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        PrioritaDTO prioritaDTO = new PrioritaDTO();
        Map<String, Object> result  = prioritaServiceImpl.estraiTutteLePriorita(httpServletRequest, prioritaDTO);

        assertNotNull(result);
        assertNotNull(result.get("prioritaTotaliCount"));
    }

    @Test
    void testEstraiTutteLePriorita_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            PrioritaDTO prioritaDTO = new PrioritaDTO();
            Map<String, Object> result  = prioritaServiceImpl.estraiTutteLePriorita(httpServletRequest, prioritaDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    private String creaJsonPrioritaMock() {
        String jsonMock = "{\n" +
                "   \"prioritaTotaliCount\":6,\n" +
                "   \"prioritaDTOList\":[\n" +
                "      {\n" +
                "         \"id\":1,\n" +
                "         \"descrizione\":\"Bassa\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":2,\n" +
                "         \"descrizione\":\"Medio Bassa\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":3,\n" +
                "         \"descrizione\":\"Media\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":4,\n" +
                "         \"descrizione\":\"Medio Alta\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":5,\n" +
                "         \"descrizione\":\"Alta\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":6,\n" +
                "         \"descrizione\":\"Urgente\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      }\n" +
                "   ]\n" +
                "}";
        return jsonMock;

    }

}
