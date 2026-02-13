package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.DirezioneDTO;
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
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DirezioneServiceImplTest {

    @InjectMocks
    private DirezioneServiceImpl direzioneServiceImpl;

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
    void testEstraiTutteLeDirezioni() throws Exception {
        String jsonMock = creaJsonDirezioneMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        DirezioneDTO direzioneDTO = new DirezioneDTO();
        Map<String,Object> result = direzioneServiceImpl.estraiTutteLeDirezioni(httpServletRequest, direzioneDTO);
        assertNotNull(result);
        assertNotNull(result.get("direzioniTotaliCount"));
    }

    @Test
    void testEstraiTutteLeDirezioni_exception() throws Exception{
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            DirezioneDTO direzioneDTO = new DirezioneDTO();
            Map<String,Object> result = direzioneServiceImpl.estraiTutteLeDirezioni(httpServletRequest, direzioneDTO);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    private String creaJsonDirezioneMock() {
        String jsonMock = "{\n" +
                "   \"direzioniTotaliCount\":8,\n" +
                "   \"direzioneDTOList\":[\n" +
                "      {\n" +
                "         \"id\":1,\n" +
                "         \"descrizione\":\"MEMO\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":2,\n" +
                "         \"descrizione\":\"PES\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":3,\n" +
                "         \"descrizione\":\"PNRR\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":4,\n" +
                "         \"descrizione\":\"ALTRO\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":5,\n" +
                "         \"descrizione\":\"DCTII MEMO\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":6,\n" +
                "         \"descrizione\":\"DCTII PES\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":7,\n" +
                "         \"descrizione\":\"DCTII PNRR\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":8,\n" +
                "         \"descrizione\":\"DCTII ALTRO\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      }\n" +
                "   ]\n" +
                "}";
        return jsonMock;

    }

}
