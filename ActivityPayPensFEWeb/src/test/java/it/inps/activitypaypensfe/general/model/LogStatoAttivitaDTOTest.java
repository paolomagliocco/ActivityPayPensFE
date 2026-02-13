package it.inps.activitypaypensfe.general.model;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDateTime;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LogStatoAttivitaDTOTest {
    /**
     * Method under test: {@link LogStatoAttivitaDTO#canEqual(Object)}
     */
    @Test
    void testCanEqual() {
        assertFalse((new LogStatoAttivitaDTO()).canEqual("Other"));
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#canEqual(Object)}
     */
    @Test
    void testCanEqual2() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(3, 3, 3, 3, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(3, 3, 3, 3, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(3, 3, 3, 3, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(3, 3, 3, 3, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(3, 3, 3, 3, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertTrue(logStatoAttivitaDTO.canEqual(logStatoAttivitaDTO1));
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>default or parameterless constructor of {@link LogStatoAttivitaDTO}
     *   <li>{@link LogStatoAttivitaDTO#setDataFineAttuale(LocalDateTime)}
     *   <li>{@link LogStatoAttivitaDTO#setDataFinePrecedente(LocalDateTime)}
     *   <li>{@link LogStatoAttivitaDTO#setDataInizioAttuale(LocalDateTime)}
     *   <li>{@link LogStatoAttivitaDTO#setDataInizioPrecedente(LocalDateTime)}
     *   <li>{@link LogStatoAttivitaDTO#setDescrizioneAttuale(String)}
     *   <li>{@link LogStatoAttivitaDTO#setDescrizionePrecedente(String)}
     *   <li>{@link LogStatoAttivitaDTO#setId(Long)}
     *   <li>{@link LogStatoAttivitaDTO#setIdAttivita(Long)}
     *   <li>{@link LogStatoAttivitaDTO#setTimestamp(LocalDateTime)}
     *   <li>{@link LogStatoAttivitaDTO#setTitoloAttuale(String)}
     *   <li>{@link LogStatoAttivitaDTO#setTitoloPrecedente(String)}
     *   <li>{@link LogStatoAttivitaDTO#setUtente(String)}
     *   <li>{@link LogStatoAttivitaDTO#setStatoAttuale(String)}
     *   <li>{@link LogStatoAttivitaDTO#setStatoPrecedente(String)}
     *   <li>{@link LogStatoAttivitaDTO#toString()}
     *   <li>{@link LogStatoAttivitaDTO#getDataFineAttuale()}
     *   <li>{@link LogStatoAttivitaDTO#getDataFinePrecedente()}
     *   <li>{@link LogStatoAttivitaDTO#getDataInizioAttuale()}
     *   <li>{@link LogStatoAttivitaDTO#getDataInizioPrecedente()}
     *   <li>{@link LogStatoAttivitaDTO#getDescrizioneAttuale()}
     *   <li>{@link LogStatoAttivitaDTO#getDescrizionePrecedente()}
     *   <li>{@link LogStatoAttivitaDTO#getId()}
     *   <li>{@link LogStatoAttivitaDTO#getIdAttivita()}
     *   <li>{@link LogStatoAttivitaDTO#getStatoAttuale()}
     *   <li>{@link LogStatoAttivitaDTO#getStatoPrecedente()}
     *   <li>{@link LogStatoAttivitaDTO#getTimestamp()}
     *   <li>{@link LogStatoAttivitaDTO#getTitoloAttuale()}
     *   <li>{@link LogStatoAttivitaDTO#getTitoloPrecedente()}
     *   <li>{@link LogStatoAttivitaDTO#getUtente()}
     * </ul>
     */
    @Test
    void testConstructor() {
        LogStatoAttivitaDTO actualLogStatoAttivitaDTO = new LogStatoAttivitaDTO();
        LocalDateTime ofResult = LocalDateTime.of(1, 1, 1, 1, 1);
        actualLogStatoAttivitaDTO.setDataFineAttuale(ofResult);
        LocalDateTime ofResult1 = LocalDateTime.of(1, 1, 1, 1, 1);
        actualLogStatoAttivitaDTO.setDataFinePrecedente(ofResult1);
        LocalDateTime ofResult2 = LocalDateTime.of(1, 1, 1, 1, 1);
        actualLogStatoAttivitaDTO.setDataInizioAttuale(ofResult2);
        LocalDateTime ofResult3 = LocalDateTime.of(1, 1, 1, 1, 1);
        actualLogStatoAttivitaDTO.setDataInizioPrecedente(ofResult3);
        actualLogStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        actualLogStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        actualLogStatoAttivitaDTO.setId(1L);
        actualLogStatoAttivitaDTO.setIdAttivita(1L);
        LocalDateTime ofResult4 = LocalDateTime.of(1, 1, 1, 1, 1);
        actualLogStatoAttivitaDTO.setTimestamp(ofResult4);
        actualLogStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        actualLogStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        actualLogStatoAttivitaDTO.setUtente("Utente");
        actualLogStatoAttivitaDTO.setStatoAttuale("Stato Attuale");
        actualLogStatoAttivitaDTO.setStatoPrecedente("Stato Precedente");
        String actualToStringResult = actualLogStatoAttivitaDTO.toString();
        assertSame(ofResult, actualLogStatoAttivitaDTO.getDataFineAttuale());
        assertSame(ofResult1, actualLogStatoAttivitaDTO.getDataFinePrecedente());
        assertSame(ofResult2, actualLogStatoAttivitaDTO.getDataInizioAttuale());
        assertSame(ofResult3, actualLogStatoAttivitaDTO.getDataInizioPrecedente());
        assertEquals("Descrizione Attuale", actualLogStatoAttivitaDTO.getDescrizioneAttuale());
        assertEquals("Descrizione Precedente", actualLogStatoAttivitaDTO.getDescrizionePrecedente());
        assertEquals(1L, actualLogStatoAttivitaDTO.getId().longValue());
        assertEquals(1L, actualLogStatoAttivitaDTO.getIdAttivita().longValue());
        assertEquals("Stato Attuale", actualLogStatoAttivitaDTO.getStatoAttuale());
        assertEquals("Stato Precedente", actualLogStatoAttivitaDTO.getStatoPrecedente());
        assertSame(ofResult4, actualLogStatoAttivitaDTO.getTimestamp());
        assertEquals("Titolo Attuale", actualLogStatoAttivitaDTO.getTitoloAttuale());
        assertEquals("Titolo Precedente", actualLogStatoAttivitaDTO.getTitoloPrecedente());
        assertEquals("Utente", actualLogStatoAttivitaDTO.getUtente());
        assertEquals(
                "LogStatoAttivitaDTO(id=1, timestamp=0001-01-01T01:01, utente=Utente, statoPrecedente=Stato Precedente,"
                        + " statoAttuale=Stato Attuale, titoloPrecedente=Titolo Precedente, titoloAttuale=Titolo Attuale,"
                        + " dataInizioPrecedente=0001-01-01T01:01, dataInizioAttuale=0001-01-01T01:01, dataFinePrecedente=0001"
                        + "-01-01T01:01, dataFineAttuale=0001-01-01T01:01, descrizionePrecedente=Descrizione Precedente,"
                        + " descrizioneAttuale=Descrizione Attuale, idAttivita=1)",
                actualToStringResult);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, null);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals2() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, "Different type to LogStatoAttivitaDTO");
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link LogStatoAttivitaDTO#equals(Object)}
     *   <li>{@link LogStatoAttivitaDTO#hashCode()}
     * </ul>
     */
    @Test
    void testEquals3() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");
        assertEquals(logStatoAttivitaDTO, logStatoAttivitaDTO);
        int expectedHashCodeResult = logStatoAttivitaDTO.hashCode();
        assertEquals(expectedHashCodeResult, logStatoAttivitaDTO.hashCode());
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link LogStatoAttivitaDTO#equals(Object)}
     *   <li>{@link LogStatoAttivitaDTO#hashCode()}
     * </ul>
     */
    @Test
    void testEquals4() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
        int expectedHashCodeResult = logStatoAttivitaDTO.hashCode();
        assertEquals(expectedHashCodeResult, logStatoAttivitaDTO1.hashCode());
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals5() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(3, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals6() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(null);
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals7() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(3, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals8() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(null);
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals9() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(3, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals10() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(null);
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals11() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(3, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals12() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(null);
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals13() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Utente");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals14() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale(null);
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals15() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Utente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals16() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente(null);
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals17() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(2L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals18() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(null);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals19() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(2L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals20() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(null);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals21() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(3, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals22() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(null);
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals23() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Utente");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals24() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale(null);
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals25() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Utente");
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals26() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente(null);
        logStatoAttivitaDTO.setUtente("Utente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals27() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente("Titolo Precedente");

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }

    /**
     * Method under test: {@link LogStatoAttivitaDTO#equals(Object)}
     */
    @Test
    void testEquals28() {
        LogStatoAttivitaDTO logStatoAttivitaDTO = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO.setId(1L);
        logStatoAttivitaDTO.setIdAttivita(1L);
        logStatoAttivitaDTO.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO.setUtente(null);

        LogStatoAttivitaDTO logStatoAttivitaDTO1 = new LogStatoAttivitaDTO();
        logStatoAttivitaDTO1.setDataFineAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataFinePrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioAttuale(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDataInizioPrecedente(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setDescrizioneAttuale("Descrizione Attuale");
        logStatoAttivitaDTO1.setDescrizionePrecedente("Descrizione Precedente");
        logStatoAttivitaDTO1.setId(1L);
        logStatoAttivitaDTO1.setIdAttivita(1L);
        logStatoAttivitaDTO1.setTimestamp(LocalDateTime.of(1, 1, 1, 1, 1));
        logStatoAttivitaDTO1.setTitoloAttuale("Titolo Attuale");
        logStatoAttivitaDTO1.setTitoloPrecedente("Titolo Precedente");
        logStatoAttivitaDTO1.setUtente("Utente");
        assertNotEquals(logStatoAttivitaDTO, logStatoAttivitaDTO1);
    }
}

