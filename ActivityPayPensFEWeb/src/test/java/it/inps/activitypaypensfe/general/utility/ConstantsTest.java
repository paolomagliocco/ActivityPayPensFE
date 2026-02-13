package it.inps.activitypaypensfe.general.utility;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ConstantsTest {

    private Constants constantsUnderTest;

    @BeforeEach
    void setUp() {
        constantsUnderTest = new Constants();
    }

    @Test
    void test() {
        assertThat(Constants.ID_X_TIPO_UTENTE_AMMINISTRATORE_SUPER).isNotNull();
        assertThat(Constants.NESSUN_UTENTE).isNotNull();
        assertThat(Constants.KEY_UTENTE_IN_SESSIONE).isNotNull();
        assertThat(Constants.UTENTE_NON_IN_SESSIONE).isNotNull();
        assertThat(Constants.DATE_FORMAT).isNotNull();
        assertThat(Constants.DATE_FORMAT_1).isNotNull();
        assertThat(Constants.RESULT).isNotNull();
        assertThat(Constants.DESCRIZIONE_ERRORE).isNotNull();
        assertThat(Constants.LOCALDATETIME_MEZZANOTTE).isNotNull();
        assertThat(Constants.LOCALDATETIME_23_59_59).isNotNull();
        assertThat(Constants.X_TIPO_STATO_ATTIVITA_DA_FARE).isNotNull();
        assertThat(Constants.X_TIPO_STATO_ATTIVITA_INIZIATA).isNotNull();
        assertThat(Constants.X_TIPO_STATO_ATTIVITA_ANNULLATA).isNotNull();
        assertThat(Constants.X_TIPO_STATO_ATTIVITA_COMPLETATA).isNotNull();
        assertThat(Constants.X_TIPO_STATO_ATTIVITA_ELIMINATA).isNotNull();
        assertThat(Constants.CLOG_ID_EVENTO_LOGIN).isNotZero();
        assertThat(Constants.LOG_LABEL_INIZIO).isNotNull();
        assertThat(Constants.LOG_LABEL_FINE).isNotNull();
        assertThat(Constants.LOG_LABEL_URL).isNotNull();
    }
}
