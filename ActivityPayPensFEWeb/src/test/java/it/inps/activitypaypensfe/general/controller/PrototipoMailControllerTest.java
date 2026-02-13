package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.PrototipoMailLogic;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PrototipoMailControllerTest {

    @MockBean
    private PrototipoMailLogic mockPrototipoMailLogic;

    @Autowired
    WebApplicationContext webApplicationContext;
    MockMvc mockMvc;

    @BeforeAll
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    @Test
    void testRicercaMail() throws Exception {
        // Setup
        when(mockPrototipoMailLogic.ricercaMail(any(HttpServletRequest.class), eq("id"), eq("alias"), eq("oggetto"),
                eq("testo"), eq("paginaCorrente"), eq("numeroElementiPerPagina"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/prototipoMail/ricercaMail")
                        .param("id", "id")
                        .param("alias", "alias")
                        .param("oggetto", "oggetto")
                        .param("testo", "testo")
                        .param("paginaCorrente", "paginaCorrente")
                        .param("numeroElementiPerPagina", "numeroElementiPerPagina")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testSalvaPrototipoMail() throws Exception {
        // Setup
        when(mockPrototipoMailLogic.salvaPrototipoMail(any(HttpServletRequest.class), eq("idMail"), eq("alias"),
                eq("destinatariA"), eq("destinatariCC"), eq("destinatariCCN"), eq("oggetto"), eq("testo"),
                eq("note"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/prototipoMail/salvaPrototipoMail")
                        .param("idMail", "idMail")
                        .param("alias", "alias")
                        .param("destinatariA", "destinatariA")
                        .param("destinatariCC", "destinatariCC")
                        .param("destinatariCCN", "destinatariCCN")
                        .param("oggetto", "oggetto")
                        .param("testo", "testo")
                        .param("note", "note")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testEliminaPrototipoMailById() throws Exception {
        // Setup
        when(mockPrototipoMailLogic.eliminaPrototipoMailById(any(HttpServletRequest.class), eq("id")))
                .thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/prototipoMail/eliminaPrototipoMailById")
                        .param("id", "id")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testInviaMail() throws Exception {
        // Setup
        when(mockPrototipoMailLogic.inviaMail(any(HttpServletRequest.class), any(MultipartFile[].class),
                eq("destinatariA"), eq("destinatariCC"), eq("destinatariCCN"), eq("oggetto"), eq("testo")))
                .thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(multipart("/prototipoMail/inviaMail")
                        .file(new MockMultipartFile("files", "originalFilename", MediaType.APPLICATION_JSON_VALUE,
                                "content".getBytes()))
                        .param("destinatariA", "destinatariA")
                        .param("destinatariCC", "destinatariCC")
                        .param("destinatariCCN", "destinatariCCN")
                        .param("oggetto", "oggetto")
                        .param("testo", "testo")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testInviaMailDiSalvataggioGantt() throws Exception {
        // Mock della logica
        when(mockPrototipoMailLogic.inviaMailDiSalvataggioGantt(
                any(HttpServletRequest.class),
                eq("Gantt Titolo"),
                eq("Aperto"),
                eq("Alta"),
                eq("Direzione Sud"),
                eq("Mario Rossi"),
                eq("destinatariA@mail.it"),
                eq("destinatariCC@mail.it"),
                eq("Oggetto mail"))
        ).thenReturn(new HashMap<>());

        // Esecuzione della chiamata
        final MockHttpServletResponse response = mockMvc.perform(post("/prototipoMail/inviaMailDiSalvataggioGantt")
                        .param("titoloGantt", "Gantt Titolo")
                        .param("statoGantt", "Aperto")
                        .param("prioritaGantt", "Alta")
                        .param("direzioneGantt", "Direzione Sud")
                        .param("nomeUtenteCreatore", "Mario Rossi")
                        .param("destinatariA", "destinatariA@mail.it")
                        .param("destinatariCC", "destinatariCC@mail.it")
                        .param("oggetto", "Oggetto mail")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verifica del risultato
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }


}
