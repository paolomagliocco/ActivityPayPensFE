package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.HomeService;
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

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class HomeLogicImplTest {

    @Mock
    private HomeService mockHomeService;

    @InjectMocks
    private HomeLogicImpl homeLogicImplUnderTest;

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
    void testHome() throws Exception {
        // Setup
        when(mockHomeService.home(any(HttpServletRequest.class))).thenReturn(new HashMap<>());

        // Run the test
        final ModelAndView result = homeLogicImplUnderTest.home(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testHome_HomeServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockHomeService.home(any(HttpServletRequest.class))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final ModelAndView result = homeLogicImplUnderTest.home(request);

        // Verify the results
        assertThat(result).isNotNull();
    }
}
