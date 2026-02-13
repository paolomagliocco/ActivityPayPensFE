package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.PrioritaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.PrioritaService;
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
class PrioritaLogicImplTest {

    @InjectMocks
    private PrioritaLogicImpl prioritaLogicImpl;

    @Mock
    private PrioritaService prioritaServiceMock;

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
    void testEstraiTutteLePriorita() throws Exception {

        Map<String,Object> mapPrioritaMock = creaMapPrioritaDTOMock();
        when(prioritaServiceMock.estraiTutteLePriorita(any(HttpServletRequest.class), any(PrioritaDTO.class))).thenReturn(mapPrioritaMock);
        Map<String, Object> result  = prioritaLogicImpl.estraiTutteLePriorita(httpServletRequestMock,"1","15");

        assertNotNull(result);
        assertNotNull(result.get("priorita"));
    }

    @Test
    void testEstraiTutteLePriorita_exception() throws Exception {

        when(prioritaServiceMock.estraiTutteLePriorita(any(HttpServletRequest.class), any(PrioritaDTO.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = prioritaLogicImpl.estraiTutteLePriorita(httpServletRequestMock,"1","15");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    private Map<String, Object> creaMapPrioritaDTOMock() {
        Map<String, Object> mapPrioritaMock = new HashMap<>();

        // Primo oggetto
        Map<String, Object> priorita1 = new HashMap<>();
        priorita1.put("id", "1");
        priorita1.put("descrizione", "BASSA");
        priorita1.put("paginaCorrente", "1");
        priorita1.put("numeroElementiPerPagina", "10");

        // Secondo oggetto
        Map<String, Object> priorita2 = new HashMap<>();
        priorita2.put("id", "2");
        priorita2.put("descrizione", "MEDIA");
        priorita2.put("paginaCorrente", "1");
        priorita2.put("numeroElementiPerPagina", "15");


        // Secondo oggetto
        Map<String, Object> priorita3 = new HashMap<>();
        priorita2.put("id", "3");
        priorita2.put("descrizione", "ALTA");
        priorita2.put("paginaCorrente", "1");
        priorita2.put("numeroElementiPerPagina", "15");

        // Lista di oggetti
        List<Map<String, Object>> prioritaList = new ArrayList<>();
        prioritaList.add(priorita1);
        prioritaList.add(priorita2);
        prioritaList.add(priorita3);

        // Inseriamo la lista nella mappa principale
        mapPrioritaMock.put("priorita", prioritaList);

        return mapPrioritaMock;
    }



}
