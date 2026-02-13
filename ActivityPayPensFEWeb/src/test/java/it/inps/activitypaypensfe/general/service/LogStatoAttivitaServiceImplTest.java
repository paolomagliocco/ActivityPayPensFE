package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.LogStatoAttivitaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;

import java.util.Arrays;
import java.util.List;
import javax.servlet.http.HttpServletRequest;

import it.inps.activitypaypensfe.general.utility.Utility;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.*;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_METHOD)
class LogStatoAttivitaServiceImplTest {

    @Mock
    private RestTemplate restTemplate;

    @InjectMocks
    private LogStatoAttivitaServiceImpl logStatoAttivitaService;

    private MockedStatic<Utility> mockedUtility;

    @BeforeEach
    public void setUp() {
        mockedUtility = Mockito.mockStatic(Utility.class);
        mockedUtility.when(Utility::getMicroservizioMsOrchestratoreUrl)
                .thenReturn("http://localhost:8082/ActivityPayPensFE/msAppOrchestatore/");
    }

    @AfterEach
    public void tearDown() {
        mockedUtility.close(); // Chiude il mock statico dopo il test
    }

    @Test
    void testGetLogsByAttivitaSuccess() throws ActivityPayPensFEException {
        Long idAttivita = 1L;
        HttpServletRequest mockRequest = Mockito.mock(HttpServletRequest.class);
        UtenteInSessioneDTO mockUtenteInSessioneDTO = Mockito.mock(UtenteInSessioneDTO.class);
        HttpHeaders mockHeaders = new HttpHeaders();
        mockHeaders.setContentType(MediaType.APPLICATION_JSON);

        when(Utility.creaHeaders(anyString(), anyBoolean())).thenReturn(mockHeaders);

        List<LogStatoAttivitaDTO> expectedLogs = Arrays.asList(
                new LogStatoAttivitaDTO(), // Inizializza questi oggetti come necessario
                new LogStatoAttivitaDTO()
        );

        // Configura il comportamento del restTemplate mockato per ritornare una risposta attesa
        when(restTemplate.exchange(
                any(String.class),
                eq(HttpMethod.GET),
                any(HttpEntity.class),
                any(ParameterizedTypeReference.class),
                eq(idAttivita)))
                .thenReturn(new ResponseEntity<>(expectedLogs, HttpStatus.OK));

        List<LogStatoAttivitaDTO> actualLogs = logStatoAttivitaService.getLogsByAttivita(mockRequest, idAttivita, mockUtenteInSessioneDTO);

        assertEquals(expectedLogs, actualLogs, "I log ritornati devono corrispondere ai log attesi");
    }


    @Test
    void testGetLogsByAttivitaThrowsException() {
        Long idAttivita = 2L;
        HttpServletRequest mockRequest = Mockito.mock(HttpServletRequest.class);
        UtenteInSessioneDTO mockUtenteInSessioneDTO = Mockito.mock(UtenteInSessioneDTO.class);
        HttpHeaders mockHeaders = new HttpHeaders();
        mockHeaders.setContentType(MediaType.APPLICATION_JSON);

        // Simula la risposta di Utility.creaHeaders
        when(Utility.creaHeaders(anyString(), anyBoolean())).thenReturn(mockHeaders);

        // Configura il restTemplate mockato per lanciare un'eccezione
        when(restTemplate.exchange(
                any(String.class),
                eq(HttpMethod.GET),
                any(HttpEntity.class),
                any(ParameterizedTypeReference.class),
                eq(idAttivita)))
                .thenThrow(new RestClientException("Errore di connessione"));

        // Verifica che il metodo sollevi l'eccezione attesa quando si verifica un errore
        assertThrows(ActivityPayPensFEException.class, () -> {
            logStatoAttivitaService.getLogsByAttivita(mockRequest, idAttivita, mockUtenteInSessioneDTO);
        }, "Deve essere sollevata un'eccezione ActivityPayPensFEException");
    }

}

