package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.TimeLineService;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.mockito.InjectMocks;
import org.mockito.Mock;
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
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TimeLineLogicImplTest {

    @Mock
    private TimeLineService mockTimelineService;

    @InjectMocks
    private TimeLineLogicImpl timeLineLogicImplUnderTest;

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
    void testTimeLine() throws Exception {
        // Setup
        when(mockTimelineService.attivitaTimeLine(
                request, "1","6")).thenReturn(new HashMap<>());

        // Run the test
        final ModelAndView result = timeLineLogicImplUnderTest.timeLine(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testTimeLine_TimeLineServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockTimelineService.attivitaTimeLine(any(HttpServletRequest.class), eq("1"), eq("6")))
                .thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final ModelAndView result = timeLineLogicImplUnderTest.timeLine(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAttivitaTimeLine() throws Exception {
        // Setup
        when(mockTimelineService.attivitaTimeLine(
                request, "1","12"))
                .thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = timeLineLogicImplUnderTest.attivitaTimeLine(request, "1","numeroMesi");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAttivitaTimeLine_TimeLineServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockTimelineService.attivitaTimeLine(any(HttpServletRequest.class), eq("1"), eq("numeroMesi")))
                .thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = timeLineLogicImplUnderTest.attivitaTimeLine(request, "1","numeroMesi");

        // Verify the results
        assertThat(result).isNotNull();
    }
}
