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
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LegameAttivitaCollegataServiceImplTest {

    @InjectMocks
    private LegameAttivitaCollegataServiceImpl legameAttivitaCollegataServiceImpl;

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
    void testSalvaLegamiAttivitaCollegate_json_null() throws Exception {
        List<DettaglioAttivitaDTO> dettaglioAttivitaDTOListMock = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTOListMock.add(dettaglioAttivitaDTO);

        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(null);
        Map<String, Object> result  = legameAttivitaCollegataServiceImpl.salvaLegamiAttivitaCollegate(httpServletRequest, "1", dettaglioAttivitaDTOListMock);
        assertNull(result);
    }

    @Test
    void testSalvaLegamiAttivitaCollegate_json_not_null() throws Exception {

        String resultJsonMock = creaListaAttivitaCollegateJsonMock();
        List<DettaglioAttivitaDTO> dettaglioAttivitaDTOListMock = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTOListMock.add(dettaglioAttivitaDTO);

        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(resultJsonMock);
        Map<String, Object> result  = legameAttivitaCollegataServiceImpl.salvaLegamiAttivitaCollegate(httpServletRequest, "1", dettaglioAttivitaDTOListMock);
        assertNotNull(result);
    }


    @Test
    void testSalvaLegamiAttivitaCollegate_exception() throws Exception {
        List<DettaglioAttivitaDTO> dettaglioAttivitaDTOListMock = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTOListMock.add(dettaglioAttivitaDTO);
        try {
            when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
            Map<String, Object> result = legameAttivitaCollegataServiceImpl.salvaLegamiAttivitaCollegate(httpServletRequest, "1", dettaglioAttivitaDTOListMock);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testRicercaLegamiAttivitaCollegateByIdAttivita_json_null() throws Exception {
        List<DettaglioAttivitaDTO> dettaglioAttivitaDTOListMock = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTOListMock.add(dettaglioAttivitaDTO);

        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(null);
        Map<String, Object> result  = legameAttivitaCollegataServiceImpl.ricercaLegamiAttivitaCollegateByIdAttivita(httpServletRequest, new Long(1));
        assertNull(result);
    }

    @Test
    void testRicercaLegamiAttivitaCollegateByIdAttivita_json_not_null() throws Exception {
        String resultJsonMock = creaListaAttivitaCollegateJsonMock();
        List<DettaglioAttivitaDTO> dettaglioAttivitaDTOListMock = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTOListMock.add(dettaglioAttivitaDTO);

        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(resultJsonMock);
        Map<String, Object> result  = legameAttivitaCollegataServiceImpl.ricercaLegamiAttivitaCollegateByIdAttivita(httpServletRequest, new Long(1));
        assertNotNull(result);
    }


    @Test
    void testRicercaLegamiAttivitaCollegateByIdAttivita_exception() throws Exception {
        List<DettaglioAttivitaDTO> dettaglioAttivitaDTOListMock = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTOListMock.add(dettaglioAttivitaDTO);
        try {
            when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
            Map<String, Object> result = legameAttivitaCollegataServiceImpl.ricercaLegamiAttivitaCollegateByIdAttivita(httpServletRequest, new Long(1));
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }



    private Map<String, Object> creaMapLegameAttivitaCollegataDTOMock(){
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("result", true);

        Map<String, Object> legameMap = new LinkedHashMap<>();
        legameMap.put("idAttivitaOrigine", 21138);
        legameMap.put("attivitaCollegateDTOList", null);

        response.put("legameAttivitaCollegataSalvata", legameMap);
        return response;
    }

    private String creaListaAttivitaCollegateJsonMock(){
        return "{\n" +
                "  \"result\": true,\n" +
                "  \"legameAttivitaCollegataSalvata\": {\n" +
                "      \"idAttivitaOrigine\": 21138,\n" +
                "      \"attivitaCollegateDTOList\": null\n" +
                "  }\n" +
                "}";
    }

}
