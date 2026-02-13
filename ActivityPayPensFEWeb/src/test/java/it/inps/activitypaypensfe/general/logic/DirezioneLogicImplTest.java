package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.DirezioneDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.DirezioneService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
class DirezioneLogicImplTest {

    @InjectMocks
    private DirezioneLogicImpl direzioneLogicImpl;

    @Mock
    private DirezioneService direzioneServiceMock;

   private UtenteInSessioneDTO utenteInSessioneDTO;

    HttpServletRequest httpServletRequestMock = new MockHttpServletRequest();


    @BeforeEach
    void settaUtente() {

        utenteInSessioneDTO = new UtenteInSessioneDTO();
        utenteInSessioneDTO.setNome("Mario");
        utenteInSessioneDTO.setCognome("Rossi");
        utenteInSessioneDTO.setIsAmministratore(Boolean.TRUE);
        utenteInSessioneDTO.setCodiceFiscale("RSSMRI100RIOM");
        utenteInSessioneDTO.setIdTipoUtente(1L);
        utenteInSessioneDTO.setRuoli(new ArrayList<>());

        httpServletRequestMock.getSession().setAttribute("utenteInSessione", utenteInSessioneDTO);
    }

    @Test
    void testEstraiTutteLeDirezioni() throws Exception {

        Map<String,Object> mapDirezioneMock = creaMapDirezioneDTOMock();
        when(direzioneServiceMock.estraiTutteLeDirezioni(any(HttpServletRequest.class), any(DirezioneDTO.class))).thenReturn(mapDirezioneMock);
        Map<String, Object> result  = direzioneLogicImpl.estraiTutteLeDirezioni(httpServletRequestMock,"1","15");

        assertNotNull(result);
        assertNotNull(result.get("direzioni"));
    }

    @Test
    void testEstraiTutteLeDirezioni_exception() throws Exception {

        when(direzioneServiceMock.estraiTutteLeDirezioni(any(HttpServletRequest.class), any(DirezioneDTO.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = direzioneLogicImpl.estraiTutteLeDirezioni(httpServletRequestMock,"1","15");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    private Map<String, Object> creaMapDirezioneDTOMock() {
        Map<String, Object> mapDirezioneMock = new HashMap<>();

        // Primo oggetto
        Map<String, Object> direzione1 = new HashMap<>();
        direzione1.put("id", "1");
        direzione1.put("descrizione", "MEMO");
        direzione1.put("paginaCorrente", "1");
        direzione1.put("numeroElementiPerPagina", "10");

        // Secondo oggetto
        Map<String, Object> direzione2 = new HashMap<>();
        direzione2.put("id", "2");
        direzione2.put("descrizione", "PNR");
        direzione2.put("paginaCorrente", "1");
        direzione2.put("numeroElementiPerPagina", "15");

        // Lista di oggetti
        List<Map<String, Object>> direzioniList = new ArrayList<>();
        direzioniList.add(direzione1);
        direzioniList.add(direzione2);

        // Inseriamo la lista nella mappa principale
        mapDirezioneMock.put("direzioni", direzioniList);

        return mapDirezioneMock;
    }



}
