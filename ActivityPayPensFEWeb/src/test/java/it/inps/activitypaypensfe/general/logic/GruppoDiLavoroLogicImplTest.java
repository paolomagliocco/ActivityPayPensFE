package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.*;
import it.inps.activitypaypensfe.general.service.GruppoDiLavoroService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;

import javax.servlet.http.HttpServletRequest;
import java.util.*;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
class GruppoDiLavoroLogicImplTest {

    @InjectMocks
    private GruppoDiLavoroLogicImpl gruppoDiLavoroLogicImpl;

    @Mock
    private GruppoDiLavoroService gruppoDiLavoroServiceMock;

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
    void testEstraiTuttiGruppiDiLavoro() throws Exception {

        Map<String,Object> mapGruppiDiLavoroMock = creaMapObjectPerGruppiConContenutoDTOMock();
        when(gruppoDiLavoroServiceMock.estraiTuttiGruppiDiLavoro(any(HttpServletRequest.class))).thenReturn(mapGruppiDiLavoroMock);
        Map<String, Object> result  = gruppoDiLavoroLogicImpl.estraiTuttiGruppiDiLavoro(httpServletRequestMock);

        assertNotNull(result);
        assertNotNull(result.get("gruppoConContenutoDTOList"));
    }

    @Test
    void testEstraiTuttiGruppiDiLavoro_exception() throws Exception {

        when(gruppoDiLavoroServiceMock.estraiTuttiGruppiDiLavoro(any(HttpServletRequest.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = gruppoDiLavoroLogicImpl.estraiTuttiGruppiDiLavoro(httpServletRequestMock);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testCercaGruppiByGanttId() throws Exception {

        Map<String,Object> mapGruppoDiLavoroMock = creaMapObjectPerGruppoConContenutoDTOMock();
        when(gruppoDiLavoroServiceMock.cercaGruppiByGanttId(any(HttpServletRequest.class),any(Long.class))).thenReturn(mapGruppoDiLavoroMock);
        Map<String, Object> result  = gruppoDiLavoroLogicImpl.cercaGruppiByGanttId(httpServletRequestMock, new Long(1));

        assertNotNull(result);
        assertNotNull(result.get("gruppoConContenutoDTOList"));
    }

    @Test
    void testCercaGruppiByGanttId_exception() throws Exception {

        when(gruppoDiLavoroServiceMock.cercaGruppiByGanttId(any(HttpServletRequest.class),any(Long.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = gruppoDiLavoroLogicImpl.cercaGruppiByGanttId(httpServletRequestMock, new Long(1));
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testEstraiGruppiConFiltro() throws Exception {

        Map<String,Object> mapGruppiDiLavoroMock = creaMapObjectPerGruppiConContenutoDTOMock();
        when(gruppoDiLavoroServiceMock.estraiGruppiConFiltro(any(HttpServletRequest.class),any(GruppoConContenutoDTO.class))).thenReturn(mapGruppiDiLavoroMock);
        Map<String, Object> result  = gruppoDiLavoroLogicImpl.estraiGruppiConFiltro(httpServletRequestMock, "Gruppo-1 Inps","gruppo-1@inps.it","Lucia Fuoco","1","10");

        assertNotNull(result);
        assertNotNull(result.get("gruppoConContenutoDTOList"));
    }

    @Test
    void testEstraiGruppiConFiltro_exception() throws Exception {

        when(gruppoDiLavoroServiceMock.estraiGruppiConFiltro(any(HttpServletRequest.class),any(GruppoConContenutoDTO.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = gruppoDiLavoroLogicImpl.estraiGruppiConFiltro(httpServletRequestMock, "Gruppo-1 Inps","gruppo-1@inps.it","Lucia Fuoco","1","10");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testSalvaGruppoInCreazione() throws Exception {
        GruppoConContenutoDTO gruppoConContenutoDTOMock = creaGruppoConContenutoMocked();
        Map<String,Object> mapGruppoDiLavoroMock = creaMapObjectPerGruppoConContenutoDTOMock();
        when(gruppoDiLavoroServiceMock.salvaGruppoInCreazione(any(HttpServletRequest.class),any(GruppoConContenutoDTO.class))).thenReturn(mapGruppoDiLavoroMock);
        Map<String, Object> result  = gruppoDiLavoroLogicImpl.salvaGruppoInCreazione(httpServletRequestMock, gruppoConContenutoDTOMock);

        assertNotNull(result);
        assertNotNull(result.get("gruppoConContenutoDTOList"));
    }


    @Test
    void testEstraiGruppoDaModificareById() throws Exception {

        Map<String,Object> mapGruppoDiLavoroMock = creaMapObjectPerGruppoConContenutoDTOMock();
        when(gruppoDiLavoroServiceMock.estraiGruppoDaModificareById(any(HttpServletRequest.class),any(Long.class))).thenReturn(mapGruppoDiLavoroMock);
        Map<String, Object> result  = gruppoDiLavoroLogicImpl.estraiGruppoDaModificareById(httpServletRequestMock, "1");

        assertNotNull(result);
        assertNotNull(result.get("gruppoConContenutoDTOList"));
    }

    @Test
    void testEstraiGruppoDaModificareById_exception() throws Exception {

        when(gruppoDiLavoroServiceMock.estraiGruppoDaModificareById(any(HttpServletRequest.class),any(Long.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = gruppoDiLavoroLogicImpl.estraiGruppoDaModificareById(httpServletRequestMock, "1");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testSalvaGruppoInModifica() throws Exception {
        GruppoConContenutoDTO gruppoConContenutoDTOMock = creaGruppoConContenutoMocked();
        Map<String,Object> mapGruppoDiLavoroMock = creaMapObjectPerGruppoConContenutoDTOMock();
        when(gruppoDiLavoroServiceMock.salvaGruppoInModifica(any(HttpServletRequest.class),any(GruppoConContenutoDTO.class))).thenReturn(mapGruppoDiLavoroMock);
        Map<String, Object> result  = gruppoDiLavoroLogicImpl.salvaGruppoInModifica(httpServletRequestMock, gruppoConContenutoDTOMock);

        assertNotNull(result);
        assertNotNull(result.get("gruppoConContenutoDTOList"));
    }


    @Test
    void testEliminaInteroGruppo() throws Exception {
        GruppoConContenutoDTO gruppoConContenutoDTOMock = creaGruppoConContenutoMocked();
        Map<String,Object> mapObjectGruppoEliminatoMock = new HashMap<>();
        mapObjectGruppoEliminatoMock.put("result",Boolean.TRUE);
        when(gruppoDiLavoroServiceMock.eliminaInteroGruppo(any(HttpServletRequest.class),any(GruppoConContenutoDTO.class))).thenReturn(mapObjectGruppoEliminatoMock);
        Map<String, Object> result  = gruppoDiLavoroLogicImpl.eliminaInteroGruppo(httpServletRequestMock, gruppoConContenutoDTOMock);

        assertNotNull(result);
        assertNotNull(result.get("result"));
    }

    @Test
    void testEliminaInteroGruppo_exception() throws Exception {
        GruppoConContenutoDTO gruppoConContenutoDTOMock = creaGruppoConContenutoMocked();
        when(gruppoDiLavoroServiceMock.eliminaInteroGruppo(any(HttpServletRequest.class),any(GruppoConContenutoDTO.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = gruppoDiLavoroLogicImpl.eliminaInteroGruppo(httpServletRequestMock, gruppoConContenutoDTOMock);
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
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

    private Map<String, Object> creaMapObjectPerGruppoConContenutoDTOMock() {
        Map<String, Object> mappa = new HashMap<>();
        Map<String, Object> singoloGruppoConContenuto = new HashMap<>();
        List<Map<String, Object>> gruppoConContenutoDTOList = new ArrayList<>();

        // gruppoDTO
        Map<String, Object> gruppoDTO = new HashMap<>();
        gruppoDTO.put("id", "1");
        gruppoDTO.put("nome", "Gruppo 1 Inps Test");
        gruppoDTO.put("mail", "gruppo-1@inps.it");
        gruppoDTO.put("visualizzabile", true);
        gruppoDTO.put("modificabile", false);
        gruppoDTO.put("paginaCorrente", 0);
        gruppoDTO.put("numeroElementiPerPagina", 0);
        singoloGruppoConContenuto.put("gruppoDTO", gruppoDTO);

        // referenteDTOList
        Map<String, Object> referente = new HashMap<>();
        referente.put("id", null);
        referente.put("gruppoId", null);
        referente.put("matricolaAnagrafica", "2882800");
        referente.put("nome", "LUCIA");
        referente.put("cognome", "FUOCO");
        referente.put("indirizzoEmail", "lucia.fuoco@inps.it");
        referente.put("telefono", "07150878");
        referente.put("area", null);
        referente.put("dataInserimento", "2017-11-01T00:00:00");
        referente.put("dataChiusura", null);
        referente.put("codiceFiscale", "CF1234567");
        referente.put("regione", "MARCHE");
        referente.put("dataNascita", "1971-07-25T00:00:00");
        referente.put("paginaCorrente", 0);
        referente.put("numeroElementiPerPagina", 0);
        singoloGruppoConContenuto.put("referenteDTOList", Collections.singletonList(referente));
        singoloGruppoConContenuto.put("ganttDTOList", null);
        singoloGruppoConContenuto.put("attivitaDTOList", null);

        gruppoConContenutoDTOList.add(singoloGruppoConContenuto);
        mappa.put("gruppiConContenutoTotaliCount", gruppoConContenutoDTOList.size());
        mappa.put("gruppoConContenutoDTOList", gruppoConContenutoDTOList);
        return mappa;
    }


    private Map<String, Object> creaMapObjectPerGruppiConContenutoDTOMock() {
        Map<String, Object> mappa = new HashMap<>();
        List<Map<String, Object>> gruppoConContenutoDTOList = new ArrayList<>();

        for (int i = 1; i <= 2; i++) { // Inserisco 2 oggetti mock
            Map<String, Object> singoloGruppoConContenuto = new HashMap<>();

            // gruppoDTO
            Map<String, Object> gruppoDTO = new HashMap<>();
            gruppoDTO.put("id", i);
            gruppoDTO.put("nome", "Gruppo " + i + " Inps Test");
            gruppoDTO.put("mail", "gruppo-" + i + "@inps.it");
            gruppoDTO.put("visualizzabile", true);
            gruppoDTO.put("modificabile", false);
            gruppoDTO.put("paginaCorrente", 0);
            gruppoDTO.put("numeroElementiPerPagina", 0);
            singoloGruppoConContenuto.put("gruppoDTO", gruppoDTO);

            // referenteDTOList
            Map<String, Object> referente = new HashMap<>();
            referente.put("id", null);
            referente.put("gruppoId", null);
            referente.put("matricolaAnagrafica", "2882800" + i);
            referente.put("nome", "LUCIA" + i);
            referente.put("cognome", "FUOCO" + i);
            referente.put("indirizzoEmail", "lucia.fuoco@inps.it");
            referente.put("telefono", "07150878" + i);
            referente.put("area", null);
            referente.put("dataInserimento", "2017-11-01T00:00:00");
            referente.put("dataChiusura", null);
            referente.put("codiceFiscale", "CF1234567" + i);
            referente.put("regione", "MARCHE");
            referente.put("dataNascita", "1971-07-25T00:00:00");
            referente.put("paginaCorrente", 0);
            referente.put("numeroElementiPerPagina", 0);
            singoloGruppoConContenuto.put("referenteDTOList", Collections.singletonList(referente));

            // componenteDTOList
            Map<String, Object> componente = new HashMap<>();
            componente.put("id", null);
            componente.put("gruppoId", null);
            componente.put("matricolaAnagrafica", "0486600" + i);
            componente.put("nome", "ORNELLA" + i);
            componente.put("cognome", "ABATE" + i);
            componente.put("idmRuolo", null);
            componente.put("indirizzoEmail", "ornella.abate@inps.it");
            componente.put("telefono", null);
            componente.put("codiceFiscale", "STRMRA55A43C35" + i + "Z");
            componente.put("regione", "SICILIA");
            componente.put("dataNascita", Arrays.asList(1955, 1, 3, 0, 0));
            singoloGruppoConContenuto.put("componenteDTOList", Collections.singletonList(componente));

            // altri campi null
            singoloGruppoConContenuto.put("ganttDTOList", null);
            singoloGruppoConContenuto.put("attivitaDTOList", null);

            gruppoConContenutoDTOList.add(singoloGruppoConContenuto);
        }

        mappa.put("gruppiConContenutoTotaliCount", gruppoConContenutoDTOList.size());
        mappa.put("gruppoConContenutoDTOList", gruppoConContenutoDTOList);

        return mappa;
    }




}
