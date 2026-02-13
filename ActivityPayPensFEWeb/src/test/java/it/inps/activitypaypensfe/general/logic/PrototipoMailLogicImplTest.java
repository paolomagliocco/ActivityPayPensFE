package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.AllegatoDTO;
import it.inps.activitypaypensfe.general.model.InvioMailDTO;
import it.inps.activitypaypensfe.general.model.PrototipoMailDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.PrototipoMailService;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PrototipoMailLogicImplTest {

    @Mock
    private PrototipoMailService mockPrototipoMailService;

    @InjectMocks
    private PrototipoMailLogicImpl prototipoMailLogicImplUnderTest;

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
    void testRicercaMail() throws Exception {
        // Setup
        PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(0L)
                .alias("alias")
                .destinatarioMailA("destinatarioMailA")
                .destinatarioMailCC("destinatarioMailCC")
                .destinatarioMailCCN("destinatarioMailCCN")
                .oggetto("oggetto")
                .testo("testo")
                .note("note")
                .codiceFiscaleUtenteLoggato("codiceFiscale")
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();
        when(mockPrototipoMailService.ricercaMail(request, prototipoMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.ricercaMail(request,
                prototipoMailDTO.getId().toString(),
                prototipoMailDTO.getAlias(),
                prototipoMailDTO.getOggetto(),
                prototipoMailDTO.getTesto(),
                String.valueOf(prototipoMailDTO.getPaginaCorrente()),
                String.valueOf(prototipoMailDTO.getNumeroElementiPerPagina()));

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaMail2() throws Exception {
        // Setup
        PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .build();
        when(mockPrototipoMailService.ricercaMail(request, prototipoMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.ricercaMail(request,
                "",
                "",
                "",
                "",
                "",
                "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaMail3() throws Exception {
        // Setup
        PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .build();
        when(mockPrototipoMailService.ricercaMail(request, prototipoMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.ricercaMail(request,
                null,
                null,
                null,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaMail_PrototipoMailServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(0L)
                .alias("alias")
                .destinatarioMailA("destinatarioMailA")
                .destinatarioMailCC("destinatarioMailCC")
                .destinatarioMailCCN("destinatarioMailCCN")
                .oggetto("oggetto")
                .testo("testo")
                .note("note")
                .codiceFiscaleUtenteLoggato("codiceFiscale")
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();

        when(mockPrototipoMailService.ricercaMail(request, prototipoMailDTO))
                .thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.ricercaMail(request,
                prototipoMailDTO.getId().toString(),
                prototipoMailDTO.getAlias(),
                prototipoMailDTO.getOggetto(),
                prototipoMailDTO.getTesto(),
                String.valueOf(prototipoMailDTO.getPaginaCorrente()),
                String.valueOf(prototipoMailDTO.getNumeroElementiPerPagina()));

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEliminaPrototipoMailById() throws Exception {
        // Setup
        when(mockPrototipoMailService.eliminaPrototipoMailById(request, 0L)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.eliminaPrototipoMailById(request, "0");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEliminaPrototipoMailById_PrototipoMailServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        when(mockPrototipoMailService.eliminaPrototipoMailById(request, 0L)).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.eliminaPrototipoMailById(request, "0");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaPrototipoMail() throws Exception {
        // Setup
        PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(0L)
                .alias("alias")
                .destinatarioMailA("destinatarioMailA")
                .destinatarioMailCC("destinatarioMailCC")
                .destinatarioMailCCN("destinatarioMailCCN")
                .oggetto("oggetto")
                .testo("testo")
                .note("note")
                .codiceFiscaleUtenteLoggato("codiceFiscale")
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();

        when(mockPrototipoMailService.salvaPrototipoMail(request, prototipoMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.salvaPrototipoMail(request, "10",
                "alias", "destinatariA", "destinatariCC", "destinatariCCN", "oggetto", "testo", "note");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaPrototipoMail2() throws Exception {
        // Setup
        PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .build();

        when(mockPrototipoMailService.salvaPrototipoMail(request, prototipoMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.salvaPrototipoMail(request, "",
                "", "", "", "", "", "", "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaPrototipoMail3() throws Exception {
        // Setup
        PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .build();

        when(mockPrototipoMailService.salvaPrototipoMail(request, prototipoMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.salvaPrototipoMail(request,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaPrototipoMail_PrototipoMailServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(0L)
                .alias("alias")
                .destinatarioMailA("destinatarioMailA")
                .destinatarioMailCC("destinatarioMailCC")
                .destinatarioMailCCN("destinatarioMailCCN")
                .oggetto("oggetto")
                .testo("testo")
                .note("note")
                .codiceFiscaleUtenteLoggato("codiceFiscale")
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();

        when(mockPrototipoMailService.salvaPrototipoMail(request, prototipoMailDTO))
                .thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.salvaPrototipoMail(request,
                prototipoMailDTO.getId().toString(),
                prototipoMailDTO.getAlias(),
                prototipoMailDTO.getDestinatarioMailA(),
                prototipoMailDTO.getDestinatarioMailCC(),
                prototipoMailDTO.getDestinatarioMailCCN(),
                prototipoMailDTO.getOggetto(),
                prototipoMailDTO.getTesto(),
                prototipoMailDTO.getNote());

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testInviaMail() throws Exception {
        // Setup
        InvioMailDTO invioMailDTO = InvioMailDTO.builder()
                .destinatarioMailA("destinatarioMailA")
                .destinatarioMailCC("destinatarioMailCC")
                .destinatarioMailCCN("destinatarioMailCCN")
                .oggetto("oggetto")
                .testo("testo")
                .allegatoList(Arrays.asList(AllegatoDTO.builder()
                        .byteArray("content".getBytes())
                        .fileName("fileName")
                        .contentType("contentType")
                        .dimensioneFile(0L)
                        .build()))
                .build();

        final MultipartFile[] multipartFiles = new MultipartFile[]{new MockMultipartFile("name", "content".getBytes())};
        when(mockPrototipoMailService.inviaMail(request, invioMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.inviaMail(request, multipartFiles,
                "destinatariA",
                "destinatariCC",
                "destinatariCCN",
                "oggetto",
                "testo");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testInviaMail2() throws Exception {
        // Setup
        InvioMailDTO invioMailDTO = InvioMailDTO.builder()
                .allegatoList(Arrays.asList(AllegatoDTO.builder()
                        .build()))
                .build();

        final MultipartFile[] multipartFiles = new MultipartFile[]{new MockMultipartFile("name", "content".getBytes())};
        when(mockPrototipoMailService.inviaMail(request, invioMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.inviaMail(request, multipartFiles,
                "",
                "",
                "",
                "",
                "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testInviaMail_PrototipoMailServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MultipartFile[] multipartFiles = new MultipartFile[]{new MockMultipartFile("name", "content".getBytes())};
        when(mockPrototipoMailService.inviaMail(any(HttpServletRequest.class), eq(InvioMailDTO.builder()
                .destinatarioMailA("destinatarioMailA")
                .destinatarioMailCC("destinatarioMailCC")
                .destinatarioMailCCN("destinatarioMailCCN")
                .oggetto("oggetto")
                .testo("testo")
                .allegatoList(Arrays.asList(AllegatoDTO.builder()
                        .byteArray("content".getBytes())
                        .fileName("fileName")
                        .contentType("contentType")
                        .dimensioneFile(0L)
                        .build()))
                .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = prototipoMailLogicImplUnderTest.inviaMail(request, multipartFiles,
                "destinatariA", "destinatariCC", "destinatariCCN", "oggetto", "testo");

        // Verify the results
        assertThat(result).isNotNull();
    }
}
