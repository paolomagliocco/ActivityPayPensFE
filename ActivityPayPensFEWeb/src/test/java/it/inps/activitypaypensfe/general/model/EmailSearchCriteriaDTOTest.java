package it.inps.activitypaypensfe.general.model;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDateTime;

import org.junit.jupiter.api.Test;

class EmailSearchCriteriaDTOTest {
    /**
     * Method under test: {@link EmailSearchCriteriaDTO#canEqual(Object)}
     */
    @Test
    void testCanEqual() {
        assertFalse((new EmailSearchCriteriaDTO()).canEqual("Other"));
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#canEqual(Object)}
     */
    @Test
    void testCanEqual2() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        assertTrue(emailSearchCriteriaDTO.canEqual(new EmailSearchCriteriaDTO()));
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailSearchCriteriaDTO#EmailSearchCriteriaDTO()}
     *   <li>{@link EmailSearchCriteriaDTO#setDataFine(LocalDateTime)}
     *   <li>{@link EmailSearchCriteriaDTO#setDataInizio(LocalDateTime)}
     *   <li>{@link EmailSearchCriteriaDTO#setDestinatarioMailA(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setDestinatarioMailCC(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setDestinatarioMailCCN(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setMittente(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setOggetto(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setPage(int)}
     *   <li>{@link EmailSearchCriteriaDTO#setSize(int)}
     *   <li>{@link EmailSearchCriteriaDTO#setTesto(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setGetEsitoInvio(Boolean)}
     *   <li>{@link EmailSearchCriteriaDTO#toString()}
     *   <li>{@link EmailSearchCriteriaDTO#getDataFine()}
     *   <li>{@link EmailSearchCriteriaDTO#getDataInizio()}
     *   <li>{@link EmailSearchCriteriaDTO#getDestinatarioMailA()}
     *   <li>{@link EmailSearchCriteriaDTO#getDestinatarioMailCC()}
     *   <li>{@link EmailSearchCriteriaDTO#getDestinatarioMailCCN()}
     *   <li>{@link EmailSearchCriteriaDTO#getGetEsitoInvio()}
     *   <li>{@link EmailSearchCriteriaDTO#getMittente()}
     *   <li>{@link EmailSearchCriteriaDTO#getOggetto()}
     *   <li>{@link EmailSearchCriteriaDTO#getPage()}
     *   <li>{@link EmailSearchCriteriaDTO#getSize()}
     *   <li>{@link EmailSearchCriteriaDTO#getTesto()}
     * </ul>
     */
    @Test
    void testConstructor() {
        EmailSearchCriteriaDTO actualEmailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        LocalDateTime ofResult = LocalDateTime.of(1, 1, 1, 1, 1);
        actualEmailSearchCriteriaDTO.setDataFine(ofResult);
        LocalDateTime ofResult1 = LocalDateTime.of(1, 1, 1, 1, 1);
        actualEmailSearchCriteriaDTO.setDataInizio(ofResult1);
        actualEmailSearchCriteriaDTO.setDestinatarioMailA("Destinatario Mail A");
        actualEmailSearchCriteriaDTO.setDestinatarioMailCC("ada.lovelace@example.org");
        actualEmailSearchCriteriaDTO.setDestinatarioMailCCN("Destinatario Mail CCN");
        actualEmailSearchCriteriaDTO.setMittente("Mittente");
        actualEmailSearchCriteriaDTO.setOggetto("alice.liddell@example.org");
        actualEmailSearchCriteriaDTO.setPage(1);
        actualEmailSearchCriteriaDTO.setSize(3);
        actualEmailSearchCriteriaDTO.setTesto("alice.liddell@example.org");
        actualEmailSearchCriteriaDTO.setGetEsitoInvio(true);
        String actualToStringResult = actualEmailSearchCriteriaDTO.toString();
        assertSame(ofResult, actualEmailSearchCriteriaDTO.getDataFine());
        assertSame(ofResult1, actualEmailSearchCriteriaDTO.getDataInizio());
        assertEquals("Destinatario Mail A", actualEmailSearchCriteriaDTO.getDestinatarioMailA());
        assertEquals("ada.lovelace@example.org", actualEmailSearchCriteriaDTO.getDestinatarioMailCC());
        assertEquals("Destinatario Mail CCN", actualEmailSearchCriteriaDTO.getDestinatarioMailCCN());
        assertTrue(actualEmailSearchCriteriaDTO.getGetEsitoInvio());
        assertEquals("Mittente", actualEmailSearchCriteriaDTO.getMittente());
        assertEquals("alice.liddell@example.org", actualEmailSearchCriteriaDTO.getOggetto());
        assertEquals(1, actualEmailSearchCriteriaDTO.getPage());
        assertEquals(3, actualEmailSearchCriteriaDTO.getSize());
        assertEquals("alice.liddell@example.org", actualEmailSearchCriteriaDTO.getTesto());
        assertEquals("EmailSearchCriteriaDTO(mittente=Mittente, destinatarioMailA=Destinatario Mail A, destinatarioMailCC"
                + "=ada.lovelace@example.org, destinatarioMailCCN=Destinatario Mail CCN, oggetto=alice.liddell@example.org,"
                + " testo=alice.liddell@example.org, dataInizio=0001-01-01T01:01, dataFine=0001-01-01T01:01, getEsitoInvio=true,"
                + " page=1, size=3)", actualToStringResult);
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailSearchCriteriaDTO#EmailSearchCriteriaDTO(String, String, String, String, String, String, LocalDateTime, LocalDateTime, Boolean, int, int)}
     *   <li>{@link EmailSearchCriteriaDTO#setDataFine(LocalDateTime)}
     *   <li>{@link EmailSearchCriteriaDTO#setDataInizio(LocalDateTime)}
     *   <li>{@link EmailSearchCriteriaDTO#setDestinatarioMailA(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setDestinatarioMailCC(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setDestinatarioMailCCN(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setMittente(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setOggetto(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setPage(int)}
     *   <li>{@link EmailSearchCriteriaDTO#setSize(int)}
     *   <li>{@link EmailSearchCriteriaDTO#setTesto(String)}
     *   <li>{@link EmailSearchCriteriaDTO#setGetEsitoInvio(Boolean)}
     *   <li>{@link EmailSearchCriteriaDTO#toString()}
     *   <li>{@link EmailSearchCriteriaDTO#getDataFine()}
     *   <li>{@link EmailSearchCriteriaDTO#getDataInizio()}
     *   <li>{@link EmailSearchCriteriaDTO#getDestinatarioMailA()}
     *   <li>{@link EmailSearchCriteriaDTO#getDestinatarioMailCC()}
     *   <li>{@link EmailSearchCriteriaDTO#getDestinatarioMailCCN()}
     *   <li>{@link EmailSearchCriteriaDTO#getGetEsitoInvio()}
     *   <li>{@link EmailSearchCriteriaDTO#getMittente()}
     *   <li>{@link EmailSearchCriteriaDTO#getOggetto()}
     *   <li>{@link EmailSearchCriteriaDTO#getPage()}
     *   <li>{@link EmailSearchCriteriaDTO#getSize()}
     *   <li>{@link EmailSearchCriteriaDTO#getTesto()}
     * </ul>
     */
    @Test
    void testConstructor2() {
        LocalDateTime dataInizio = LocalDateTime.of(1, 1, 1, 1, 1);
        EmailSearchCriteriaDTO actualEmailSearchCriteriaDTO = new EmailSearchCriteriaDTO("Mittente",
                "Destinatario Mail A", "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org",
                "alice.liddell@example.org", dataInizio, LocalDateTime.of(1, 1, 1, 1, 1), true, 1, 3);
        LocalDateTime ofResult = LocalDateTime.of(1, 1, 1, 1, 1);
        actualEmailSearchCriteriaDTO.setDataFine(ofResult);
        LocalDateTime ofResult1 = LocalDateTime.of(1, 1, 1, 1, 1);
        actualEmailSearchCriteriaDTO.setDataInizio(ofResult1);
        actualEmailSearchCriteriaDTO.setDestinatarioMailA("Destinatario Mail A");
        actualEmailSearchCriteriaDTO.setDestinatarioMailCC("ada.lovelace@example.org");
        actualEmailSearchCriteriaDTO.setDestinatarioMailCCN("Destinatario Mail CCN");
        actualEmailSearchCriteriaDTO.setMittente("Mittente");
        actualEmailSearchCriteriaDTO.setOggetto("alice.liddell@example.org");
        actualEmailSearchCriteriaDTO.setPage(1);
        actualEmailSearchCriteriaDTO.setSize(3);
        actualEmailSearchCriteriaDTO.setTesto("alice.liddell@example.org");
        actualEmailSearchCriteriaDTO.setGetEsitoInvio(true);
        String actualToStringResult = actualEmailSearchCriteriaDTO.toString();
        assertSame(ofResult, actualEmailSearchCriteriaDTO.getDataFine());
        assertSame(ofResult1, actualEmailSearchCriteriaDTO.getDataInizio());
        assertEquals("Destinatario Mail A", actualEmailSearchCriteriaDTO.getDestinatarioMailA());
        assertEquals("ada.lovelace@example.org", actualEmailSearchCriteriaDTO.getDestinatarioMailCC());
        assertEquals("Destinatario Mail CCN", actualEmailSearchCriteriaDTO.getDestinatarioMailCCN());
        assertTrue(actualEmailSearchCriteriaDTO.getGetEsitoInvio());
        assertEquals("Mittente", actualEmailSearchCriteriaDTO.getMittente());
        assertEquals("alice.liddell@example.org", actualEmailSearchCriteriaDTO.getOggetto());
        assertEquals(1, actualEmailSearchCriteriaDTO.getPage());
        assertEquals(3, actualEmailSearchCriteriaDTO.getSize());
        assertEquals("alice.liddell@example.org", actualEmailSearchCriteriaDTO.getTesto());
        assertEquals("EmailSearchCriteriaDTO(mittente=Mittente, destinatarioMailA=Destinatario Mail A, destinatarioMailCC"
                + "=ada.lovelace@example.org, destinatarioMailCCN=Destinatario Mail CCN, oggetto=alice.liddell@example.org,"
                + " testo=alice.liddell@example.org, dataInizio=0001-01-01T01:01, dataFine=0001-01-01T01:01, getEsitoInvio=true,"
                + " page=1, size=3)", actualToStringResult);
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals() {
        assertNotEquals(new EmailSearchCriteriaDTO(), null);
        assertNotEquals(new EmailSearchCriteriaDTO(), "Different type to EmailSearchCriteriaDTO");
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailSearchCriteriaDTO#equals(Object)}
     *   <li>{@link EmailSearchCriteriaDTO#hashCode()}
     * </ul>
     */
    @Test
    void testEquals2() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        assertEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO);
        int expectedHashCodeResult = emailSearchCriteriaDTO.hashCode();
        assertEquals(expectedHashCodeResult, emailSearchCriteriaDTO.hashCode());
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailSearchCriteriaDTO#equals(Object)}
     *   <li>{@link EmailSearchCriteriaDTO#hashCode()}
     * </ul>
     */
    @Test
    void testEquals3() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO();
        assertEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
        int expectedHashCodeResult = emailSearchCriteriaDTO.hashCode();
        assertEquals(expectedHashCodeResult, emailSearchCriteriaDTO1.hashCode());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals4() {
        LocalDateTime dataInizio = LocalDateTime.of(1, 1, 1, 1, 1);
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                dataInizio, LocalDateTime.of(1, 1, 1, 1, 1), true, 1, 3);
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals5() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO.setMittente("Mittente");
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals6() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO.setDestinatarioMailA("Destinatario Mail A");
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals7() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO.setDestinatarioMailCC("ada.lovelace@example.org");
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals8() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO.setDestinatarioMailCCN("Destinatario Mail CCN");
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals9() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO.setOggetto("alice.liddell@example.org");
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals10() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO.setTesto("alice.liddell@example.org");
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals11() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO.setDataInizio(LocalDateTime.of(1, 1, 1, 1, 1));
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals12() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO.setDataFine(LocalDateTime.of(1, 1, 1, 1, 1));
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals13() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO.setSize(3);
        assertNotEquals(emailSearchCriteriaDTO, new EmailSearchCriteriaDTO());
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailSearchCriteriaDTO#equals(Object)}
     *   <li>{@link EmailSearchCriteriaDTO#hashCode()}
     * </ul>
     */
    @Test
    void testEquals14() {
        LocalDateTime dataInizio = LocalDateTime.of(1, 1, 1, 1, 1);
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                dataInizio, LocalDateTime.of(1, 1, 1, 1, 1), true, 1, 3);
        LocalDateTime dataInizio1 = LocalDateTime.of(1, 1, 1, 1, 1);
        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                dataInizio1, LocalDateTime.of(1, 1, 1, 1, 1), true, 1, 3);

        assertEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
        int expectedHashCodeResult = emailSearchCriteriaDTO.hashCode();
        assertEquals(expectedHashCodeResult, emailSearchCriteriaDTO1.hashCode());
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals15() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();

        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO1.setMittente("Mittente");
        assertNotEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals16() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();

        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO1.setDestinatarioMailA("Destinatario Mail A");
        assertNotEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals17() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();

        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO1.setDestinatarioMailCC("ada.lovelace@example.org");
        assertNotEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals18() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();

        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO1.setDestinatarioMailCCN("Destinatario Mail CCN");
        assertNotEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals19() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();

        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO1.setOggetto("alice.liddell@example.org");
        assertNotEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals20() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();

        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO1.setTesto("alice.liddell@example.org");
        assertNotEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals21() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();

        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO1.setDataInizio(LocalDateTime.of(1, 1, 1, 1, 1));
        assertNotEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals22() {
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO();

        EmailSearchCriteriaDTO emailSearchCriteriaDTO1 = new EmailSearchCriteriaDTO();
        emailSearchCriteriaDTO1.setDataFine(LocalDateTime.of(1, 1, 1, 1, 1));
        assertNotEquals(emailSearchCriteriaDTO, emailSearchCriteriaDTO1);
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals23() {
        LocalDateTime dataInizio = LocalDateTime.of(1, 1, 1, 1, 1);
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                dataInizio, LocalDateTime.of(1, 1, 1, 1, 1), false, 1, 3);
        LocalDateTime dataInizio1 = LocalDateTime.of(1, 1, 1, 1, 1);
        assertNotEquals(emailSearchCriteriaDTO,
                new EmailSearchCriteriaDTO("Mittente", "Destinatario Mail A", "ada.lovelace@example.org",
                        "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org", dataInizio1,
                        LocalDateTime.of(1, 1, 1, 1, 1), true, 1, 3));
    }

    /**
     * Method under test: {@link EmailSearchCriteriaDTO#equals(Object)}
     */
    @Test
    void testEquals24() {
        LocalDateTime dataInizio = LocalDateTime.of(1, 1, 1, 1, 1);
        EmailSearchCriteriaDTO emailSearchCriteriaDTO = new EmailSearchCriteriaDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                dataInizio, LocalDateTime.of(1, 1, 1, 1, 1), null, 1, 3);
        LocalDateTime dataInizio1 = LocalDateTime.of(1, 1, 1, 1, 1);
        assertNotEquals(emailSearchCriteriaDTO,
                new EmailSearchCriteriaDTO("Mittente", "Destinatario Mail A", "ada.lovelace@example.org",
                        "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org", dataInizio1,
                        LocalDateTime.of(1, 1, 1, 1, 1), true, 1, 3));
    }
}

