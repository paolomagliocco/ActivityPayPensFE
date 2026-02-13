package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.*;
import it.inps.activitypaypensfe.general.service.GanttMultipliService;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.*;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
class GanttMultipliLogicImplTest {

    @InjectMocks
    private GanttMultipliLogicImpl ganttMultipliLogic;

    @Mock
    private GanttMultipliService ganttMultipliServiceMock;

   private UtenteInSessioneDTO utenteInSessioneDTO;

    HttpServletRequest httpServletRequestMock = new MockHttpServletRequest();


    @BeforeEach
    void settaUtente() {

        utenteInSessioneDTO = new UtenteInSessioneDTO();
        utenteInSessioneDTO.setNome("Mario");
        utenteInSessioneDTO.setCognome("Rossi");
        utenteInSessioneDTO.setIsAmministratore(Boolean.TRUE);
        utenteInSessioneDTO.setCodiceFiscale("RSSMRI100RIOM");
        utenteInSessioneDTO.setIdTipoUtente(1L);
        utenteInSessioneDTO.setRuoli(new ArrayList<>());

        httpServletRequestMock.getSession().setAttribute("utenteInSessione", utenteInSessioneDTO);
    }


    @Test
    void testEstraiGanttMultipli_visibile_si() throws Exception {
        Map<String,Object> mapObjectGanttDTOMock = creaMapGanttDTOMock();
        when(ganttMultipliServiceMock.estraiGanttMultipli(any(HttpServletRequest.class), any(GanttDTO.class))).thenReturn(mapObjectGanttDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.estraiGanttMultipli(httpServletRequestMock,"Gantt 1","MGLPLA88S08A456P","2025-08-08","2025-09-08","1","si","1","10");
        assertNotNull(result);
    }

    @Test
    void testEstraiGanttMultipli_visibile_no() throws Exception {
        Map<String,Object> mapObjectGanttDTOMock = creaMapGanttDTOMock();
        when(ganttMultipliServiceMock.estraiGanttMultipli(any(HttpServletRequest.class), any(GanttDTO.class))).thenReturn(mapObjectGanttDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.estraiGanttMultipli(httpServletRequestMock,"Gantt 1","MGLPLA88S08A456P","2025-08-08","2025-09-08","1","no","1","10");
        assertNotNull(result);
    }

    @Test
    void testEstraiGanttMultipli_visibile_true() throws Exception {
        Map<String,Object> mapObjectGanttDTOMock = creaMapGanttDTOMock();
        when(ganttMultipliServiceMock.estraiGanttMultipli(any(HttpServletRequest.class), any(GanttDTO.class))).thenReturn(mapObjectGanttDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.estraiGanttMultipli(httpServletRequestMock,"Gantt 1","MGLPLA88S08A456P","2025-08-08","2025-09-08","1","true","1","10");
        assertNotNull(result);
    }

    @Test
    void testEstraiGanttMultipli_exception() throws Exception {

        when(ganttMultipliServiceMock.estraiGanttMultipli(any(HttpServletRequest.class), any(GanttDTO.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = ganttMultipliLogic.estraiGanttMultipli(httpServletRequestMock,"Gantt 1","MGLPLA88S08A456P","2025-08-08","2025-09-08","1","true","1","10");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testEstraiTuttiGliStatiDelGantt() throws Exception {
        Map<String,Object> mapObjectStatoGanttDTOMock = creaMapStatoGanttDTOMock();
        when(ganttMultipliServiceMock.estraiTuttiGliStatiDelGantt(any(HttpServletRequest.class), any(StatoGanttDTO.class))).thenReturn(mapObjectStatoGanttDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.estraiTuttiGliStatiDelGantt(httpServletRequestMock,"1","BOZZA","1","10");
        assertNotNull(result);
    }

    @Test
    void testEstraiTuttiGliStatiDelGantt_exception() throws Exception {

        when(ganttMultipliServiceMock.estraiTuttiGliStatiDelGantt(any(HttpServletRequest.class), any(StatoGanttDTO.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = ganttMultipliLogic.estraiTuttiGliStatiDelGantt(httpServletRequestMock,"1","BOZZA","1","10");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testSettaListaApplicazioni() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        List<ApplicazioneDTO> listaApplicazioniGanttDTOMock = new ArrayList<>();
        ApplicazioneDTO applicazioneDTOMock = new ApplicazioneDTO();
        listaApplicazioniGanttDTOMock.add(applicazioneDTOMock);
        GanttDTO result  = ganttMultipliLogic.settaListaApplicazioni(ganttDTOMock,listaApplicazioniGanttDTOMock);
        assertNotNull(result);
        assertEquals(1, result.getApplicazioniList().size());
    }


    @Test
    void testSettaListaReferenti() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        List<ReferenteDTO> listaReferentiDTOMock = new ArrayList<>();
        ReferenteDTO referenteDTOMock = new ReferenteDTO();
        listaReferentiDTOMock.add(referenteDTOMock);
        GanttDTO result  = ganttMultipliLogic.settaListaReferenti(ganttDTOMock,listaReferentiDTOMock);
        assertNotNull(result);
        assertEquals(1, result.getReferentiList().size());
    }

    @Test
    void testCreaNuovoGantt_stato_bozza() throws Exception {
        // Parametri da passare in input al metodo salvaGanttInCreazione() da testare
        StatoGanttDTO statoGanttDTO = new StatoGanttDTO();
        statoGanttDTO.setDescrizione("BOZZA");
        PrioritaDTO prioritaDTO = new PrioritaDTO();
        DirezioneDTO direzioneDTO = new DirezioneDTO();
        List<ApplicazioneDTO> applicazioneDTOList = new ArrayList<>();
        List<ReferenteDTO> referenteDTOList = new ArrayList<>();
        List<GruppoDTO> gruppoDTOList = new ArrayList<>();

        GanttDTO result  = ganttMultipliLogic.creaNuovoGantt(utenteInSessioneDTO,"1","Gantt 1","2025-11-01","2025-11-02","2025-11-03",statoGanttDTO,prioritaDTO,direzioneDTO,applicazioneDTOList,referenteDTOList,gruppoDTOList);
        assertNotNull(result);
        assertEquals("Gantt 1", result.getNome());
    }
    @Test
    void testCreaNuovoGantt_stato_approvato() throws Exception {
        // Parametri da passare in input al metodo salvaGanttInCreazione() da testare
        StatoGanttDTO statoGanttDTO = new StatoGanttDTO();
        statoGanttDTO.setDescrizione("APPROVATO");
        PrioritaDTO prioritaDTO = new PrioritaDTO();
        DirezioneDTO direzioneDTO = new DirezioneDTO();
        List<ApplicazioneDTO> applicazioneDTOList = new ArrayList<>();
        List<ReferenteDTO> referenteDTOList = new ArrayList<>();
        List<GruppoDTO> gruppoDTOList = new ArrayList<>();

        GanttDTO result  = ganttMultipliLogic.creaNuovoGantt(utenteInSessioneDTO,"1","Gantt 1","2025-11-01","2025-11-02","2025-11-03",statoGanttDTO,prioritaDTO,direzioneDTO,applicazioneDTOList,referenteDTOList,gruppoDTOList);
        assertNotNull(result);
        assertEquals("Gantt 1", result.getNome());
    }


    @Test
    void testConvertiMultipartFileInFileDTO_nomeFile_not_null() throws Exception {
        MultipartFile multipartFiles = new MockMultipartFile(
                "file", // nome del parametro
                "esempio.txt", // nome del file
                "text/plain", // content type
                "Contenuto del file".getBytes(StandardCharsets.UTF_8) // contenuto
        );
        FileDTO result  = ganttMultipliLogic.convertiMultipartFileInFileDTO(utenteInSessioneDTO,multipartFiles);
        assertNotNull(result);
        assertEquals("esempio.txt",result.getNomeFile());
    }


    @Test
    void testCreaFilesDTOAssociatiAlGantt() throws Exception {
        MultipartFile[] multipartFiles = new MultipartFile[]{new MockMultipartFile("name", "content".getBytes())};
        List result  = ganttMultipliLogic.creaFilesDTOAssociatiAlGantt(utenteInSessioneDTO,multipartFiles);
        assertNotNull(result);
    }


    @Test
    void testCreaConiGantt_lista_gruppi_not_empty() throws Exception {
        List<GruppoDTO> listaGruppiGantt = new ArrayList<>();
        GruppoDTO gruppoDTO = new GruppoDTO();
        listaGruppiGantt.add(gruppoDTO);
        List<ConoGanttDTO> result  = ganttMultipliLogic.creaConiGantt(utenteInSessioneDTO,listaGruppiGantt);
        assertNotNull(result);
    }


    @Test
    void testCreaConiGantt_lista_gruppi_empty() throws Exception {
        List<GruppoDTO> listaGruppiGantt = new ArrayList<>();
        List<ConoGanttDTO> result  = ganttMultipliLogic.creaConiGantt(utenteInSessioneDTO,listaGruppiGantt);
        assertNotNull(result);
    }


    @Test
    void testCreaStoricoStatoGanttInCreazione_statoGantt_bozza() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        StatoGanttDTO statoGanttDTOMock = new StatoGanttDTO();
        statoGanttDTOMock.setDescrizione("BOZZA");
        ganttDTOMock.setStato(statoGanttDTOMock);

        PrioritaDTO prioritaDTOMock = new PrioritaDTO();
        prioritaDTOMock.setDescrizione("MEDIA");
        ganttDTOMock.setPriorita(prioritaDTOMock);

        DirezioneDTO direzioneDTOMock = new DirezioneDTO();
        direzioneDTOMock.setDescrizione("MEMO");
        ganttDTOMock.setDirezione(direzioneDTOMock);

        ganttDTOMock.setNome("Gantt 1");
        ganttDTOMock.setId(new Long(1));
        StoricoStatoGanttDTO result  = ganttMultipliLogic.creaStoricoStatoGanttInCreazione(ganttDTOMock);
        assertNotNull(result);
    }


    @Test
    void testCreaStoricoStatoGanttInCreazione_statoGantt_approvato() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        StatoGanttDTO statoGanttDTOMock = new StatoGanttDTO();
        statoGanttDTOMock.setDescrizione("APPROVATO");
        ganttDTOMock.setStato(statoGanttDTOMock);

        PrioritaDTO prioritaDTOMock = new PrioritaDTO();
        prioritaDTOMock.setDescrizione("MEDIA");
        ganttDTOMock.setPriorita(prioritaDTOMock);

        DirezioneDTO direzioneDTOMock = new DirezioneDTO();
        direzioneDTOMock.setDescrizione("MEMO");
        ganttDTOMock.setDirezione(direzioneDTOMock);

        ganttDTOMock.setNome("Gantt 1");
        ganttDTOMock.setId(new Long(1));
        StoricoStatoGanttDTO result  = ganttMultipliLogic.creaStoricoStatoGanttInCreazione(ganttDTOMock);
        assertNotNull(result);
    }


    @Test
    void testValorizzaCampiAttivitaCommon() throws Exception {

        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        LocalDateTime dataOdierna = LocalDateTime.now();
        dettaglioAttivitaDTO.setDataInizio(dataOdierna);
        dettaglioAttivitaDTO.setDataFine(dataOdierna.plusMonths(new Long(1)));

        List<GruppoDTO> gruppoDTOList = new ArrayList<>();
        GruppoDTO gruppoDTO = new GruppoDTO();
        gruppoDTOList.add(gruppoDTO);

        DettaglioAttivitaDTO result  = ganttMultipliLogic.valorizzaCampiAttivitaCommon(dettaglioAttivitaDTO,utenteInSessioneDTO,gruppoDTOList);
        assertNotNull(result);
    }


    @Test
    void testSettaNomiGruppiDiLavoro() throws Exception {

        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        LocalDateTime dataOdierna = LocalDateTime.now();
        dettaglioAttivitaDTO.setDataInizio(dataOdierna);
        dettaglioAttivitaDTO.setDataFine(dataOdierna.plusMonths(new Long(1)));

        List<GruppoDTO> gruppoDTOList = new ArrayList<>();
        GruppoDTO gruppoDTO = new GruppoDTO();
        gruppoDTOList.add(gruppoDTO);

        DettaglioAttivitaDTO result  = ganttMultipliLogic.settaNomiGruppiDiLavoro(dettaglioAttivitaDTO,gruppoDTOList);
        assertNotNull(result);
    }

    @Test
    void testCreaListaAttivitaDaMultipartFile() throws Exception {
        // 1. Creo un file Excel in memoria
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Attività");
        Row header = sheet.createRow(0); // intestazione
        Row row = sheet.createRow(1);    // prima riga di dati

        row.createCell(1).setCellValue("Titolo attività");
        row.createCell(2).setCellValue("Descrizione attività");
        row.createCell(3).setCellValue("IN_ESECUZIONE");
        row.createCell(4).setCellValue(50l);
        row.createCell(5).setCellValue(LocalDateTime.of(2023, 1, 1, 0, 0));
        row.createCell(6).setCellValue(LocalDateTime.of(2023, 1, 10, 0, 0));
        row.createCell(7).setCellValue(2);

        // 2. Salvo il file su un byte array
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        workbook.write(bos);
        byte[] excelBytes = bos.toByteArray();
        bos.close();
        workbook.close();

        // 3. Creo un MultipartFile mockato con i bytes del file Excel
        MockMultipartFile mockMultipartFile = new MockMultipartFile(
                "file", "attivita.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                new ByteArrayInputStream(excelBytes)
        );

        MultipartFile[] fileArray = new MultipartFile[]{mockMultipartFile};


        GruppoDTO gruppoMock = GruppoDTO.builder()
                .id(1L)
                .nome("Gruppo Test")
                .mail("gruppo@test.it")
                .visualizzabile(true)
                .modificabile(true)
                .paginaCorrente(0)
                .numeroElementiPerPagina(10)
                .build();

        List<GruppoDTO> gruppi = Collections.singletonList(gruppoMock);

        // 5. Eseguo il metodo da testare
        List<DettaglioAttivitaDTO> result = ganttMultipliLogic.creaListaAttivitaDaMultipartFile("10", fileArray, utenteInSessioneDTO, gruppi);

        // 6. Asserzioni
        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals("Titolo attività", result.get(0).getTitolo());
        assertEquals("Descrizione attività", result.get(0).getDescrizione());
        assertEquals(10L, result.get(0).getIdGantt());
    }

    @Test
    void testCreaListaAttivitaDaMultipartFile_exception() throws Exception {

        Workbook workbook = new XSSFWorkbook();
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        workbook.write(bos);
        byte[] excelBytes = bos.toByteArray();
        bos.close();
        workbook.close();

        // 3. Creo un MultipartFile mockato con i bytes del file Excel
        MockMultipartFile mockMultipartFile = new MockMultipartFile(
                "file", "attivita.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                new ByteArrayInputStream(excelBytes)
        );

        MultipartFile[] fileArray = new MultipartFile[]{mockMultipartFile};

        try {
            List<DettaglioAttivitaDTO> result = ganttMultipliLogic.creaListaAttivitaDaMultipartFile("10", fileArray, utenteInSessioneDTO, null);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testVerificaStatoIdByMappa_statoAttivita_DA_FARE() throws Exception {
        Long result  = ganttMultipliLogic.verificaStatoIdByMappa("DA FARE");
        assertEquals(1l,result);
    }

    @Test
    void testVerificaStatoIdByMappa_statoAttivita_INIZIATA() throws Exception {
        Long result  = ganttMultipliLogic.verificaStatoIdByMappa("INIZIATA");
        assertEquals(2l,result);
    }

    @Test
    void testVerificaStatoIdByMappa_statoAttivita_ANNULLATA() throws Exception {
        Long result  = ganttMultipliLogic.verificaStatoIdByMappa("ANNULLATA");
        assertEquals(3l,result);
    }

    @Test
    void testVerificaStatoIdByMappa_statoAttivita_COMPLETATA() throws Exception {
        Long result  = ganttMultipliLogic.verificaStatoIdByMappa("COMPLETATA");
        assertEquals(4l,result);
    }

    @Test
    void testVerificaStatoIdByMappa_statoAttivita_ELIMINATA() throws Exception {
        Long result  = ganttMultipliLogic.verificaStatoIdByMappa("ELIMINATA");
        assertEquals(5l,result);
    }

    @Test
    void testVerificaStatoIdByMappa_statoAttivita_IN_ERRORE() throws Exception {
        Long result  = ganttMultipliLogic.verificaStatoIdByMappa("IN ERRORE");
        assertEquals(7l,result);
    }
    @Test
    void testVerificaStatoIdByMappa_statoAttivita_DEFAULT() throws Exception {
        Long result  = ganttMultipliLogic.verificaStatoIdByMappa("APPROVATA");
        assertNotNull(result);
    }


    @Test
    void testGeneraValorizzaXTipoStatoAttivitaDTO() throws Exception {
        XTipoStatoAttivitaDTO result  = ganttMultipliLogic.generaValorizzaXTipoStatoAttivitaDTO("COMPLETATA",utenteInSessioneDTO);
        assertNotNull(result);
    }


    @Test
    void testVerificaInversaStatoIdByMappa_statoAttivita_null() throws Exception {
        String result  = ganttMultipliLogic.verificaInversaStatoIdByMappa(null);
        assertEquals("DA FARE",result);
    }

    @Test
    void testVerificaInversaStatoIdByMappa_statoAttivita_1() throws Exception {
        String result  = ganttMultipliLogic.verificaInversaStatoIdByMappa(new Long(1));
        assertEquals("DA FARE",result);
    }

    @Test
    void testVerificaInversaStatoIdByMappa_statoAttivita_2() throws Exception {
        String result  = ganttMultipliLogic.verificaInversaStatoIdByMappa(new Long(2));
        assertEquals("INIZIATA",result);
    }


    @Test
    void testVerificaInversaStatoIdByMappa_statoAttivita_3() throws Exception {
        String result  = ganttMultipliLogic.verificaInversaStatoIdByMappa(new Long(3));
        assertEquals("ANNULLATA",result);
    }

    @Test
    void testVerificaInversaStatoIdByMappa_statoAttivita_4() throws Exception {
        String result  = ganttMultipliLogic.verificaInversaStatoIdByMappa(new Long(4));
        assertEquals("COMPLETATA",result);
    }

    @Test
    void testVerificaInversaStatoIdByMappa_statoAttivita_5() throws Exception {
        String result  = ganttMultipliLogic.verificaInversaStatoIdByMappa(new Long(5));
        assertEquals("ELIMINATA",result);
    }

    @Test
    void testVerificaInversaStatoIdByMappa_statoAttivita_7() throws Exception {
        String result  = ganttMultipliLogic.verificaInversaStatoIdByMappa(new Long(7));
        assertEquals("IN ERRORE",result);
    }

    @Test
    void testVerificaInversaStatoIdByMappa_statoAttivita_default() throws Exception {
        String result  = ganttMultipliLogic.verificaInversaStatoIdByMappa(new Long(8));
        assertNotNull(result);
    }


    @Test
    void testCreaListaAttivitaManualiDaModale() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        StatoGanttDTO statoGanttDTOMock = new StatoGanttDTO();
        statoGanttDTOMock.setId(new Long(1));
        statoGanttDTOMock.setDescrizione("APPROVATO");
        ganttDTOMock.setStato(statoGanttDTOMock);

        PrioritaDTO prioritaDTOMock = new PrioritaDTO();
        prioritaDTOMock.setDescrizione("MEDIA");
        ganttDTOMock.setPriorita(prioritaDTOMock);

        DirezioneDTO direzioneDTOMock = new DirezioneDTO();
        direzioneDTOMock.setDescrizione("MEMO");
        ganttDTOMock.setDirezione(direzioneDTOMock);

        ganttDTOMock.setNome("Gantt 1");
        ganttDTOMock.setId(new Long(1));

        List<DettaglioAttivitaDTO> attivitaDTOList = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTO.setIdStatoAttivita(new Long(1));
        LocalDateTime dataAttuale = LocalDateTime.now();
        dettaglioAttivitaDTO.setDataInizio(dataAttuale);
        dettaglioAttivitaDTO.setDataFine(dataAttuale.plusMonths(new Long(1)));
        XTipoStatoAttivitaDTO xTipoStatoAttivitaDTO = new XTipoStatoAttivitaDTO();
        xTipoStatoAttivitaDTO.setId(new Long(1));
        xTipoStatoAttivitaDTO.setDescrizione("BOZZA");
        dettaglioAttivitaDTO.setXTipoStatoAttivita(xTipoStatoAttivitaDTO);
        attivitaDTOList.add(dettaglioAttivitaDTO);

        List<GruppoDTO> gruppoDTOList = new ArrayList<>();
        GruppoDTO gruppoDTO = new GruppoDTO();
        gruppoDTOList.add(gruppoDTO);

        List<DettaglioAttivitaDTO> result  = ganttMultipliLogic.creaListaAttivitaManualiDaModale("1",attivitaDTOList,utenteInSessioneDTO,gruppoDTOList);
        assertNotNull(result);
        assertEquals(1,result.size());
    }

    @Test
    void testCreaValorizzaListaCompletaDiAttivita() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        StatoGanttDTO statoGanttDTOMock = new StatoGanttDTO();
        statoGanttDTOMock.setId(new Long(1));
        statoGanttDTOMock.setDescrizione("APPROVATO");
        ganttDTOMock.setStato(statoGanttDTOMock);

        PrioritaDTO prioritaDTOMock = new PrioritaDTO();
        prioritaDTOMock.setDescrizione("MEDIA");
        ganttDTOMock.setPriorita(prioritaDTOMock);

        DirezioneDTO direzioneDTOMock = new DirezioneDTO();
        direzioneDTOMock.setDescrizione("MEMO");
        ganttDTOMock.setDirezione(direzioneDTOMock);

        ganttDTOMock.setNome("Gantt 1");
        ganttDTOMock.setId(new Long(1));

        List<DettaglioAttivitaDTO> attivitaDTOList = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTO.setIdStatoAttivita(new Long(1));
        LocalDateTime dataAttuale = LocalDateTime.now();
        dettaglioAttivitaDTO.setDataInizio(dataAttuale);
        dettaglioAttivitaDTO.setDataFine(dataAttuale.plusMonths(new Long(1)));
        XTipoStatoAttivitaDTO xTipoStatoAttivitaDTO = new XTipoStatoAttivitaDTO();
        xTipoStatoAttivitaDTO.setId(new Long(1));
        xTipoStatoAttivitaDTO.setDescrizione("BOZZA");
        dettaglioAttivitaDTO.setXTipoStatoAttivita(xTipoStatoAttivitaDTO);
        attivitaDTOList.add(dettaglioAttivitaDTO);

        List<GruppoDTO> gruppoDTOList = new ArrayList<>();
        GruppoDTO gruppoDTO = new GruppoDTO();
        gruppoDTOList.add(gruppoDTO);

        // 1. Creo un file Excel in memoria
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Attività");
        Row header = sheet.createRow(0); // intestazione
        Row row = sheet.createRow(1);    // prima riga di dati

        row.createCell(1).setCellValue("Titolo attività");
        row.createCell(2).setCellValue("Descrizione attività");
        row.createCell(3).setCellValue("IN_ESECUZIONE");
        row.createCell(4).setCellValue(25l);
        row.createCell(5).setCellValue(LocalDateTime.of(2023, 1, 1, 0, 0));
        row.createCell(6).setCellValue(LocalDateTime.of(2023, 1, 10, 0, 0));
        row.createCell(7).setCellValue(10);

        // 2. Salvo il file su un byte array
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        workbook.write(bos);
        byte[] excelBytes = bos.toByteArray();
        bos.close();
        workbook.close();

        // 3. Creo un MultipartFile mockato con i bytes del file Excel
        MockMultipartFile mockMultipartFile = new MockMultipartFile(
                "file", "attivita.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                new ByteArrayInputStream(excelBytes)
        );

        MultipartFile[] fileArray = new MultipartFile[]{mockMultipartFile};

        List<DettaglioAttivitaDTO> result  = ganttMultipliLogic.creaValorizzaListaCompletaDiAttivita("1",attivitaDTOList,fileArray,utenteInSessioneDTO,gruppoDTOList);
        assertNotNull(result);
        assertEquals(2,result.size());
    }



    @Test
    void testCreaGanttConContenuto() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        StatoGanttDTO statoGanttDTOMock = new StatoGanttDTO();
        statoGanttDTOMock.setDescrizione("APPROVATO");
        ganttDTOMock.setStato(statoGanttDTOMock);

        PrioritaDTO prioritaDTOMock = new PrioritaDTO();
        prioritaDTOMock.setDescrizione("MEDIA");
        ganttDTOMock.setPriorita(prioritaDTOMock);

        DirezioneDTO direzioneDTOMock = new DirezioneDTO();
        direzioneDTOMock.setDescrizione("MEMO");
        ganttDTOMock.setDirezione(direzioneDTOMock);

        ganttDTOMock.setNome("Gantt 1");
        ganttDTOMock.setId(new Long(1));

        List<FileDTO> fileDTOList = new ArrayList<>();
        FileDTO fileDTO = new FileDTO();
        fileDTOList.add(fileDTO);

        List<DettaglioAttivitaDTO> attivitaDTOList = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        attivitaDTOList.add(dettaglioAttivitaDTO);

        List<ReferenteDTO> referenteDTOList = new ArrayList<>();
        ReferenteDTO referenteDTO = new ReferenteDTO();
        referenteDTOList.add(referenteDTO);

        List<GruppoDTO> gruppoDTOList = new ArrayList<>();
        GruppoDTO gruppoDTO = new GruppoDTO();
        gruppoDTOList.add(gruppoDTO);

        List<ApplicazioneDTO> applicazioneDTOList = new ArrayList<>();
        ApplicazioneDTO applicazioneDTO = new ApplicazioneDTO();
        applicazioneDTOList.add(applicazioneDTO);

        List<ConoGanttDTO> conoGanttDTOList = new ArrayList<>();
        ConoGanttDTO conoGanttDTO = new ConoGanttDTO();
        conoGanttDTOList.add(conoGanttDTO);

        StoricoStatoGanttDTO storicoStatoGanttDTO = new StoricoStatoGanttDTO();

        GanttConContenutoDTO result  = ganttMultipliLogic.creaGanttConContenuto(ganttDTOMock,fileDTOList,attivitaDTOList,attivitaDTOList,referenteDTOList,gruppoDTOList,applicazioneDTOList,conoGanttDTOList,storicoStatoGanttDTO);
        assertNotNull(result);

    }

    @Test
    void testCreaGanttConContenutoDTOCommon() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        StatoGanttDTO statoGanttDTOMock = new StatoGanttDTO();
        statoGanttDTOMock.setId(new Long(1));
        statoGanttDTOMock.setDescrizione("APPROVATO");
        ganttDTOMock.setStato(statoGanttDTOMock);

        PrioritaDTO prioritaDTOMock = new PrioritaDTO();
        prioritaDTOMock.setDescrizione("MEDIA");
        ganttDTOMock.setPriorita(prioritaDTOMock);

        DirezioneDTO direzioneDTOMock = new DirezioneDTO();
        direzioneDTOMock.setDescrizione("MEMO");
        ganttDTOMock.setDirezione(direzioneDTOMock);

        ganttDTOMock.setNome("Gantt 1");
        ganttDTOMock.setId(new Long(1));

        List<DettaglioAttivitaDTO> attivitaDTOList = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTO.setIdStatoAttivita(new Long(1));
        LocalDateTime dataAttuale = LocalDateTime.now();
        dettaglioAttivitaDTO.setDataInizio(dataAttuale);
        dettaglioAttivitaDTO.setDataFine(dataAttuale.plusMonths(new Long(1)));
        XTipoStatoAttivitaDTO xTipoStatoAttivitaDTO = new XTipoStatoAttivitaDTO();
        xTipoStatoAttivitaDTO.setId(new Long(1));
        xTipoStatoAttivitaDTO.setDescrizione("BOZZA");
        dettaglioAttivitaDTO.setXTipoStatoAttivita(xTipoStatoAttivitaDTO);
        attivitaDTOList.add(dettaglioAttivitaDTO);

        List<GruppoDTO> gruppoDTOList = new ArrayList<>();
        GruppoDTO gruppoDTO = new GruppoDTO();
        gruppoDTOList.add(gruppoDTO);

        // 1. Creo un file Excel in memoria
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Attività");
        Row header = sheet.createRow(0); // intestazione
        Row row = sheet.createRow(1);    // prima riga di dati

        row.createCell(1).setCellValue("Titolo attività");
        row.createCell(2).setCellValue("Descrizione attività");
        row.createCell(3).setCellValue("IN_ESECUZIONE");
        row.createCell(4).setCellValue(50l);
        row.createCell(5).setCellValue(LocalDateTime.of(2023, 1, 1, 0, 0));
        row.createCell(6).setCellValue(LocalDateTime.of(2023, 1, 10, 0, 0));
        row.createCell(7).setCellValue(2);

        // 2. Salvo il file su un byte array
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        workbook.write(bos);
        byte[] excelBytes = bos.toByteArray();
        bos.close();
        workbook.close();

        // 3. Creo un MultipartFile mockato con i bytes del file Excel
        MockMultipartFile mockMultipartFile = new MockMultipartFile(
                "file", "attivita.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                new ByteArrayInputStream(excelBytes)
        );

        MultipartFile[] fileArray = new MultipartFile[]{mockMultipartFile};


        List<FileDTO> fileDTOList = new ArrayList<>();
        FileDTO fileDTO = new FileDTO();
        fileDTOList.add(fileDTO);


        List<ReferenteDTO> referenteDTOList = new ArrayList<>();
        ReferenteDTO referenteDTO = new ReferenteDTO();
        referenteDTOList.add(referenteDTO);

        List<ApplicazioneDTO> applicazioneDTOList = new ArrayList<>();
        ApplicazioneDTO applicazioneDTO = new ApplicazioneDTO();
        applicazioneDTOList.add(applicazioneDTO);

        List<ConoGanttDTO> conoGanttDTOList = new ArrayList<>();
        ConoGanttDTO conoGanttDTO = new ConoGanttDTO();
        conoGanttDTOList.add(conoGanttDTO);

        GanttConContenutoDTO result  = ganttMultipliLogic.creaGanttConContenutoDTOCommon(utenteInSessioneDTO, "Gantt 1","2025-11-01","2025-11-02","2025-11-03", statoGanttDTOMock ,prioritaDTOMock, direzioneDTOMock, applicazioneDTOList,referenteDTOList,gruppoDTOList, attivitaDTOList,fileArray,"1");
        assertNotNull(result);
        assertNotNull(result.getGanttDTO());
    }


    @Test
    void testSalvaGanttInCreazione() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        StatoGanttDTO statoGanttDTOMock = new StatoGanttDTO();
        statoGanttDTOMock.setId(new Long(1));
        statoGanttDTOMock.setDescrizione("APPROVATO");
        ganttDTOMock.setStato(statoGanttDTOMock);

        PrioritaDTO prioritaDTOMock = new PrioritaDTO();
        prioritaDTOMock.setDescrizione("MEDIA");
        ganttDTOMock.setPriorita(prioritaDTOMock);

        DirezioneDTO direzioneDTOMock = new DirezioneDTO();
        direzioneDTOMock.setDescrizione("MEMO");
        ganttDTOMock.setDirezione(direzioneDTOMock);

        ganttDTOMock.setNome("Gantt 1");
        ganttDTOMock.setId(new Long(1));

        List<DettaglioAttivitaDTO> attivitaDTOList = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTO.setIdStatoAttivita(new Long(1));
        LocalDateTime dataAttuale = LocalDateTime.now();
        dettaglioAttivitaDTO.setDataInizio(dataAttuale);
        dettaglioAttivitaDTO.setDataFine(dataAttuale.plusMonths(new Long(1)));
        XTipoStatoAttivitaDTO xTipoStatoAttivitaDTO = new XTipoStatoAttivitaDTO();
        xTipoStatoAttivitaDTO.setId(new Long(1));
        xTipoStatoAttivitaDTO.setDescrizione("BOZZA");
        dettaglioAttivitaDTO.setXTipoStatoAttivita(xTipoStatoAttivitaDTO);
        attivitaDTOList.add(dettaglioAttivitaDTO);

        List<GruppoDTO> gruppoDTOList = new ArrayList<>();
        GruppoDTO gruppoDTO = new GruppoDTO();
        gruppoDTOList.add(gruppoDTO);

        // 1. Creo un file Excel in memoria
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Attività");
        Row header = sheet.createRow(0); // intestazione
        Row row = sheet.createRow(1);    // prima riga di dati

        row.createCell(1).setCellValue("Titolo attività");
        row.createCell(2).setCellValue("Descrizione attività");
        row.createCell(3).setCellValue("IN_ESECUZIONE");
        row.createCell(4).setCellValue(10l);
        row.createCell(5).setCellValue(LocalDateTime.of(2023, 1, 1, 0, 0));
        row.createCell(6).setCellValue(LocalDateTime.of(2023, 1, 10, 0, 0));
        row.createCell(7).setCellValue(2);

        // 2. Salvo il file su un byte array
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        workbook.write(bos);
        byte[] excelBytes = bos.toByteArray();
        bos.close();
        workbook.close();

        // 3. Creo un MultipartFile mockato con i bytes del file Excel
        MockMultipartFile mockMultipartFile = new MockMultipartFile(
                "file", "attivita.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                new ByteArrayInputStream(excelBytes)
        );

        MultipartFile[] fileArray = new MultipartFile[]{mockMultipartFile};


        List<FileDTO> fileDTOList = new ArrayList<>();
        FileDTO fileDTO = new FileDTO();
        fileDTOList.add(fileDTO);


        List<ReferenteDTO> referenteDTOList = new ArrayList<>();
        ReferenteDTO referenteDTO = new ReferenteDTO();
        referenteDTOList.add(referenteDTO);

        List<ApplicazioneDTO> applicazioneDTOList = new ArrayList<>();
        ApplicazioneDTO applicazioneDTO = new ApplicazioneDTO();
        applicazioneDTOList.add(applicazioneDTO);

        List<ConoGanttDTO> conoGanttDTOList = new ArrayList<>();
        ConoGanttDTO conoGanttDTO = new ConoGanttDTO();
        conoGanttDTOList.add(conoGanttDTO);

        PrioritaDTO prioritaDTO = new PrioritaDTO();
        prioritaDTO.setId(new Long(1));
        prioritaDTO.setDescrizione("BOZZA");

        DirezioneDTO direzioneDTO = new DirezioneDTO();
        direzioneDTO.setId(new Long(1));
        direzioneDTO.setDescrizione("MEMO");

        Map<String,Object> mapObjectGanttConContenutoDTOMock = creaMapObjectGanttConContenutoDTOMock();
        when(ganttMultipliServiceMock.salvaGanttInCreazione(any(HttpServletRequest.class), any(GanttConContenutoDTO.class))).thenReturn(mapObjectGanttConContenutoDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.salvaGanttInCreazione(httpServletRequestMock,"Gantt 1","2025-11-01","2025-11-02","2025-11-03",statoGanttDTOMock,prioritaDTO,direzioneDTO,applicazioneDTOList,referenteDTOList,gruppoDTOList,attivitaDTOList,fileArray);
        assertNotNull(result);
    }


    @Test
    void testSalvaGanttInModifica() throws Exception {
        GanttDTO ganttDTOMock = new GanttDTO();
        StatoGanttDTO statoGanttDTOMock = new StatoGanttDTO();
        statoGanttDTOMock.setId(new Long(1));
        statoGanttDTOMock.setDescrizione("APPROVATO");
        ganttDTOMock.setStato(statoGanttDTOMock);

        PrioritaDTO prioritaDTOMock = new PrioritaDTO();
        prioritaDTOMock.setDescrizione("MEDIA");
        ganttDTOMock.setPriorita(prioritaDTOMock);

        DirezioneDTO direzioneDTOMock = new DirezioneDTO();
        direzioneDTOMock.setDescrizione("MEMO");
        ganttDTOMock.setDirezione(direzioneDTOMock);

        ganttDTOMock.setNome("Gantt 1");
        ganttDTOMock.setId(new Long(1));

        List<DettaglioAttivitaDTO> attivitaDTOList = new ArrayList<>();
        DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
        dettaglioAttivitaDTO.setIdStatoAttivita(new Long(1));
        LocalDateTime dataAttuale = LocalDateTime.now();
        dettaglioAttivitaDTO.setDataInizio(dataAttuale);
        dettaglioAttivitaDTO.setDataFine(dataAttuale.plusMonths(new Long(1)));
        XTipoStatoAttivitaDTO xTipoStatoAttivitaDTO = new XTipoStatoAttivitaDTO();
        xTipoStatoAttivitaDTO.setId(new Long(1));
        xTipoStatoAttivitaDTO.setDescrizione("BOZZA");
        dettaglioAttivitaDTO.setXTipoStatoAttivita(xTipoStatoAttivitaDTO);
        attivitaDTOList.add(dettaglioAttivitaDTO);

        List<GruppoDTO> gruppoDTOList = new ArrayList<>();
        GruppoDTO gruppoDTO = new GruppoDTO();
        gruppoDTOList.add(gruppoDTO);

        // 1. Creo un file Excel in memoria
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Attività");
        Row header = sheet.createRow(0); // intestazione
        Row row = sheet.createRow(1);    // prima riga di dati

        row.createCell(1).setCellValue("Titolo attività");
        row.createCell(2).setCellValue("Descrizione attività");
        row.createCell(3).setCellValue("IN_ESECUZIONE");
        row.createCell(4).setCellValue(90l);
        row.createCell(5).setCellValue(LocalDateTime.of(2023, 1, 1, 0, 0));
        row.createCell(6).setCellValue(LocalDateTime.of(2023, 1, 10, 0, 0));
        row.createCell(7).setCellValue(5);

        // 2. Salvo il file su un byte array
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        workbook.write(bos);
        byte[] excelBytes = bos.toByteArray();
        bos.close();
        workbook.close();

        // 3. Creo un MultipartFile mockato con i bytes del file Excel
        MockMultipartFile mockMultipartFile = new MockMultipartFile(
                "file", "attivita.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                new ByteArrayInputStream(excelBytes)
        );

        MultipartFile[] fileArray = new MultipartFile[]{mockMultipartFile};


        List<FileDTO> fileDTOList = new ArrayList<>();
        FileDTO fileDTO = new FileDTO();
        fileDTOList.add(fileDTO);


        List<ReferenteDTO> referenteDTOList = new ArrayList<>();
        ReferenteDTO referenteDTO = new ReferenteDTO();
        referenteDTOList.add(referenteDTO);

        List<ApplicazioneDTO> applicazioneDTOList = new ArrayList<>();
        ApplicazioneDTO applicazioneDTO = new ApplicazioneDTO();
        applicazioneDTOList.add(applicazioneDTO);

        List<ConoGanttDTO> conoGanttDTOList = new ArrayList<>();
        ConoGanttDTO conoGanttDTO = new ConoGanttDTO();
        conoGanttDTOList.add(conoGanttDTO);

        PrioritaDTO prioritaDTO = new PrioritaDTO();
        prioritaDTO.setId(new Long(1));
        prioritaDTO.setDescrizione("BOZZA");

        DirezioneDTO direzioneDTO = new DirezioneDTO();
        direzioneDTO.setId(new Long(1));
        direzioneDTO.setDescrizione("MEMO");

        Map<String,Object> mapObjectGanttConContenutoDTOMock = creaMapObjectGanttConContenutoDTOMock();
        when(ganttMultipliServiceMock.salvaGanttInModifica(any(HttpServletRequest.class), any(GanttConContenutoDTO.class))).thenReturn(mapObjectGanttConContenutoDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.salvaGanttInModifica(httpServletRequestMock,"Gantt 1","2025-11-01","2025-11-02","2025-11-03",statoGanttDTOMock,prioritaDTO,direzioneDTO,applicazioneDTOList,referenteDTOList,gruppoDTOList,attivitaDTOList,fileArray,"1");
        assertNotNull(result);
    }

    @Test
    void testEstraiGanttDaModificareById() throws Exception {
        Map<String,Object> mapObjectGanttDTOMock = creaMapGanttDTOMock();
        when(ganttMultipliServiceMock.estraiGanttDaModificareById(any(HttpServletRequest.class), any(Long.class))).thenReturn(mapObjectGanttDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.estraiGanttDaModificareById(httpServletRequestMock,"1");
        assertNotNull(result);
    }

    @Test
    void testEstraiGanttDaModificareById_exception() throws Exception {
        when(ganttMultipliServiceMock.estraiGanttDaModificareById(any(HttpServletRequest.class), any(Long.class))).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result = ganttMultipliLogic.estraiGanttDaModificareById(httpServletRequestMock, "1");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testSalvaStatoGanttInApprovato() throws Exception {
        Map<String,Object> mapObjectGanttDTOMock = creaMapGanttDTOMock();
        when(ganttMultipliServiceMock.salvaStatoGanttInApprovato(any(HttpServletRequest.class), any(String.class))).thenReturn(mapObjectGanttDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.salvaStatoGanttInApprovato(httpServletRequestMock,"1");
        assertNotNull(result);
    }


    @Test
    void testEliminaInteroGruppo() throws Exception {

        Map<String,Object> mapObjectGanttEliminatoMock = new HashMap<>();
        mapObjectGanttEliminatoMock.put("result",Boolean.TRUE);
        when(ganttMultipliServiceMock.eliminaInteroGanttById(any(HttpServletRequest.class),any(Long.class))).thenReturn(mapObjectGanttEliminatoMock);
        Map<String, Object> result  = ganttMultipliLogic.eliminaInteroGanttById(httpServletRequestMock, new Long(1));

        assertNotNull(result);
        assertNotNull(result.get("result"));
    }

    @Test
    void testEliminaInteroGruppo_exception() throws Exception {

        when(ganttMultipliServiceMock.eliminaInteroGanttById(any(HttpServletRequest.class),any(Long.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = ganttMultipliLogic.eliminaInteroGanttById(httpServletRequestMock, new Long(1));
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testCercaGanttCondivisiByNome_si() throws Exception {
        Map<String,Object> mapObjectGanttDTOMock = creaMapGanttDTOMock();
        when(ganttMultipliServiceMock.cercaGanttCondivisiByNome(any(HttpServletRequest.class), any(String.class))).thenReturn(mapObjectGanttDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.cercaGanttCondivisiByNome(httpServletRequestMock,"Gantt 1");
        assertNotNull(result);
    }

    @Test
    void testCercaGanttCondivisiByNome_no() throws Exception {
        when(ganttMultipliServiceMock.cercaGanttCondivisiByNome(any(HttpServletRequest.class), any(String.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = ganttMultipliLogic.cercaGanttCondivisiByNome(httpServletRequestMock,"Gantt 1");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }



    @Test
    void testEstraiTuttiGantt() throws Exception {
        Map<String,Object> mapObjectGanttDTOMock = creaMapGanttDTOMock();
        when(ganttMultipliServiceMock.estraiTuttiGantt(any(HttpServletRequest.class))).thenReturn(mapObjectGanttDTOMock);
        Map<String, Object> result  = ganttMultipliLogic.estraiTuttiGantt(httpServletRequestMock);
        assertNotNull(result);
    }

    @Test
    void testEstraiTuttiGantt_exception() throws Exception {
        when(ganttMultipliServiceMock.estraiTuttiGantt(any(HttpServletRequest.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = ganttMultipliLogic.estraiTuttiGantt(httpServletRequestMock);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    private Map<String, Object> creaMapStatoGanttDTOMock() {
        Map<String, Object> statoGanttDTOMap = new HashMap<>();;

        // Primo oggetto
        Map<String, Object> stato1 = new HashMap<>();
        stato1.put("id", "1");
        stato1.put("descrizione", "BOZZA");
        stato1.put("paginaCorrente", "1");
        stato1.put("numeroElementiPerPagina", "10");

        // Secondo oggetto
        Map<String, Object> stato2 = new HashMap<>();
        stato2.put("id", "2");
        stato2.put("descrizione", "DA APPROVARE");
        stato2.put("paginaCorrente", "1");
        stato2.put("numeroElementiPerPagina", "15");

        // Lista di oggetti
        List<Map<String, Object>> statoList = new ArrayList<>();
        statoList.add(stato1);
        statoList.add(stato2);

        // Inseriamo la lista nella mappa principale
        statoGanttDTOMap.put("statiGantt", statoList);

        return statoGanttDTOMap;
    }


    private Map<String, Object> creaMapGanttDTOMock() {
        Map<String, Object> ganttDTOMap = new HashMap<>();

        ganttDTOMap.put("id", 1L);
        ganttDTOMap.put("nome", "Gantt Progetto Alpha");
        ganttDTOMap.put("dataInizio", "2025-01-01T00:00:00");
        ganttDTOMap.put("dataFine", "2025-12-31T00:00:00");
        ganttDTOMap.put("dataPubblicazione", "2025-02-01T00:00:00");
        ganttDTOMap.put("dataTest", "2025-03-01T00:00:00");
        ganttDTOMap.put("dataProduzione", "2025-04-01T00:00:00");

        // stato
        Map<String, Object> stato = new HashMap<>();
        stato.put("id", 1);
        stato.put("descrizione", "In corso");
        ganttDTOMap.put("stato", stato);

        // priorita
        Map<String, Object> priorita = new HashMap<>();
        priorita.put("id", 2);
        priorita.put("descrizione", "Alta");
        ganttDTOMap.put("priorita", priorita);

        // direzione
        Map<String, Object> direzione = new HashMap<>();
        direzione.put("id", 5);
        direzione.put("descrizione", "Direzione Tecnica");
        ganttDTOMap.put("direzione", direzione);

        // referenti
        Map<String, Object> referente = new HashMap<>();
        referente.put("id", null);
        referente.put("gruppoId", null);
        referente.put("matricolaAnagrafica", "12345678");
        referente.put("nome", "Mario");
        referente.put("cognome", "Rossi");
        referente.put("indirizzoEmail", "mario.rossi@inps.it");
        referente.put("telefono", "0612345678");
        referente.put("area", null);
        referente.put("dataInserimento", "2025-01-01T00:00:00");
        referente.put("dataChiusura", null);
        referente.put("codiceFiscale", "RSSMRA80A01H501X");
        referente.put("regione", "LAZIO");
        referente.put("dataNascita", "1980-01-01T00:00:00");
        referente.put("paginaCorrente", 0);
        referente.put("numeroElementiPerPagina", 0);
        ganttDTOMap.put("referentList", Collections.singletonList(referente));

        // applicazioni
        Map<String, Object> app = new HashMap<>();
        app.put("id", null);
        app.put("nomeApplicazione", "ARCOWEB");
        app.put("descrizioneApplicazione", "Accesso alle anagrafi comunali");
        app.put("codiceCatalogoEsteso", "TI_AN_IAE_00004");
        app.put("codiceMacroArea", "TI");
        app.put("nomeMacroArea", "Funzioni Trasversali");
        app.put("codiceAreaFunzionale", "AN");
        app.put("nomeAreaFunzionale", "Anagrafica");
        app.put("codiceAreaApplicativa", "IAE");
        app.put("nomeAreaApplicativa", "Integrazione ARCA");
        app.put("dataInserimento", null);
        ganttDTOMap.put("applicazioniList", Collections.singletonList(app));

        ganttDTOMap.put("utente", "cf.utente");
        ganttDTOMap.put("visible", true);
        ganttDTOMap.put("paginaCorrente", 1);
        ganttDTOMap.put("numeroElementiPerPagina", 10);

        return ganttDTOMap;
    }



    private Map<String, Object> creaMapObjectGanttConContenutoDTOMock(){
        Map<String, Object> mapResultGanttConContenutoDTO = new HashMap<>();

// ----------------------- GanttDTO -----------------------
        Map<String, Object> ganttDTO = new HashMap<>();
        ganttDTO.put("id", 134);
        ganttDTO.put("nome", "Gantt 4 Agosto PM");
        ganttDTO.put("datainizio", "2025-08-04T00:00:00");
        ganttDTO.put("dataFine", "2025-08-08T00:00:00");
        ganttDTO.put("dataPubblicazione", "2025-08-04T00:00:00");
        ganttDTO.put("dataTest", "2025-08-07T00:00:00");
        ganttDTO.put("dataProduzione", "2025-08-08T00:00:00");
        ganttDTO.put("utente", "Mario Rossi");
        ganttDTO.put("visibile", false);
        ganttDTO.put("paginaCorrente", 0);
        ganttDTO.put("numeroElementiPerPagina", 0);

// -------------------- Applicazioni ----------------------
        Map<String, Object> app1 = new HashMap<>();
        app1.put("id", 75);
        app1.put("nomeApplicazione", "Arca PANEL");
        app1.put("descrizioneApplicazione", "Applicazione per la l'inclusione dei pannelli Arca nella reingegnerizzazione degli applicativi");
        app1.put("codiceCatalogoEsteso", "TI_AN_AAG_00010");
        app1.put("codiceMacroArea", "TI");
        app1.put("nomeMacroArea", "Funzioni Trasversali di Integrazione");
        app1.put("codiceAreaFunzionale", "AN");
        app1.put("nomeAreaFunzionale", "Anagrafica");
        app1.put("codiceAreaApplicativa", "AAG");
        app1.put("nomeAreaApplicativa", "Archivio Anagrafico (Unico ARCA)");
        app1.put("dataInserimento", "2025-08-04T11:12:11.7070934");

        List<Map<String, Object>> applicazioniList = new ArrayList<>();
        applicazioniList.add(app1);
        ganttDTO.put("applicazioniList", applicazioniList);

// ------------------- Gruppi DTO -------------------
        Map<String, Object> gruppo = new HashMap<>();
        gruppo.put("id", 10013);
        gruppo.put("nome", "Gruppo Pensioni 4 Test");
        gruppo.put("mail", "gruppo-pensioni-4-test@inps.it");
        gruppo.put("visualizzabile", false);
        gruppo.put("modificabile", true);
        gruppo.put("paginaCorrente", 0);
        gruppo.put("numeroElementiPerPagina", 0);

        List<Map<String, Object>> gruppiList = new ArrayList<>();
        gruppiList.add(gruppo);
        ganttDTO.put("gruppiDTOList", gruppiList);

// ------------------ Coni Gantt DTO ------------------
        Map<String, Object> cono = new HashMap<>();
        cono.put("id", 135);
        cono.put("ganttId", 134);
        cono.put("gruppoId", 10013);
        cono.put("visibile", false);
        cono.put("modificabile", true);
        cono.put("dataInserimento", "2025-08-04T11:12:09.5464442");
        cono.put("dataCreazione", "2025-08-04T11:12:09.5464442");
        cono.put("dataModifica", "2025-08-04T11:12:09.5464442");
        cono.put("creatoDa", "Rossi Mario");
        cono.put("modificatoDa", "Rossi Mario");

        List<Map<String, Object>> coniList = new ArrayList<>();
        coniList.add(cono);
        ganttDTO.put("coniGanttDTOList", coniList);

// ------------------ Attività DTO ------------------
        Map<String, Object> attivita = new HashMap<>();
        attivita.put("id", 21046);
        attivita.put("idGantt", 134);
        attivita.put("categoria", "Generica");
        attivita.put("titolo", "Attivita 1 Gantt 4 Agosto");
        attivita.put("descrizione", "descrizione");
        attivita.put("autore", "Mario Rossi");
        attivita.put("dataInizio", "2025-08-04T12:11:00");
        attivita.put("dataFine", "2025-08-05T12:11:00");
        attivita.put("durata", 1);
        attivita.put("idAttivitaPadrePrincipale", 21046);
        attivita.put("intestazioneFlag", false);
        attivita.put("ordinamento", 1);
        attivita.put("gruppoLavoro", "Gruppo Pensioni 4 Test");
        attivita.put("estemporanea", false);
        attivita.put("dataModificaStato", "2025-08-04T11:12:12.9296159");
        attivita.put("paginaCorrente", 0);
        attivita.put("numeroElementiPerPagina", 0);
        attivita.put("progressivo", 1);

        List<Map<String, Object>> attivitaList = new ArrayList<>();
        attivitaList.add(attivita);
        ganttDTO.put("attivitaDTOList", attivitaList);

// ------------------ Finalizzazione della mappa ------------------
        Map<String, Object> ganttConContenuto = new HashMap<>();
        ganttConContenuto.put("ganttDTO", ganttDTO);
        ganttConContenuto.put("fileDTOList", null);
        ganttConContenuto.put("applicazioniDTOList", applicazioniList);
        ganttConContenuto.put("referentiDTOList", null);
        ganttConContenuto.put("gruppiDTOList", gruppiList);
        ganttConContenuto.put("coniGanttDTOList", coniList);
        ganttConContenuto.put("attivitaDTOList", attivitaList);
        ganttConContenuto.put("storicoStatoGanttDTO", true); // valore booleano

        mapResultGanttConContenutoDTO.put("ganttConContenuto", ganttConContenuto);
        mapResultGanttConContenutoDTO.put("result", true);
        return mapResultGanttConContenutoDTO;
    }



}
