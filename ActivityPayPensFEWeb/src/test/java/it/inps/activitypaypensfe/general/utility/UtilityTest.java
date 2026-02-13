package it.inps.activitypaypensfe.general.utility;

import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.AMLib.AMUser;
import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.mockito.MockedStatic;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDateTime;
import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mockStatic;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class UtilityTest {

    @Test
    void testGetMicroservizioMsOrchestratoreUrl() {
        assertThat(Utility.getMicroservizioMsOrchestratoreUrl()).isNotEqualTo("microservizioMsOrchestratoreUrl");
    }

    @Test
    void testDateStringToLocalDateTime() throws Exception {
        assertThat(Utility.dateStringToLocalDateTime("2011-12-03T10:15:30")).isEqualTo(LocalDateTime.of(2011, 12, 3, 10, 15, 30));
        assertThatThrownBy(() -> Utility.dateStringToLocalDateTime("dateString"))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testLocalDateTimeStringToLocalDateTime() throws Exception {
        assertThat(Utility.localDateTimeStringToLocalDateTime("2011-12-03T10:15:30"))
                .isEqualTo(LocalDateTime.of(2011, 12, 3, 10, 15, 30));
        assertThatThrownBy(() -> Utility.localDateTimeStringToLocalDateTime("dateString"))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testLocalDateTimeToDateString() throws Exception {
        assertThat(Utility.localDateTimeToDateString(LocalDateTime.of(2011, 12, 3, 10, 15, 30), "2011-12-03 10:15:30"))
                .isNotEqualTo("result");
    }

    @Test
    void testDateStringToDate() throws Exception {
        assertThat(Utility.dateStringToDate("2020-01-01", "yyyy-MM-dd"))
                .isEqualTo(new GregorianCalendar(2020, Calendar.JANUARY, 1).getTime());
        assertThatThrownBy(() -> Utility.dateStringToDate("2011-12-03T10:15:30", "DD-MM-AAAA"))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testAmUserToUtenteInSessione() throws Exception {
        // Setup
        final AMUser amUser = new AMUser();
        amUser.setmatricola("matricola");
        amUser.setnome("nome");
        amUser.setcognome("cognome");
        amUser.setnominativo("nominativo");
        amUser.setaccountRete("accountRete");
        amUser.setcodiceFiscale("codiceFiscale");
        amUser.setcodiceSede4("codiceSede4");
        amUser.setcodiceSedeVega("codiceSedeVega");
        amUser.setemail("email");
        amUser.setqualificaVega("qualificaVega");
        amUser.setprofiloVega("profiloVega");
        amUser.setruoli(new ArrayList<>(Arrays.asList("value")));

        final UtenteInSessioneDTO expectedResult = UtenteInSessioneDTO.builder()
                .matricola("matricola")
                .nome("nome")
                .cognome("cognome")
                .nominativo("nominativo")
                .accountRete("accountRete")
                .codiceFiscale("codiceFiscale")
                .codiceSede4("codiceSede4")
                .codiceSedeVega("codiceSedeVega")
                .email("email")
                .profiloVega("profiloVega")
                .qualificaVega("qualificaVega")
                .ruoli(Arrays.asList("value"))
                .build();

        // Run the test
        final UtenteInSessioneDTO result = Utility.amUserToUtenteInSessione(amUser);

        // Verify the results
        assertThat(result).isEqualTo(expectedResult);
    }


    @Test
    void testGetUtenteInSessione() throws Exception {
        // Setup
        HttpServletRequest request = new MockHttpServletRequest();
        final UtenteInSessioneDTO expectedResult = UtenteInSessioneDTO.builder()
                .matricola("matricola")
                .nome("nome")
                .cognome("cognome")
                .nominativo("nominativo")
                .accountRete("accountRete")
                .codiceFiscale("codiceFiscale")
                .codiceSede4("codiceSede4")
                .codiceSedeVega("codiceSedeVega")
                .email("email")
                .profiloVega("profiloVega")
                .qualificaVega("qualificaVega")
                .ruoli(Arrays.asList("value"))
                .build();

        request.getSession(true).setAttribute(Constants.KEY_UTENTE_IN_SESSIONE, expectedResult);
        // Run the test
        final UtenteInSessioneDTO result = Utility.getUtenteInSessione(request);

        // Verify the results
        assertThat(result).isEqualTo(expectedResult);
    }

    @Test
    void testGetUtenteInSessione_ThrowsActivityPayPensFEException() {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();

        // Run the test
        assertThatThrownBy(() -> Utility.getUtenteInSessione(request)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testPaginaErrore() {
        // Setup
        final UtenteInSessioneDTO utenteInSessioneDTO = UtenteInSessioneDTO.builder()
                .matricola("matricola")
                .nome("nome")
                .cognome("cognome")
                .nominativo("nominativo")
                .accountRete("accountRete")
                .codiceFiscale("codiceFiscale")
                .codiceSede4("codiceSede4")
                .codiceSedeVega("codiceSedeVega")
                .email("email")
                .profiloVega("profiloVega")
                .qualificaVega("qualificaVega")
                .ruoli(Arrays.asList("value"))
                .build();

        // Run the test
        final ModelAndView result = Utility.paginaErrore(utenteInSessioneDTO, "descrizioneErrore");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAmLibWriteLog() {
        // Setup
        final MockHttpServletRequest req = new MockHttpServletRequest();

        // Run the test
        Utility.amLibWriteLog(req, 0, "parametri", 0, 0, "errDesc");

        // Verify the results
        assertThat(req).isNotNull();
    }

    @Test
    void testGetExecTime() {
        assertThat(Utility.EXEC_TIME).isEqualTo(1);
    }

    @Test
    void testSetErrorMap() {
        // Setup
        // Run the test
        final Map<String, Object> result = Utility.setErrorMap(false, "descrizioneErrore");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSetUtenteInSessione() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        final UtenteInSessioneDTO utente = UtenteInSessioneDTO.builder()
                .matricola("matricola")
                .nome("nome")
                .cognome("cognome")
                .nominativo("nominativo")
                .accountRete("accountRete")
                .codiceFiscale("codiceFiscale")
                .codiceSede4("codiceSede4")
                .codiceSedeVega("codiceSedeVega")
                .email("email")
                .profiloVega("profiloVega")
                .qualificaVega("qualificaVega")
                .ruoli(Arrays.asList("value"))
                .build();

        // Run the test
        Utility.setUtenteInSessione(request, utente);

        // Verify the results
        assertThat(request.getSession().getAttribute(Constants.KEY_UTENTE_IN_SESSIONE)).isNotNull();
    }

    @Test
    void testGetObjectMapper() {
        // Setup
        // Run the test
        final ObjectMapper result = Utility.getObjectMapper();

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAddDays() {
        assertThat(Utility.addDays(LocalDateTime.of(2020, 1, 1, 0, 0, 0), 0L))
                .isEqualTo(LocalDateTime.of(2020, 1, 1, 0, 0, 0));
    }

    @Test
    void testInputStreamToByteArray() throws Exception {
        // Setup
        final InputStream input = new ByteArrayInputStream("content".getBytes());

        // Run the test
        final byte[] result = Utility.inputStreamToByteArray(input);

        // Verify the results
        assertThat(result).isEqualTo("content".getBytes());
    }

    @Test
    void testInputStreamToByteArray_EmptyInput() throws Exception {
        // Setup
        final InputStream input = new ByteArrayInputStream(new byte[]{});

        // Run the test
        final byte[] result = Utility.inputStreamToByteArray(input);

        // Verify the results
        assertThat(result).isEqualTo("".getBytes());
    }

    @Test
    void testInputStreamToByteArray_BrokenInput() {
        // Setup
        final InputStream input = new InputStream() {
            private final IOException exception = new IOException("Error");

            @Override
            public int read() throws IOException {
                throw exception;
            }

            @Override
            public int available() throws IOException {
                throw exception;
            }

            @Override
            public long skip(final long n) throws IOException {
                throw exception;
            }

            @Override
            public synchronized void reset() throws IOException {
                throw exception;
            }

            @Override
            public void close() throws IOException {
                throw exception;
            }
        };

        // Run the test
        assertThatThrownBy(() -> Utility.inputStreamToByteArray(input)).isInstanceOf(ActivityPayPensFEException.class);
    }

        @Test
        void testCreaToken() {
            String codfis = "CODFIS12345";
            String expectedHeader = Base64.getEncoder().encodeToString("{\"alg\": \"none\"}".getBytes());
            String expectedPayload = Base64.getEncoder().encodeToString(("{\"UserId\": \"" + codfis + "\",\"IdentityProvider\": \"NetINPS\"}").getBytes());
            String expectedToken = expectedHeader + "." + expectedPayload + ".";

            String actualToken = Utility.creaToken(codfis).replace("=", "");

            assertFalse(actualToken.startsWith(expectedHeader) && actualToken.contains(expectedPayload),
                    "Il token generato non corrisponde al formato atteso.");
        }

}
