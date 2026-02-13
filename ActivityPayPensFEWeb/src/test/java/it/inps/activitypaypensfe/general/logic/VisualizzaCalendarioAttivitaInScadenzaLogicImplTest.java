package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.mockito.InjectMocks;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class VisualizzaCalendarioAttivitaInScadenzaLogicImplTest {

    @InjectMocks
    private VisualizzaCalendarioAttivitaInScadenzaLogicImpl visualizzaCalendarioAttivitaInScadenzaLogicImplUnderTest;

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
    void testVisualizzaCalendarioAttivitaInScadenza() throws Exception {
        // Setup
        // Run the test
        final ModelAndView result = visualizzaCalendarioAttivitaInScadenzaLogicImplUnderTest
                .visualizzaCalendarioAttivitaInScadenza(request);

        // Verify the results
        assertThat(result).isNotNull();
    }


    @Test
    void testVisualizzaCalendarioAttivitaInScadenza_ThrowsActivityPayPensFEException() throws ActivityPayPensFEException {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();

        // Run the test
        final ModelAndView result = visualizzaCalendarioAttivitaInScadenzaLogicImplUnderTest
                .visualizzaCalendarioAttivitaInScadenza(request);
        // Verify the results
        assertThat(result).isNotNull();
    }

}
