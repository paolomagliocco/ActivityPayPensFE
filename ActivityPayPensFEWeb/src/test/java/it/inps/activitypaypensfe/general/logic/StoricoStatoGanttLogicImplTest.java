package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.StoricoStatoGanttService;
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
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
class StoricoStatoGanttLogicImplTest {

    @InjectMocks
    private StoricoStatoGanttLogicImpl storicoStatoGanttLogic;

    @Mock
    private StoricoStatoGanttService storicoStatoServiceMock;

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
    void testRicercaStoricoStatoGanttByIdGantt() throws Exception {
        Map<String,Object> mapStoricoStatoGanttMock = creaMapStoricoStatoGanttDTOMock();
        when(storicoStatoServiceMock.ricercaStoricoStatoGanttByIdGantt(any(HttpServletRequest.class), any(String.class))).thenReturn(mapStoricoStatoGanttMock);
        Map<String, Object> result  = storicoStatoGanttLogic.ricercaStoricoStatoGanttByIdGantt(httpServletRequestMock, "1");
        assertNotNull(result);
        assertNotNull(result.get("nomeAttuale"));
    }

    @Test
    void testRicercaReferenti_exception() throws Exception {

        when(storicoStatoServiceMock.ricercaStoricoStatoGanttByIdGantt(any(HttpServletRequest.class), any(String.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = storicoStatoGanttLogic.ricercaStoricoStatoGanttByIdGantt(httpServletRequestMock, "1");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    private Map<String, Object> creaMapStoricoStatoGanttDTOMock() {
        Map<String, Object> map = new HashMap<>();

        map.put("id", 1L);
        map.put("ganttId", 100L);
        map.put("statoPrecedente", "In lavorazione");
        map.put("statoAttuale", "Approvato");
        map.put("prioritaPrecedente", "Alta");
        map.put("prioritaAttuale", "Media");
        map.put("direzionePrecedente", "MEMO");
        map.put("direzioneAttuale", "PRODUZIONE");
        map.put("nomePrecedente", "Gantt 1");
        map.put("nomeAttuale", "Gantt 2");
        map.put("visiblePrecedente", false);
        map.put("visibleAttuale", true);
        map.put("utente", "Mario Rossi");

        map.put("dataInizioPrecedente", LocalDateTime.of(2024, 8, 1, 0, 0));
        map.put("dataInizioAttuale", LocalDateTime.of(2025, 8, 1, 0, 0));
        map.put("dataFinePrecedente", LocalDateTime.of(2024, 8, 5, 0, 0));
        map.put("dataFineAttuale", LocalDateTime.of(2025, 8, 5, 0, 0));
        map.put("dataPubblicazionePrecedente", LocalDateTime.of(2024, 7, 31, 0, 0));
        map.put("dataPubblicazioneAttuale", LocalDateTime.of(2025, 7, 31, 0, 0));
        map.put("dataTestPrecedente", LocalDateTime.of(2024, 8, 2, 0, 0));
        map.put("dataTestAttuale", LocalDateTime.of(2025, 8, 2, 0, 0));
        map.put("dataProduzionePrecedente", LocalDateTime.of(2024, 8, 7, 0, 0));
        map.put("dataProduzioneAttuale", LocalDateTime.of(2025, 8, 7, 0, 0));

        map.put("timeStamp", LocalDateTime.now());
        map.put("dataModifica", LocalDateTime.now());

        return map;
    }




}
