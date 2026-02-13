package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.GruppoDiLavoroLogic;
import it.inps.activitypaypensfe.general.model.*;
import lombok.var;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.servlet.http.HttpServletRequest;
import java.util.*;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class GruppoDiLavoroControllerTest {

    @InjectMocks
    private GruppoDiLavoroController controller;

    @Mock
    private GruppoDiLavoroLogic gruppoDiLavoroLogic;

    private ObjectMapper objectMapper;

    private HttpServletRequest mockRequest;

    @BeforeEach
    void setUp() throws Exception {
        objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());
        objectMapper.disable(com.fasterxml.jackson.databind.SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);

        // inietta manualmente l'ObjectMapper se non lo fa Spring (via reflection)
        var field = GruppoDiLavoroController.class.getDeclaredField("objectMapper");
        field.setAccessible(true);
        field.set(controller, objectMapper);

        mockRequest = mock(HttpServletRequest.class);
    }


    @Test
    void testEstraiTuttiGruppiDiLavoro() throws ActivityPayPensFEException {
        Map<String, Object> mockResult = new HashMap<>();
        List<String> gruppiListName = new ArrayList<>();
        gruppiListName.add("Gruppo-1");
        gruppiListName.add("Gruppo-2");
        mockResult.put("listaGruppi", gruppiListName);

        when(gruppoDiLavoroLogic.estraiTuttiGruppiDiLavoro(any(HttpServletRequest.class))).thenReturn(mockResult);
        Map<String, Object> result = controller.estraiTuttiGruppiDiLavoro(mockRequest);
        assertNotNull(result);
        assertEquals(2, ((List<?>) result.get("listaGruppi")).size());
    }

    @Test
    void testEstraiGruppiConFiltro() throws ActivityPayPensFEException {
        Map<String, Object> mockResult = new HashMap<>();
        List<String> gruppiListName = new ArrayList<>();
        gruppiListName.add("Gruppo-1");
        mockResult.put("listaGruppi", gruppiListName);

        when(gruppoDiLavoroLogic.estraiGruppiConFiltro(any(HttpServletRequest.class),any(),any(),any(),any(),any())).thenReturn(mockResult);
        Map<String, Object> result = controller.estraiGruppiConFiltro(mockRequest,"Gruppo 1","gruppo-1@inps.it","Paolo Magliocco","1","10");
        assertNotNull(result);
        assertEquals(1, ((List<?>) result.get("listaGruppi")).size());
    }

    @Test
    void testCercaGruppiByGanttId() throws ActivityPayPensFEException {
        Map<String, Object> mockResult = new HashMap<>();
        List<String> gruppiListName = new ArrayList<>();
        gruppiListName.add("Gruppo-2");
        mockResult.put("listaGruppi", gruppiListName);

        when(gruppoDiLavoroLogic.cercaGruppiByGanttId(any(HttpServletRequest.class),any())).thenReturn(mockResult);
        Map<String, Object> result = controller.cercaGruppiByGanttId(mockRequest,"2");
        assertNotNull(result);
        assertEquals(1, ((List<?>) result.get("listaGruppi")).size());
    }


    @Test
    void testEstraiGruppoDaModificareById() throws ActivityPayPensFEException, JsonProcessingException {
        Map<String, Object> mockResult = new HashMap<>();
        List<String> gruppiListName = new ArrayList<>();
        gruppiListName.add("Gruppo-3");
        mockResult.put("listaGruppi", gruppiListName);

        when(gruppoDiLavoroLogic.estraiGruppoDaModificareById(any(HttpServletRequest.class),any())).thenReturn(mockResult);
        Map<String, Object> result = controller.estraiGruppoDaModificareById(mockRequest,"2");
        assertNotNull(result);
        assertEquals(1, ((List<?>) result.get("listaGruppi")).size());
    }

    @Test
    void testEliminaInteroGruppo() throws ActivityPayPensFEException, JsonProcessingException {
        Map<String, Object> mockResult = new HashMap<>();
        mockResult.put("result", "true");

        String strGruppoConContenutoDTO = creaGruppoConContenutoStringMockato();
        when(gruppoDiLavoroLogic.eliminaInteroGruppo(any(HttpServletRequest.class),any())).thenReturn(mockResult);

        Map<String, Object> result = controller.eliminaInteroGruppo(mockRequest,strGruppoConContenutoDTO);
        assertNotNull(result);
        assertEquals("true", result.get("result"));
    }


    @Test
    void testSettaIdGruppoSuGruppoDaModificare() throws ActivityPayPensFEException, JsonProcessingException {
        Map<String, Object> mockResult = new HashMap<>();
        mockResult.put("result", "true");

        GruppoConContenutoDTO gruppoConContenutoDTO = creaGruppoConContenutoMocked();
        GruppoConContenutoDTO result = controller.settaIdGruppoSuGruppoDaModificare("10",gruppoConContenutoDTO);
        assertNotNull(result.getGruppoDTO().getId());
        assertNotNull(result.getComponenteDTOList().get(0).getGruppoId());
        assertNotNull(result.getReferenteDTOList().get(0).getGruppoId());
    }

    @Test
    void testSettaCampiReferenteConTipoReferente() throws ActivityPayPensFEException, JsonProcessingException {
        Map<String, Object> mockResult = new HashMap<>();
        mockResult.put("result", "true");

        Map<String, Object> mapRawReferenti = creaMapRowReferentiConCampiReferenteMocked();
        ReferenteDTO result = controller.settaCampiReferenteConTipoReferente(mapRawReferenti);
        assertNotNull(result.getId());
        assertNotNull(result.getNome());
        assertEquals("Magliocco",result.getCognome());
    }

    @Test
    void testSettaCampiReferenteConTipoPersonalePlusFull() throws ActivityPayPensFEException, JsonProcessingException {
        Map<String, Object> mockResult = new HashMap<>();
        mockResult.put("result", "true");

        Map<String, Object> mapRawReferenti = creaMapRowReferentiConCampiPersonalePlusFullMocked();
        ReferenteDTO result = controller.settaCampiReferenteConTipoPersonalePlusFull(mapRawReferenti);
        assertNotNull(result.getDataNascita());
        assertNotNull(result.getNome());
        assertEquals("Magliocco",result.getCognome());
    }


    @Test
    void testGeneraListaReferentiInModifica_key_codiceFiscale() throws ActivityPayPensFEException, JsonProcessingException {
        String listaReferentiJsonMocked = creaListaReferentiJsonMock("codiceFiscale");
        List<ReferenteDTO> result = controller.generaListaReferentiInModifica(listaReferentiJsonMocked);
        assertNotNull(result.get(0).getNome());
        assertEquals("Paolo",result.get(0).getNome());
    }

    @Test
    void testGeneraListaReferentiInModifica_key_codFis() throws ActivityPayPensFEException, JsonProcessingException {
        String listaReferentiJsonMocked = creaListaReferentiJsonMock("codFis");
        List<ReferenteDTO> result = controller.generaListaReferentiInModifica(listaReferentiJsonMocked);
        assertNotNull(result.get(0).getNome());
        assertEquals("Maltese",result.get(0).getCognome());
    }


    @Test
    void testSettaCampiDiComponenteConTipoPersonalePlusFull() throws ActivityPayPensFEException, JsonProcessingException {
        Map<String, Object> mapRawReferenti = creaMapRowComponentiConCampiPersonalePlusFullMocked();
        ComponenteDTO result = controller.settaCampiDiComponenteConTipoPersonalePlusFull(mapRawReferenti);
        assertNotNull(result.getNome());
        assertEquals("Abate",result.getCognome());
    }

    @Test
    void testSettaCampiDiComponenteConTipoComponente() throws ActivityPayPensFEException, JsonProcessingException {
        Map<String, Object> mapRawReferenti = creaMapRowComponentiConCampiComponenteMocked();
        ComponenteDTO result = controller.settaCampiDiComponenteConTipoComponente(mapRawReferenti);
        assertNotNull(result.getRegione());
        assertEquals("ONABTECU67D09A476N",result.getCodiceFiscale());
    }


    @Test
    void testGeneraListaComponentiInCreazione() throws Exception {
        String componentiJsonMocked = creaListaComponentiJsonMockPerSalvaGruppo("codFis","matrAnag", "dataNasc");
        List<ComponenteDTO> result = controller.generaListaComponentiInCreazione(componentiJsonMocked);
        assertNotNull(result.get(0).getNome());
        assertEquals("STRANO",result.get(0).getCognome());
    }


    @Test
    void testGeneraListaComponentiInModifica_con_campo_codFis() throws Exception {
        String componentiJsonMocked = creaListaComponentiJsonMockPerSalvaGruppo("codFis", "matrAnag", "dataNasc");
        List<ComponenteDTO> result = controller.generaListaComponentiInModifica(componentiJsonMocked);
        assertNotNull(result.get(0));
    }

    @Test
    void testGeneraListaComponentiInModifica_con_campo_codiceFiscale() throws Exception {
        String componentiJsonMocked = creaListaComponentiJsonMockPerSalvaGruppo("codiceFiscale","matricolaAnagrafica","dataNascita");
        List<ComponenteDTO> result = controller.generaListaComponentiInModifica(componentiJsonMocked);
        assertNotNull(result.get(0).getNome());
    }


    @Test
    void testGeneraListaReferentiInCreazione() throws Exception {
        String referentiJsonMocked = creaListaReferentiJsonMockPerSalvaGruppo();
        List<ReferenteDTO> result = controller.generaListaReferentiInCreazione(referentiJsonMocked);
        assertNotNull(result.get(0).getNome());
        assertEquals("FUOCO",result.get(0).getCognome());
    }

    @Test
    void testGeneraGruppoDTO() throws Exception {
        GruppoDTO result = controller.generaGruppoDTO("gruppo 1 Inps","gruppo1@inps.it");
        assertNotNull(result);
        assertEquals("gruppo 1 Inps",result.getNome());
    }


    @Test
    void testConvertiInputInGruppoConContenutoDTO_in_creazione() throws Exception {
        String componentiJsonMocked = creaListaComponentiJsonMockPerSalvaGruppo("codFis","matrAnag", "dataNasc");
        String referentiJsonMocked = creaListaReferentiJsonMockPerSalvaGruppo();
        GruppoConContenutoDTO result = controller.convertiInputInGruppoConContenutoDTO("gruppo 1 Inps","gruppo1@inps.it",componentiJsonMocked,referentiJsonMocked,"In Creazione");
        assertNotNull(result);
        assertEquals("gruppo 1 Inps",result.getGruppoDTO().getNome());
    }

    @Test
    void testConvertiInputInGruppoConContenutoDTO_in_modifica() throws Exception {
        String componentiJsonMocked = creaListaComponentiJsonMockPerSalvaGruppo("codFis","matrAnag", "dataNasc");
        String referentiJsonMocked = creaListaReferentiJsonMockPerSalvaGruppo();
        GruppoConContenutoDTO result = controller.convertiInputInGruppoConContenutoDTO("gruppo 1 Inps","gruppo1@inps.it",componentiJsonMocked,referentiJsonMocked,"In Modifica");
        assertNotNull(result);
        assertEquals("gruppo 1 Inps",result.getGruppoDTO().getNome());
    }

    @Test
    void testSalvaGruppoInCreazione() throws Exception {
        String componentiJsonMocked = creaListaComponentiJsonMockPerSalvaGruppo("codFis","matrAnag", "dataNasc");
        String referentiJsonMocked = creaListaReferentiJsonMockPerSalvaGruppo();
        Map<String, Object> mapObjectPerGruppoConContenutoDTOMock = creaMapObjectPerGruppoConContenutoDTOMock();
        when(gruppoDiLavoroLogic.salvaGruppoInCreazione(any(HttpServletRequest.class),any(GruppoConContenutoDTO.class))).thenReturn(mapObjectPerGruppoConContenutoDTOMock);
        Map<String, Object> result = controller.salvaGruppoInCreazione(mockRequest,"gruppo 1 Inps", "gruppo1@inps.it",componentiJsonMocked,referentiJsonMocked);
        assertNotNull(result);
        assertNotNull(result.get("gruppoDTO"));
    }

    @Test
    void testSalvaGruppoInModifica() throws Exception {
        String componentiJsonMocked = creaListaComponentiJsonMockPerSalvaGruppo("codFis","matrAnag", "dataNasc");
        String referentiJsonMocked = creaListaReferentiJsonMockPerSalvaGruppo();
        Map<String, Object> mapObjectPerGruppoConContenutoDTOMock = creaMapObjectPerGruppoConContenutoDTOMock();
        when(gruppoDiLavoroLogic.salvaGruppoInModifica(any(HttpServletRequest.class),any(GruppoConContenutoDTO.class))).thenReturn(mapObjectPerGruppoConContenutoDTOMock);
        Map<String, Object> result = controller.salvaGruppoInModifica(mockRequest,"1","gruppo 1 Inps", "gruppo1@inps.it",componentiJsonMocked,referentiJsonMocked);
        assertNotNull(result);
        assertNotNull(result.get("gruppoDTO"));
    }

    private Map<String, Object> creaMapObjectPerGruppoConContenutoDTOMock() {
        Map<String, Object> mappa = new HashMap<>();

        // gruppoDTO
        Map<String, Object> gruppoDTO = new HashMap<>();
        gruppoDTO.put("id", null);
        gruppoDTO.put("nome", "Gruppo 5 Inps Test");
        gruppoDTO.put("mail", "gruppo-5@inps.it");
        gruppoDTO.put("visualizzabile", null);
        gruppoDTO.put("modificabile", null);
        gruppoDTO.put("paginaCorrente", 0);
        gruppoDTO.put("numeroElementiPerPagina", 0);
        mappa.put("gruppoDTO", gruppoDTO);

        // referenteDTOList
        Map<String, Object> referente = new HashMap<>();
        referente.put("id", null);
        referente.put("gruppoId", null);
        referente.put("matricolaAnagrafica", "28828000");
        referente.put("nome", "ALESSANDRA");
        referente.put("cognome", "CATTANEO");
        referente.put("indirizzoEmail", "alessandra.cattaneo@inps.it");
        referente.put("telefono", "071508781");
        referente.put("area", null);
        referente.put("dataInserimento", "2017-11-01T00:00:00");
        referente.put("dataChiusura", null);
        referente.put("codiceFiscale", "CTTLSN71L65G388Z");
        referente.put("regione", "MARCHE");
        referente.put("dataNascita", "2017-11-01T00:00:00");
        referente.put("paginaCorrente", 0);
        referente.put("numeroElementiPerPagina", 0);
        mappa.put("referenteDTOList", Collections.singletonList(referente));

// componenteDTOList
        Map<String, Object> componente = new HashMap<>();
        componente.put("id", null);
        componente.put("gruppoId", null);
        componente.put("matricolaAnagrafica", "04866000");
        componente.put("nome", "MARIA");
        componente.put("cognome", "STRANO");
        componente.put("idmRuolo", null);
        componente.put("indirizzoEmail", null);
        componente.put("telefono", null);
        componente.put("codiceFiscale", "STRMRA55A43C351Z");
        componente.put("regione", "SICILIA");
        componente.put("dataNascita", Arrays.asList(1955, 1, 3, 0, 0));
        mappa.put("componenteDTOList", Collections.singletonList(componente));

        // altri campi null
        mappa.put("ganttDTOList", null);
        mappa.put("attivitaDTOList", null);
        return mappa;
    }


    private String creaListaReferentiJsonMockPerSalvaGruppo() {
        String referentiJsonMock = "[\n" +
                "   {\n" +
                "      \"matrAnag\":\"82570000\",\n" +
                "      \"cognome\":\"FUOCO \",\n" +
                "      \"nome\":\"LUCIA\",\n" +
                "      \"codiceSap\":\"210000\",\n" +
                "      \"sedeAttuale\":\"210000\",\n" +
                "      \"dataCess\":\"2017-11-01T00:00:00\",\n" +
                "      \"codFis\":\"FCULCU72A53D086W\",\n" +
                "      \"dataPass\":null,\n" +
                "      \"regAttuale\":\"19\",\n" +
                "      \"regione\":\"LOMBARDIA\",\n" +
                "      \"telUfficio\":null,\n" +
                "      \"email\":null,\n" +
                "      \"dataNasc\":\"1972-01-13T00:00:00\",\n" +
                "      \"codAtt\":null,\n" +
                "      \"desQualb\":\"AREA C / C2 \",\n" +
                "      \"codiceQual\":\"C/C2 \",\n" +
                "      \"decQual\":\"2003-11-01T00:00:00\",\n" +
                "      \"profilo\":\"LA\",\n" +
                "      \"decProf\":\"2003-11-01T00:00:00\",\n" +
                "      \"descProgb\":\"C2/AMMIN. \",\n" +
                "      \"dataSs\":\"1984-03-15T00:00:00\",\n" +
                "      \"sap\":null,\n" +
                "      \"codDecreto\":null,\n" +
                "      \"descrDecreto\":null,\n" +
                "      \"codAnnot\":null,\n" +
                "      \"descrAnnotb\":null,\n" +
                "      \"profilo4\":\"LA  \",\n" +
                "      \"descProgb4\":\"C2/AMMIN. \"\n" +
                "   }\n" +
                "]";
        return referentiJsonMock;
    }


/*    @Test
    void testGeneraListaComponentiInModifica_key_codiceFiscale() throws ActivityPayPensFEException, JsonProcessingException {
        String componentiJsonMocked = creaListaComponentiJsonMock("codiceFiscale");
        List<ComponenteDTO> result = controller.generaListaComponentiInModifica(componentiJsonMocked);
        assertNotNull(result.get(0).getNome());
        assertEquals("BADALASSI",result.get(0).getCognome());
    }


    @Test
   void testGeneraListaComponentiInModifica_key_codFis() throws ActivityPayPensFEException, JsonProcessingException {
        String componentiJsonMocked = creaListaComponentiJsonMock("codFis");
        List<ComponenteDTO> result = controller.generaListaComponentiInModifica(componentiJsonMocked);
        assertNotNull(result.get(0).getNome());
        assertEquals("TOSCANA",result.get(0).getRegione());
    } */


    private String creaListaComponentiJsonMockPerSalvaGruppo(String keyFiscalCode, String keyRegistryNumber, String keyDateOfBirth) {
        String componentiJsonMock = "[\n" +
                "   {\n" +
                "      \"" + keyRegistryNumber + "\":\"04866000\",\n" +
                "      \"cognome\":\"STRANO \",\n" +
                "      \"nome\":\"MARIA\",\n" +
                "      \"codiceSap\":\"210000\",\n" +
                "      \"sedeAttuale\":\"210000\",\n" +
                "      \"dataCess\":\"2017-11-01T00:00:00\",\n" +
                "      \"" + keyFiscalCode + "\":\"STRMRA55A43C351Z\",\n" +
                "      \"dataPass\":null,\n" +
                "      \"regAttuale\":\"19\",\n" +
                "      \"regione\":\"SICILIA\",\n" +
                "      \"telUfficio\":null,\n" +
                "      \"email\":null,\n" +
                "      \"" + keyDateOfBirth + "\":\"1955-01-03T00:00:00\",\n" +
                "      \"codAtt\":null,\n" +
                "      \"desQualb\":\"AREA C / C2 \",\n" +
                "      \"codiceQual\":\"C/C2 \",\n" +
                "      \"decQual\":\"2003-11-01T00:00:00\",\n" +
                "      \"profilo\":\"LA\",\n" +
                "      \"decProf\":\"2003-11-01T00:00:00\",\n" +
                "      \"descProgb\":\"C2/AMMIN. \",\n" +
                "      \"dataSs\":\"1984-03-15T00:00:00\",\n" +
                "      \"sap\":null,\n" +
                "      \"codDecreto\":null,\n" +
                "      \"descrDecreto\":null,\n" +
                "      \"codAnnot\":null,\n" +
                "      \"descrAnnotb\":null,\n" +
                "      \"profilo4\":\"LA  \",\n" +
                "      \"descProgb4\":\"C2/AMMIN. \"\n" +
                "   }\n" +
                "]";
        return componentiJsonMock;
    }

    private String creaListaComponentiJsonMock(String keyCodiceFiscale) {
        String componentiJson = "[{\"id\":10019," +
                "\"gruppoId\":10013," +
                "\"matricolaAnagrafica\":\"04773000\"," +
                "\"nome\":\"MAURO\"," +
                "\"cognome\":\"BADALASSI\"," +
                "\"idmRuolo\":null," +
                "\"indirizzoEmail\":null," +
                "\"telefono\":null," +
                "\"" + keyCodiceFiscale + "\":\"BDLMRA45S25G702S\"," +
                "\"regione\":\"TOSCANA\"," +
                "\"dataNascita\":\"1945-11-25T00:00:00\"}," +
                "{\"id\":10020," +
                "\"gruppoId\":10013," +
                "\"matricolaAnagrafica\":\"00000506\"," +
                "\"nome\":\"AMELIA\"," +
                "\"cognome\":\"CALABRESE\"," +
                "\"idmRuolo\":null," +
                "\"indirizzoEmail\":null," +
                "\"telefono\":null," +
                "\"codiceFiscale\":\"CLBMLA77L46A662B\"," +
                "\"regione\":\"DIREZIONE GENERALE\"," +
                "\"dataNascita\":\"1977-07-06T00:00:00\"}];";
        return componentiJson;
    }

    private Map<String, Object> creaMapRowComponentiConCampiComponenteMocked() {
        Map<String, Object> mapRaw = new HashMap<>();
        mapRaw.put("id","5");
        mapRaw.put("nome","Ornella");
        mapRaw.put("cognome","Abate");
        mapRaw.put("regione","Emilia Romagna");
        mapRaw.put("telefono","045678342");
        mapRaw.put("indirizzoEmail","ornella.abate@inps.it");
        mapRaw.put("matricolaAnagrafica","MA231541");
        mapRaw.put("codiceFiscale","ONABTECU67D09A476N");
        mapRaw.put("dataNascita","1967-06-11T00:00:00");

        return mapRaw;
    }

    private Map<String, Object> creaMapRowComponentiConCampiPersonalePlusFullMocked() {
        Map<String, Object> mapRaw = new HashMap<>();
        mapRaw.put("nome","Ornella");
        mapRaw.put("cognome","Abate");
        mapRaw.put("regione","Emilia Romagna");
        mapRaw.put("telUfficio","045678342");
        mapRaw.put("email","ornella.abate@inps.it");
        mapRaw.put("matrAnag","MA231541");
        mapRaw.put("codFis","ONABTECU67D09A476N");
        mapRaw.put("dataNasc","1967-06-11T00:00:00");

        return mapRaw;
    }


    private String creaListaReferentiJsonMock(String keyCodiceFiscale) {
        String referentiJson = "[{\"id\":1," +
                "\"nome\":\"Paolo\"," +
                "\"cognome\":\"Maltese\"," +
                "\"" + keyCodiceFiscale + "\":\"PLOMLTAP10WS165T\"," +
                "\"indirizzoEmail\":\"paolo@inps.it\"}]";
        return referentiJson;
    }


    private Map<String, Object> creaMapRowReferentiConCampiPersonalePlusFullMocked() {
        Map<String, Object> mapRaw = new HashMap<>();
        mapRaw.put("nome","Paolo");
        mapRaw.put("cognome","Magliocco");
        mapRaw.put("regione","Sicilia");
        mapRaw.put("telUfficio","3409832101");
        mapRaw.put("email","paolo.magliocco@inps.it");
        mapRaw.put("matrAnag","M000001");
        mapRaw.put("codFis","MGLPLA89R09A324V");
        mapRaw.put("dataNasc","1989-09-10T00:00:00");
        mapRaw.put("dataSs","1989-09-10T00:00:00");
        mapRaw.put("dataCess","1989-09-10T00:00:00");

        return mapRaw;
    }


    private Map<String, Object> creaMapRowReferentiConCampiReferenteMocked() {
        Map<String, Object> mapRaw = new HashMap<>();
        mapRaw.put("id","10");
        mapRaw.put("nome","Paolo");
        mapRaw.put("cognome","Magliocco");
        mapRaw.put("regione","Sicilia");
        mapRaw.put("telefono","3409832101");
        mapRaw.put("indirizzoEmail","paolo.magliocco@inps.it");
        mapRaw.put("matricolaAnagrafica","M000001");
        mapRaw.put("codiceFiscale","MGLPLA89R09A324V");
        mapRaw.put("dataNascita","2025-06-11T00:00:00");

        return mapRaw;
    }


    private GruppoConContenutoDTO creaGruppoConContenutoMocked() {
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        GruppoDTO gruppoDTO = new GruppoDTO();
        gruppoConContenutoDTO.setGruppoDTO(gruppoDTO);

        List<ComponenteDTO> componenteDTOList = new ArrayList<>();
        componenteDTOList.add(new ComponenteDTO());
        gruppoConContenutoDTO.setComponenteDTOList(componenteDTOList);

        List<ReferenteDTO> referenteDTOList = new ArrayList<>();
        referenteDTOList.add(new ReferenteDTO());
        gruppoConContenutoDTO.setReferenteDTOList(referenteDTOList);

        return gruppoConContenutoDTO;
    }

    private String creaGruppoConContenutoStringMockato() {
        String strGruppoConContenuto = "{\"gruppoDTO\":{\"id\":10011," +
                "\"nome\":\"Gruppo Pensioni 3 Test\"," +
                "\"mail\":\"gruppo-pensioni-3@inps.it\"," +
                "\"visualizzabile\":null," +
                "\"modificabile\":null," +
                "\"paginaCorrente\":0," +
                "\"numeroElementiPerPagina\":0}," +
                "\"referenteDTOList\":" +
                "[{\"id\":10039," +
                "\"gruppoId\":10011," +
                "\"matricolaAnagrafica\":\"82570000\"," +
                "\"nome\":\"LUCIA\"," +
                "\"cognome\":\"FUOCO\"," +
                "\"indirizzoEmail\":\"lucia.fuoco@inps.it\"," +
                "\"telefono\":\"0285621204\"," +
                "\"area\":null," +
                "\"dataInserimento\":\"2001-12-17T00:00:00\"," +
                "\"dataChiusura\":null," +
                "\"codiceFiscale\":null," +
                "\"regione\":null," +
                "\"dataNascita\":null," +
                "\"paginaCorrente\":0," +
                "\"numeroElementiPerPagina\":0}]," +
                "\"ganttDTOList\":null," +
                "\"componenteDTOList\":[{\"id\":10016," +
                "\"gruppoId\":10011," +
                "\"matricolaAnagrafica\":\"00000120\"," +
                "\"nome\":\"ORNELLA\"," +
                "\"cognome\":\"ABATE\"," +
                "\"idmRuolo\":null," +
                "\"indirizzoEmail\":null," +
                "\"telefono\":null," +
                "\"codiceFiscale\":null," +
                "\"regione\":null," +
                "\"dataNascita\":null}]," +
                "\"attivitaDTOList\":null}";

        return strGruppoConContenuto;
    }



}
