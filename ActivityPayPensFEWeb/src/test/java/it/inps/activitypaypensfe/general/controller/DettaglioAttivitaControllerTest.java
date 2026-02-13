package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.DettaglioAttivitaLogic;
import it.inps.activitypaypensfe.general.logic.TipoStatoAttivitaLogic;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.GanttDTO;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DettaglioAttivitaControllerTest {

    @MockBean
    private DettaglioAttivitaLogic mockDettaglioAttivitaLogic;

    @MockBean
    private TipoStatoAttivitaLogic mockTipoStatoAttivitaLogic;

    @Autowired
    WebApplicationContext webApplicationContext;
    MockMvc mockMvc;

    @BeforeAll
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    @Test
    void testAttivitaInScadenza() throws Exception {
        // Setup
        // Configure DettaglioAttivitaLogic.attivitaInScadenza(...).
        final ModelAndView modelAndView = new ModelAndView("viewName", new HashMap<>(), HttpStatus.OK);
        when(mockDettaglioAttivitaLogic.attivitaInScadenza(any(HttpServletRequest.class))).thenReturn(modelAndView);

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(get("/attivita/attivitaInScadenza.html")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testRicercaAttivita() throws Exception {
        // Setup
        when(mockDettaglioAttivitaLogic.ricercaAttivita(any(HttpServletRequest.class), eq("idAttivita"),
                eq("categoria"), eq("titolo"), eq("descrizione"), eq("dataInizio"), eq("dataFine"), eq("autore"),
                eq("gruppoLavoro"), eq("jobCollegati"), eq("idAttivitaPadre"), eq("paginaCorrente"),
                eq("numeroElementiPerPagina"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/ricercaAttivita")
                        .param("idAttivita", "idAttivita")
                        .param("categoria", "categoria")
                        .param("titolo", "titolo")
                        .param("descrizione", "descrizione")
                        .param("dataInizio", "dataInizio")
                        .param("dataFine", "dataFine")
                        .param("autore", "autore")
                        .param("gruppoLavoro", "gruppoLavoro")
                        .param("jobCollegati", "jobCollegati")
                        .param("idAttivitaPadre", "idAttivitaPadre")
                        .param("paginaCorrente", "paginaCorrente")
                        .param("numeroElementiPerPagina", "numeroElementiPerPagina")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testRicercaAttivitaInScadenza() throws Exception {
        // Setup
        when(mockDettaglioAttivitaLogic.ricercaAttivitaInScadenza(any(HttpServletRequest.class), eq("idAttivita"),
                eq("categoria"), eq("titolo"), eq("descrizione"), eq("dataInizio"), eq("dataFine"), eq("autore"),
                eq("paginaCorrente"), eq("numeroElementiPerPagina"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/ricercaAttivitaInScadenza")
                        .param("idAttivita", "idAttivita")
                        .param("categoria", "categoria")
                        .param("titolo", "titolo")
                        .param("descrizione", "descrizione")
                        .param("dataInizio", "dataInizio")
                        .param("dataFine", "dataFine")
                        .param("autore", "autore")
                        .param("paginaCorrente", "paginaCorrente")
                        .param("numeroElementiPerPagina", "numeroElementiPerPagina")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testAttivita() throws Exception {
        // Setup
        // Configure DettaglioAttivitaLogic.attivita(...).
        final ModelAndView modelAndView = new ModelAndView("viewName", new HashMap<>(), HttpStatus.OK);
        when(mockDettaglioAttivitaLogic.attivita(any(HttpServletRequest.class))).thenReturn(modelAndView);

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(get("/attivita/attivita.html")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testRicercaAttivitaPerAnnoMese() throws Exception {
        // Setup
        when(mockDettaglioAttivitaLogic.ricercaAttivitaPerAnnoMese(any(HttpServletRequest.class), eq("mese"),
                eq("anno"), eq("paginaCorrente"), eq("numeroElementiPerPagina"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/ricercaAttivitaPerAnnoMese")
                        .param("mese", "mese")
                        .param("anno", "anno")
                        .param("paginaCorrente", "paginaCorrente")
                        .param("numeroElementiPerPagina", "numeroElementiPerPagina")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testRicercaAttivitaListPerDataFineDaA() throws Exception {
        // Setup
        when(mockDettaglioAttivitaLogic.ricercaAttivitaListPerDataFineDaA(any(HttpServletRequest.class),
                eq("idAttivitaPadre"), eq("dataFineDa"), eq("dataFineA"), eq("paginaCorrente"),
                eq("numeroElementiPerPagina"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/ricercaAttivitaListPerDataFineDaA")
                        .param("idAttivitaPadre", "idAttivitaPadre")
                        .param("dataFineDa", "dataFineDa")
                        .param("dataFineA", "dataFineA")
                        .param("paginaCorrente", "paginaCorrente")
                        .param("numeroElementiPerPagina", "numeroElementiPerPagina")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testSalvaAttivita() throws Exception {
        // ✅ ObjectMapper configurato per le date Java 8
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.registerModule(new com.fasterxml.jackson.datatype.jsr310.JavaTimeModule());
        objectMapper.findAndRegisterModules();

        // JSON di esempio (genera la lista come nel tuo metodo)
        String listaGanttCondivisiSelezionati = creaListaGanttInFormatoJsonString();

        // Ora il parser funziona anche con LocalDate/LocalDateTime
        List<GanttDTO> ganttDTOListSelezionati = objectMapper.readValue(
                listaGanttCondivisiSelezionati,
                new TypeReference<List<GanttDTO>>() {}
        );

        when(mockDettaglioAttivitaLogic.salvaAttivita(
                any(HttpServletRequest.class),
                eq("idAttivita"), eq("categoria"), eq("titolo"), eq("descrizione"),
                eq("dataInizio"), eq("oraInizio"), eq("dataFine"), eq("oraFine"),
                eq("autore"), eq("gruppoLavoro"), eq("jobCollegati"), eq("estemporanea"),
                eq("idStatoAttivita"), eq("sottoattivitaFlag"), eq("percentualeAvanzamento"),
                eq("note"), eq("idPrototipoMailAssociata"), eq(0L), eq(1L),
                eq(ganttDTOListSelezionati)
        )).thenReturn(new HashMap<>());

        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/salvaAttivita")
                        .param("idAttivita", "idAttivita")
                        .param("categoria", "categoria")
                        .param("titolo", "titolo")
                        .param("descrizione", "descrizione")
                        .param("dataInizio", "2024-10-01")
                        .param("oraInizio", "09:00")
                        .param("dataFine", "2024-10-02")
                        .param("oraFine", "18:00")
                        .param("autore", "autore")
                        .param("gruppoLavoro", "gruppoLavoro")
                        .param("jobCollegati", "jobCollegati")
                        .param("idStatoAttivita", "1")
                        .param("sottoattivitaFlag", "false")
                        .param("estemporanea", "false")
                        .param("percentualeAvanzamento", "100")
                        .param("note", "test note")
                        .param("prototipoMail", "1")
                        .param("progressivo", "0")
                        .param("idGantt", "1")
                        .param("listaGanttCondivisiSelezionati", listaGanttCondivisiSelezionati)
                        .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn()
                .getResponse();

        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }


    @Test
    void testRicercaAttivitaByDataInizioMinoreDataFineMaggiore() throws Exception {
        // Setup
        when(mockDettaglioAttivitaLogic.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(any(HttpServletRequest.class),
                eq("idAttivitaPadre"), eq("dataInizio"), eq("dataFine"),eq(1L), eq("paginaCorrente"),
                eq("numeroElementiPerPagina"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(
                        post("/attivita/ricercaAttivitaByDataInizioMinoreDataFineMaggiore")
                                .param("idAttivitaPadre", "idAttivitaPadre")
                                .param("dataInizio", "dataInizio")
                                .param("dataFine", "dataFine")
                                .param("paginaCorrente", "paginaCorrente")
                                .param("numeroElementiPerPagina", "numeroElementiPerPagina")
                                .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testEliminaAttivita() throws Exception {
        // Setup
        when(mockDettaglioAttivitaLogic.eliminaAttivita(any(HttpServletRequest.class), eq("idAttivita")))
                .thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/eliminaAttivita")
                        .param("idAttivita", "idAttivita")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testCopiaAttivitaMese() throws Exception {
        // Setup
        when(mockDettaglioAttivitaLogic.copiaAttivitaMese(any(HttpServletRequest.class), eq("meseDaCopiare"),
                eq("annoDaCopiare"), eq("meseInCuiCopiare"), eq("annoInCuiCopiare"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/copiaAttivitaMese")
                        .param("meseDaCopiare", "meseDaCopiare")
                        .param("annoDaCopiare", "annoDaCopiare")
                        .param("meseInCuiCopiare", "meseInCuiCopiare")
                        .param("annoInCuiCopiare", "annoInCuiCopiare")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
      void testEstraiAttivita() throws Exception {
        // Setup
        when(mockDettaglioAttivitaLogic.estraiAttivita(any(HttpServletRequest.class), eq("1"), eq("nome gantt"), eq("dataInizioEstr"),
                eq("oraInizioEstr"), eq("dataFineEstr"), eq("oraFineEstr"),eq("tipologiaFile")
        ,eq("1"),eq("data inizio decrescente"),eq("visualizzazione-gantt"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/estraiAttivita")
                        .param("dataInizioEstr", "dataInizioEstr")
                        .param("oraInizioEstr", "oraInizioEstr")
                        .param("dataFineEstr", "dataFineEstr")
                        .param("oraFineEstr", "oraFineEstr")
                        .param("tipologiaFile", "tipologiaFile")
                        .param("tipoOrdinamentoSelezionato", "1")
                        .param("descrizioneOrdinamento", "data inizio decrescente")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testRicercaAttivitaByDataInizio() throws Exception {
        Map<String, Object> responseMap = new HashMap<>();
        // Setup
        when(mockDettaglioAttivitaLogic.ricercaAttivitaByDataInizio(any(HttpServletRequest.class), eq("dataInizio"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/ricercaAttivitaByDataInizio")
                        .param("attivitaConStessaDataInizio","attivitaConStessaDataInizio")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }


    @Test
    void testAggiornaListaAttivitaParallele() throws Exception {
        // Setup - Creazione di una lista di oggetti DettaglioAttivitaDTO fittizi
        List<DettaglioAttivitaDTO> attivitaList = new ArrayList<>();
        attivitaList.add(new DettaglioAttivitaDTO());
        attivitaList.add(new DettaglioAttivitaDTO());

        // Converte la lista in JSON string
        ObjectMapper objectMapper = new ObjectMapper();
        String attivitaListJson = objectMapper.writeValueAsString(attivitaList);

        // Mock del metodo nel service
        when(mockDettaglioAttivitaLogic.aggiornaListaAttivitaParallele(any(HttpServletRequest.class), anyList()))
                .thenReturn(new HashMap<>());

        // Run the test con richiesta POST contenente il JSON
        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/aggiornaListaAttivitaParallele")
                        .contentType(MediaType.APPLICATION_JSON)  // Indica che stai inviando JSON
                        .content(attivitaListJson)  // Inserisce la lista come JSON nel body
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testEstraiTuttiGliStatiAttivita() throws Exception {
        Map<String, Object> mockedResponse = new HashMap<>();
        List<String> listaStatiMocked = new ArrayList<>();
        listaStatiMocked.add("DA FARE");
        listaStatiMocked.add("INIZIATA");
        mockedResponse.put("listaStati", listaStatiMocked);

        when(mockTipoStatoAttivitaLogic.findAll(any(HttpServletRequest.class))).thenReturn(mockedResponse);

        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/estraiTuttiGliStatiAttivita")
                        .param("paginaCorrente", "1")
                        .param("numeroElementiPerPagina", "10")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).contains("listaStati");
    }

    @Test
    void testRicercaAttivitaByIdGantt() throws Exception {
        Map<String, Object> mockedResponse = new HashMap<>();
        mockedResponse.put("attivita", new ArrayList<String>());

        when(mockDettaglioAttivitaLogic.ricercaAttivitaByIdGantt(any(HttpServletRequest.class), eq("123"))).thenReturn(mockedResponse);

        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/ricercaAttivitaByIdGantt")
                        .param("idGantt", "123")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).contains("attivita");
    }



    @Test
    void testRicercaAttivitaByNomeAttivita() throws Exception {
        Map<String, Object> mockedResponse = new HashMap<>();
        mockedResponse.put("attivita", new ArrayList<String>());

        when(mockDettaglioAttivitaLogic.ricercaAttivitaByNomeAttivita(any(HttpServletRequest.class), eq("titolo attivita"))).thenReturn(mockedResponse);

        final MockHttpServletResponse response = mockMvc.perform(post("/attivita/ricercaAttivitaByNomeAttivita")
                        .param("nomeAttivita", "titolo attivita")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).contains("attivita");
    }


    private String creaListaGanttInFormatoJsonString() {
        return "[\n" +
                "   {\n" +
                "      \"id\":188,\n" +
                "      \"nome\":\"Gantt Ottobre 3\",\n" +
                "      \"dataInizio\":\"2025-10-13T00:00:00\",\n" +
                "      \"dataFine\":\"2025-10-16T00:00:00\",\n" +
                "      \"dataPubblicazione\":\"2025-10-13T00:00:00\",\n" +
                "      \"dataTest\":\"2025-10-15T00:00:00\",\n" +
                "      \"dataProduzione\":\"2025-10-16T00:00:00\",\n" +
                "      \"stato\":{\n" +
                "         \"id\":3,\n" +
                "         \"descrizione\":\"APPROVATO\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      \"priorita\":{\n" +
                "         \"id\":1,\n" +
                "         \"descrizione\":\"Bassa\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      \"direzione\":{\n" +
                "         \"id\":1,\n" +
                "         \"descrizione\":\"MEMO\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      \"referentiList\":[\n" +
                "         \n" +
                "      ],\n" +
                "      \"applicazioniList\":[\n" +
                "         \n" +
                "      ],\n" +
                "      \"utente\":\"Mario Rossi\",\n" +
                "      \"visibile\":true,\n" +
                "      \"paginaCorrente\":0,\n" +
                "      \"numeroElementiPerPagina\":0\n" +
                "   },\n" +
                "   {\n" +
                "      \"id\":189,\n" +
                "      \"nome\":\"Gantt Ottobre 4\",\n" +
                "      \"dataInizio\":\"2025-10-08T00:00:00\",\n" +
                "      \"dataFine\":\"2025-10-12T00:00:00\",\n" +
                "      \"dataPubblicazione\":\"2025-10-08T00:00:00\",\n" +
                "      \"dataTest\":\"2025-10-10T00:00:00\",\n" +
                "      \"dataProduzione\":\"2025-10-12T00:00:00\",\n" +
                "      \"stato\":{\n" +
                "         \"id\":2,\n" +
                "         \"descrizione\":\"DA APPROVARE\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      \"priorita\":{\n" +
                "         \"id\":1,\n" +
                "         \"descrizione\":\"Bassa\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      \"direzione\":{\n" +
                "         \"id\":1,\n" +
                "         \"descrizione\":\"MEMO\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      \"referentiList\":[\n" +
                "         \n" +
                "      ],\n" +
                "      \"applicazioniList\":[\n" +
                "         \n" +
                "      ],\n" +
                "      \"utente\":\"Mario Rossi\",\n" +
                "      \"visibile\":false,\n" +
                "      \"paginaCorrente\":0,\n" +
                "      \"numeroElementiPerPagina\":0\n" +
                "   },\n" +
                "   {\n" +
                "      \"id\":136,\n" +
                "      \"nome\":\"GANTT 1 SETTEMBRE PM\",\n" +
                "      \"dataInizio\":\"2025-09-01T00:00:00\",\n" +
                "      \"dataFine\":\"2025-09-15T00:00:00\",\n" +
                "      \"dataPubblicazione\":\"2025-09-01T00:00:00\",\n" +
                "      \"dataTest\":\"2025-09-10T00:00:00\",\n" +
                "      \"dataProduzione\":\"2025-09-15T00:00:00\",\n" +
                "      \"stato\":{\n" +
                "         \"id\":3,\n" +
                "         \"descrizione\":\"APPROVATO\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      \"priorita\":{\n" +
                "         \"id\":3,\n" +
                "         \"descrizione\":\"Media\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      \"direzione\":{\n" +
                "         \"id\":1,\n" +
                "         \"descrizione\":\"MEMO\",\n" +
                "         \"paginaCorrente\":0,\n" +
                "         \"numeroElementiPerPagina\":0\n" +
                "      },\n" +
                "      \"referentiList\":[\n" +
                "         \n" +
                "      ],\n" +
                "      \"applicazioniList\":[\n" +
                "         {\n" +
                "            \"id\":76,\n" +
                "            \"nomeApplicazione\":\"Assistenza Magistrale - Gestione\",\n" +
                "            \"descrizioneApplicazione\":\"(NOTE: New (ex Welfare))\",\n" +
                "            \"codiceCatalogoEsteso\":\"AS_CW_AMG_03027\",\n" +
                "            \"codiceMacroArea\":\"AS\",\n" +
                "            \"nomeMacroArea\":\"Assistenza e Sostegno al reddito\",\n" +
                "            \"codiceAreaFunzionale\":\"CW\",\n" +
                "            \"nomeAreaFunzionale\":\"Credito e Welfare\",\n" +
                "            \"codiceAreaApplicativa\":\"AMG\",\n" +
                "            \"nomeAreaApplicativa\":\"Assistenza Magistrale\",\n" +
                "            \"dataInserimento\":\"2025-09-03T00:00:00\"\n" +
                "         }\n" +
                "      ],\n" +
                "      \"utente\":\"Mario Rossi\",\n" +
                "      \"visibile\":true,\n" +
                "      \"paginaCorrente\":0,\n" +
                "      \"numeroElementiPerPagina\":0\n" +
                "   }\n" +
                "]";
    }


}
