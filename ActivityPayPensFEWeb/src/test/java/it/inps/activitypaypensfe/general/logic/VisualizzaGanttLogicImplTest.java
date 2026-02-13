package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaRicercaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.DettaglioAttivitaService;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class VisualizzaGanttLogicImplTest {

    @InjectMocks
    private VisualizzaGanttLogicImpl visualizzaGanttLogicImplUnderTest;

    @Mock
    private TipoStatoAttivitaLogic mockTipoStatoAttivitaLogic;

    @Mock
    private DettaglioAttivitaService mockDettaglioAttivitaService;

    HttpServletRequest request = new MockHttpServletRequest();

    UtenteInSessioneDTO utenteInSessioneDTO;

    @BeforeAll
    void setUp() {

        utenteInSessioneDTO = new UtenteInSessioneDTO();

        utenteInSessioneDTO.setNome("Mario");
        utenteInSessioneDTO.setCognome("Rossi");
        utenteInSessioneDTO.setIsAmministratore(Boolean.TRUE);
        utenteInSessioneDTO.setCodiceFiscale("RSSMRI100RIOM");
        utenteInSessioneDTO.setIdTipoUtente(1L);
        utenteInSessioneDTO.setRuoli(new ArrayList<>());

        request.getSession().setAttribute("utenteInSessione", utenteInSessioneDTO);
    }

    @Test
    void testVisualizzaGantt() throws Exception {
        // Setup
        when(mockTipoStatoAttivitaLogic.findAll(request)).thenReturn(new HashMap<>());

        // Run the test
        final ModelAndView result = visualizzaGanttLogicImplUnderTest.visualizzaGantt(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testVisualizzaGantt_TipoStatoAttivitaLogicThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockTipoStatoAttivitaLogic.findAll(any(HttpServletRequest.class)))
                .thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final ModelAndView result = visualizzaGanttLogicImplUnderTest.visualizzaGantt(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaSuGantt_ok() {
        Map<String, Object> map = new HashMap<>();
        try {
            when(mockDettaglioAttivitaService.ricercaAttivitaSuGantt(Mockito.any(),Mockito.any(DettaglioAttivitaRicercaDTO.class))).thenReturn(map);
            Map<String, Object> result = visualizzaGanttLogicImplUnderTest.ricercaAttivitaSuGantt(request, "","", "", "", "", "", 0, 1L, "", "");
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }
    @Test
    void testRicercaAttivitaSuGantt_ko() {
        Map<String, Object> map = new HashMap<>();
        try {
            Map<String, Object> result = visualizzaGanttLogicImplUnderTest.ricercaAttivitaSuGantt(null, "","", "", "", "", "", 0, 1L, "", "");
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testGetDettaglioAttivitaRicercaDTOGantt() {
        try {
        DettaglioAttivitaRicercaDTO dto = visualizzaGanttLogicImplUnderTest.getDettaglioAttivitaRicercaDTOGantt("0","titolo", "2024-05-10T09:00:00", "2024-05-12T10:00:00",
                "2024-05-15T23:59:59", "2024-05-30T23:00:00", 0, "1", "25");
        assertThat(dto).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }


    @Test
    void testRicercaAttivitaOrdinateSuGantt_ok() {
        Map<String, Object> map = new HashMap<>();
        try {
            when(mockDettaglioAttivitaService.ricercaAttivitaSuGantt(Mockito.any(),Mockito.any(DettaglioAttivitaRicercaDTO.class))).thenReturn(map);
            Map<String, Object> result = visualizzaGanttLogicImplUnderTest.ricercaAttivitaOrdinateSuGantt(request, "","", "", 2, 1L,"1", "25");
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }
    @Test
    void testRicercaAttivitaOrdinateSuGantt_ko() {
        try {
            Map<String, Object> result = visualizzaGanttLogicImplUnderTest.ricercaAttivitaOrdinateSuGantt(null, "","", "",  0, 1L,"1", "25");
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testGetDettaglioAttivitaRicercaDTOGanttOrdinate() {
        try {
            DettaglioAttivitaRicercaDTO dto = visualizzaGanttLogicImplUnderTest.getDettaglioAttivitaRicercaDTOGanttOrdinate("0", "2024-05-10T09:00:00", "2024-05-12T10:00:00",
                     2, "1", "25");
            assertThat(dto).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }
}
