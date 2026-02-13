package it.inps.activitypaypensfe.general.model;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;

class EmailTracciamentoDTOTest {
    /**
     * Method under test: {@link EmailTracciamentoDTO#canEqual(Object)}
     */
    @Test
    void testCanEqual() {
        assertFalse((new EmailTracciamentoDTO()).canEqual("Other"));
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#canEqual(Object)}
     */
    @Test
    void testCanEqual2() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        assertTrue(emailTracciamentoDTO.canEqual(new EmailTracciamentoDTO()));
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailTracciamentoDTO#EmailTracciamentoDTO()}
     *   <li>{@link EmailTracciamentoDTO#setDestinatarioMailA(String)}
     *   <li>{@link EmailTracciamentoDTO#setDestinatarioMailCC(String)}
     *   <li>{@link EmailTracciamentoDTO#setDestinatarioMailCCN(String)}
     *   <li>{@link EmailTracciamentoDTO#setErroreInvio(String)}
     *   <li>{@link EmailTracciamentoDTO#setMittente(String)}
     *   <li>{@link EmailTracciamentoDTO#setOggetto(String)}
     *   <li>{@link EmailTracciamentoDTO#setTesto(String)}
     *   <li>{@link EmailTracciamentoDTO#setTimestampInvio(LocalDateTime)}
     *   <li>{@link EmailTracciamentoDTO#setAllegatoList(List)}
     *   <li>{@link EmailTracciamentoDTO#setEsitoInvio(boolean)}
     *   <li>{@link EmailTracciamentoDTO#toString()}
     *   <li>{@link EmailTracciamentoDTO#getAllegatoList()}
     *   <li>{@link EmailTracciamentoDTO#getDestinatarioMailA()}
     *   <li>{@link EmailTracciamentoDTO#getDestinatarioMailCC()}
     *   <li>{@link EmailTracciamentoDTO#getDestinatarioMailCCN()}
     *   <li>{@link EmailTracciamentoDTO#getErroreInvio()}
     *   <li>{@link EmailTracciamentoDTO#getMittente()}
     *   <li>{@link EmailTracciamentoDTO#getOggetto()}
     *   <li>{@link EmailTracciamentoDTO#getTesto()}
     *   <li>{@link EmailTracciamentoDTO#getTimestampInvio()}
     *   <li>{@link EmailTracciamentoDTO#isEsitoInvio()}
     * </ul>
     */
    @Test
    void testConstructor() {
        EmailTracciamentoDTO actualEmailTracciamentoDTO = new EmailTracciamentoDTO();
        actualEmailTracciamentoDTO.setDestinatarioMailA("Destinatario Mail A");
        actualEmailTracciamentoDTO.setDestinatarioMailCC("ada.lovelace@example.org");
        actualEmailTracciamentoDTO.setDestinatarioMailCCN("Destinatario Mail CCN");
        actualEmailTracciamentoDTO.setErroreInvio("An error occurred");
        actualEmailTracciamentoDTO.setMittente("Mittente");
        actualEmailTracciamentoDTO.setOggetto("alice.liddell@example.org");
        actualEmailTracciamentoDTO.setTesto("alice.liddell@example.org");
        LocalDateTime ofResult = LocalDateTime.of(1, 1, 1, 1, 1);
        actualEmailTracciamentoDTO.setTimestampInvio(ofResult);
        ArrayList<AllegatoDTO> allegatoDTOList = new ArrayList<>();
        actualEmailTracciamentoDTO.setAllegatoList(allegatoDTOList);
        actualEmailTracciamentoDTO.setEsitoInvio(true);
        String actualToStringResult = actualEmailTracciamentoDTO.toString();
        assertSame(allegatoDTOList, actualEmailTracciamentoDTO.getAllegatoList());
        assertEquals("Destinatario Mail A", actualEmailTracciamentoDTO.getDestinatarioMailA());
        assertEquals("ada.lovelace@example.org", actualEmailTracciamentoDTO.getDestinatarioMailCC());
        assertEquals("Destinatario Mail CCN", actualEmailTracciamentoDTO.getDestinatarioMailCCN());
        assertEquals("An error occurred", actualEmailTracciamentoDTO.getErroreInvio());
        assertEquals("Mittente", actualEmailTracciamentoDTO.getMittente());
        assertEquals("alice.liddell@example.org", actualEmailTracciamentoDTO.getOggetto());
        assertEquals("alice.liddell@example.org", actualEmailTracciamentoDTO.getTesto());
        assertSame(ofResult, actualEmailTracciamentoDTO.getTimestampInvio());
        assertTrue(actualEmailTracciamentoDTO.isEsitoInvio());
        assertEquals("EmailTracciamentoDTO(mittente=Mittente, destinatarioMailA=Destinatario Mail A, destinatarioMailCC=ada"
                + ".lovelace@example.org, destinatarioMailCCN=Destinatario Mail CCN, oggetto=alice.liddell@example.org,"
                + " testo=alice.liddell@example.org, allegatoList=[], timestampInvio=0001-01-01T01:01, esitoInvio=true,"
                + " erroreInvio=An error occurred)", actualToStringResult);
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailTracciamentoDTO#EmailTracciamentoDTO(String, String, String, String, String, String, List, LocalDateTime, boolean, String)}
     *   <li>{@link EmailTracciamentoDTO#setDestinatarioMailA(String)}
     *   <li>{@link EmailTracciamentoDTO#setDestinatarioMailCC(String)}
     *   <li>{@link EmailTracciamentoDTO#setDestinatarioMailCCN(String)}
     *   <li>{@link EmailTracciamentoDTO#setErroreInvio(String)}
     *   <li>{@link EmailTracciamentoDTO#setMittente(String)}
     *   <li>{@link EmailTracciamentoDTO#setOggetto(String)}
     *   <li>{@link EmailTracciamentoDTO#setTesto(String)}
     *   <li>{@link EmailTracciamentoDTO#setTimestampInvio(LocalDateTime)}
     *   <li>{@link EmailTracciamentoDTO#setAllegatoList(List)}
     *   <li>{@link EmailTracciamentoDTO#setEsitoInvio(boolean)}
     *   <li>{@link EmailTracciamentoDTO#toString()}
     *   <li>{@link EmailTracciamentoDTO#getAllegatoList()}
     *   <li>{@link EmailTracciamentoDTO#getDestinatarioMailA()}
     *   <li>{@link EmailTracciamentoDTO#getDestinatarioMailCC()}
     *   <li>{@link EmailTracciamentoDTO#getDestinatarioMailCCN()}
     *   <li>{@link EmailTracciamentoDTO#getErroreInvio()}
     *   <li>{@link EmailTracciamentoDTO#getMittente()}
     *   <li>{@link EmailTracciamentoDTO#getOggetto()}
     *   <li>{@link EmailTracciamentoDTO#getTesto()}
     *   <li>{@link EmailTracciamentoDTO#getTimestampInvio()}
     *   <li>{@link EmailTracciamentoDTO#isEsitoInvio()}
     * </ul>
     */
    @Test
    void testConstructor2() {
        ArrayList<AllegatoDTO> allegatoDTOList = new ArrayList<>();
        EmailTracciamentoDTO actualEmailTracciamentoDTO = new EmailTracciamentoDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                allegatoDTOList, LocalDateTime.of(1, 1, 1, 1, 1), true, "An error occurred");
        actualEmailTracciamentoDTO.setDestinatarioMailA("Destinatario Mail A");
        actualEmailTracciamentoDTO.setDestinatarioMailCC("ada.lovelace@example.org");
        actualEmailTracciamentoDTO.setDestinatarioMailCCN("Destinatario Mail CCN");
        actualEmailTracciamentoDTO.setErroreInvio("An error occurred");
        actualEmailTracciamentoDTO.setMittente("Mittente");
        actualEmailTracciamentoDTO.setOggetto("alice.liddell@example.org");
        actualEmailTracciamentoDTO.setTesto("alice.liddell@example.org");
        LocalDateTime ofResult = LocalDateTime.of(1, 1, 1, 1, 1);
        actualEmailTracciamentoDTO.setTimestampInvio(ofResult);
        ArrayList<AllegatoDTO> allegatoDTOList1 = new ArrayList<>();
        actualEmailTracciamentoDTO.setAllegatoList(allegatoDTOList1);
        actualEmailTracciamentoDTO.setEsitoInvio(true);
        String actualToStringResult = actualEmailTracciamentoDTO.toString();
        List<AllegatoDTO> allegatoList = actualEmailTracciamentoDTO.getAllegatoList();
        assertSame(allegatoDTOList1, allegatoList);
        assertEquals(allegatoDTOList, allegatoList);
        assertEquals("Destinatario Mail A", actualEmailTracciamentoDTO.getDestinatarioMailA());
        assertEquals("ada.lovelace@example.org", actualEmailTracciamentoDTO.getDestinatarioMailCC());
        assertEquals("Destinatario Mail CCN", actualEmailTracciamentoDTO.getDestinatarioMailCCN());
        assertEquals("An error occurred", actualEmailTracciamentoDTO.getErroreInvio());
        assertEquals("Mittente", actualEmailTracciamentoDTO.getMittente());
        assertEquals("alice.liddell@example.org", actualEmailTracciamentoDTO.getOggetto());
        assertEquals("alice.liddell@example.org", actualEmailTracciamentoDTO.getTesto());
        assertSame(ofResult, actualEmailTracciamentoDTO.getTimestampInvio());
        assertTrue(actualEmailTracciamentoDTO.isEsitoInvio());
        assertEquals(
                "EmailTracciamentoDTO(mittente=Mittente, destinatarioMailA=Destinatario Mail A, destinatarioMailCC=ada"
                        + ".lovelace@example.org, destinatarioMailCCN=Destinatario Mail CCN, oggetto=alice.liddell@example.org,"
                        + " testo=alice.liddell@example.org, allegatoList=[], timestampInvio=0001-01-01T01:01, esitoInvio=true,"
                        + " erroreInvio=An error occurred)",
                actualToStringResult);
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals() {
        assertNotEquals(new EmailTracciamentoDTO(), null);
        assertNotEquals(new EmailTracciamentoDTO(), "Different type to EmailTracciamentoDTO");
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailTracciamentoDTO#equals(Object)}
     *   <li>{@link EmailTracciamentoDTO#hashCode()}
     * </ul>
     */
    @Test
    void testEquals2() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        assertEquals(emailTracciamentoDTO, emailTracciamentoDTO);
        int expectedHashCodeResult = emailTracciamentoDTO.hashCode();
        assertEquals(expectedHashCodeResult, emailTracciamentoDTO.hashCode());
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailTracciamentoDTO#equals(Object)}
     *   <li>{@link EmailTracciamentoDTO#hashCode()}
     * </ul>
     */
    @Test
    void testEquals3() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO();
        assertEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
        int expectedHashCodeResult = emailTracciamentoDTO.hashCode();
        assertEquals(expectedHashCodeResult, emailTracciamentoDTO1.hashCode());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals4() {
        ArrayList<AllegatoDTO> allegatoList = new ArrayList<>();
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                allegatoList, LocalDateTime.of(1, 1, 1, 1, 1), true, "An error occurred");
        assertNotEquals(emailTracciamentoDTO, new EmailTracciamentoDTO());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals5() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        emailTracciamentoDTO.setMittente("Mittente");
        assertNotEquals(emailTracciamentoDTO, new EmailTracciamentoDTO());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals6() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        emailTracciamentoDTO.setDestinatarioMailA("Destinatario Mail A");
        assertNotEquals(emailTracciamentoDTO, new EmailTracciamentoDTO());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals7() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        emailTracciamentoDTO.setDestinatarioMailCC("ada.lovelace@example.org");
        assertNotEquals(emailTracciamentoDTO, new EmailTracciamentoDTO());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals8() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        emailTracciamentoDTO.setDestinatarioMailCCN("Destinatario Mail CCN");
        assertNotEquals(emailTracciamentoDTO, new EmailTracciamentoDTO());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals9() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        emailTracciamentoDTO.setOggetto("alice.liddell@example.org");
        assertNotEquals(emailTracciamentoDTO, new EmailTracciamentoDTO());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals10() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        emailTracciamentoDTO.setTesto("alice.liddell@example.org");
        assertNotEquals(emailTracciamentoDTO, new EmailTracciamentoDTO());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals11() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        emailTracciamentoDTO.setTimestampInvio(LocalDateTime.of(1, 1, 1, 1, 1));
        assertNotEquals(emailTracciamentoDTO, new EmailTracciamentoDTO());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals12() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();
        emailTracciamentoDTO.setErroreInvio("An error occurred");
        assertNotEquals(emailTracciamentoDTO, new EmailTracciamentoDTO());
    }

    /**
     * Methods under test:
     *
     * <ul>
     *   <li>{@link EmailTracciamentoDTO#equals(Object)}
     *   <li>{@link EmailTracciamentoDTO#hashCode()}
     * </ul>
     */
    @Test
    void testEquals13() {
        ArrayList<AllegatoDTO> allegatoList = new ArrayList<>();
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                allegatoList, LocalDateTime.of(1, 1, 1, 1, 1), true, "An error occurred");
        ArrayList<AllegatoDTO> allegatoList1 = new ArrayList<>();
        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                allegatoList1, LocalDateTime.of(1, 1, 1, 1, 1), true, "An error occurred");

        assertEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
        int expectedHashCodeResult = emailTracciamentoDTO.hashCode();
        assertEquals(expectedHashCodeResult, emailTracciamentoDTO1.hashCode());
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals14() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();

        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO();
        emailTracciamentoDTO1.setMittente("Mittente");
        assertNotEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals15() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();

        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO();
        emailTracciamentoDTO1.setDestinatarioMailA("Destinatario Mail A");
        assertNotEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals16() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();

        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO();
        emailTracciamentoDTO1.setDestinatarioMailCC("ada.lovelace@example.org");
        assertNotEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals17() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();

        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO();
        emailTracciamentoDTO1.setDestinatarioMailCCN("Destinatario Mail CCN");
        assertNotEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals18() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();

        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO();
        emailTracciamentoDTO1.setOggetto("alice.liddell@example.org");
        assertNotEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals19() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();

        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO();
        emailTracciamentoDTO1.setTesto("alice.liddell@example.org");
        assertNotEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals20() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();

        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO();
        emailTracciamentoDTO1.setTimestampInvio(LocalDateTime.of(1, 1, 1, 1, 1));
        assertNotEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals21() {
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO();

        EmailTracciamentoDTO emailTracciamentoDTO1 = new EmailTracciamentoDTO();
        emailTracciamentoDTO1.setErroreInvio("An error occurred");
        assertNotEquals(emailTracciamentoDTO, emailTracciamentoDTO1);
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals22() {
        ArrayList<AllegatoDTO> allegatoDTOList = new ArrayList<>();
        allegatoDTOList.add(new AllegatoDTO());
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                allegatoDTOList, LocalDateTime.of(1, 1, 1, 1, 1), true, "An error occurred");
        ArrayList<AllegatoDTO> allegatoList = new ArrayList<>();
        assertNotEquals(emailTracciamentoDTO,
                new EmailTracciamentoDTO("Mittente", "Destinatario Mail A", "ada.lovelace@example.org",
                        "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org", allegatoList,
                        LocalDateTime.of(1, 1, 1, 1, 1), true, "An error occurred"));
    }

    /**
     * Method under test: {@link EmailTracciamentoDTO#equals(Object)}
     */
    @Test
    void testEquals23() {
        ArrayList<AllegatoDTO> allegatoDTOList = new ArrayList<>();
        allegatoDTOList.add(mock(AllegatoDTO.class));
        EmailTracciamentoDTO emailTracciamentoDTO = new EmailTracciamentoDTO("Mittente", "Destinatario Mail A",
                "ada.lovelace@example.org", "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org",
                allegatoDTOList, LocalDateTime.of(1, 1, 1, 1, 1), true, "An error occurred");
        ArrayList<AllegatoDTO> allegatoList = new ArrayList<>();
        assertNotEquals(emailTracciamentoDTO,
                new EmailTracciamentoDTO("Mittente", "Destinatario Mail A", "ada.lovelace@example.org",
                        "Destinatario Mail CCN", "alice.liddell@example.org", "alice.liddell@example.org", allegatoList,
                        LocalDateTime.of(1, 1, 1, 1, 1), true, "An error occurred"));
    }
}

