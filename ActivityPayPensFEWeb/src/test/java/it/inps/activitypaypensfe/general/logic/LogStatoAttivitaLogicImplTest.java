package it.inps.activitypaypensfe.general.logic;
import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.LogStatoAttivitaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.LogStatoAttivitaService;
import it.inps.activitypaypensfe.general.utility.Utility;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.Mockito;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

import javax.servlet.http.HttpServletRequest;
import java.util.Arrays;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LogStatoAttivitaLogicImplTest {

    @Mock
    private LogStatoAttivitaService logStatoAttivitaService;

    @Mock
    private HttpServletRequest request;

    @InjectMocks
    private LogStatoAttivitaLogicImpl logStatoAttivitaLogic;

    private List<LogStatoAttivitaDTO> expectedLogs;

    @BeforeEach
    public void setUp() throws ActivityPayPensFEException {
        // Simula la lista di log che ti aspetti di ricevere dal servizio
        expectedLogs = Arrays.asList(
                new LogStatoAttivitaDTO(), // Inizializza questi oggetti come necessario
                new LogStatoAttivitaDTO()
        );

        // Configura il comportamento mockato del servizio
        when(logStatoAttivitaService.getLogsByAttivita(any(HttpServletRequest.class), any(Long.class), any(UtenteInSessioneDTO.class)))
                .thenReturn(expectedLogs);
    }

    @Test
    void testGetLogsByAttivita() throws ActivityPayPensFEException {
        Long idAttivita = 1L; // Usa un ID di esempio per l'attività

        // Inizializza un oggetto mock per la sessione utente
        UtenteInSessioneDTO utenteInSessioneDTO = new UtenteInSessioneDTO(); // Inizializza come necessario

        try (MockedStatic<Utility> mocked = Mockito.mockStatic(Utility.class)) {
            mocked.when(() -> Utility.getUtenteInSessione(request)).thenReturn(utenteInSessioneDTO);

            // Esegue il metodo da testare
            List<LogStatoAttivitaDTO> actualLogs = logStatoAttivitaLogic.getLogsByAttivita(request, idAttivita);

            // Verifica che il servizio sia stato chiamato con i parametri corretti
            verify(logStatoAttivitaService).getLogsByAttivita(eq(request), eq(idAttivita), eq(utenteInSessioneDTO));

            // Verifica che il metodo ritorni la lista attesa
            assertEquals(expectedLogs, actualLogs, "I log ritornati devono corrispondere ai log attesi");
        }
    }
}
