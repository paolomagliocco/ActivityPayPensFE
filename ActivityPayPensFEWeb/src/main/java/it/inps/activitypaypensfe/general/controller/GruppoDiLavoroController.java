package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.GruppoDiLavoroLogic;
import it.inps.activitypaypensfe.general.model.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static org.apache.commons.collections4.MapUtils.getString;

@RestController
@RequestMapping("/gruppoDiLavoro")
public class GruppoDiLavoroController {

    @Autowired
    private GruppoDiLavoroLogic gruppoDiLavoroLogic;

    @Autowired
    private ObjectMapper objectMapper;

    @PostMapping(value = "/estraiTuttiGruppiDiLavoro")
    public Map<String, Object> estraiTuttiGruppiDiLavoro(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.gruppoDiLavoroLogic.estraiTuttiGruppiDiLavoro(request);
    }

    @PostMapping(value = "/estraiGruppiConFiltro")
    public Map<String, Object> estraiGruppiConFiltro(HttpServletRequest request,
                                                     @RequestParam(value = "nomeGruppo", required = false) String nomeGruppo,
                                                     @RequestParam(value = "emailGruppo", required = false) String emailGruppo,
                                                     @RequestParam(value = "referenteGruppo", required = false) String referenteGruppo,
                                                     @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                     @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.gruppoDiLavoroLogic.estraiGruppiConFiltro(request, nomeGruppo, emailGruppo, referenteGruppo, paginaCorrente, numeroElementiPerPagina);
    }

    @PostMapping(value = "/cercaGruppiByGanttId")
    public Map<String, Object> cercaGruppiByGanttId(HttpServletRequest request,
                                                    @RequestParam(value = "idGantt", required = false) String idGantt) throws ActivityPayPensFEException {
        Long valoreIdGantt = Long.valueOf(idGantt);
        return this.gruppoDiLavoroLogic.cercaGruppiByGanttId(request, valoreIdGantt);
    }


    @PostMapping(value = "/estraiGruppoDaModificareById")
    public Map<String, Object> estraiGruppoDaModificareById(HttpServletRequest request, @RequestParam(value = "idGruppoDaModificare", required = false) String idGruppoDaModificare) throws ActivityPayPensFEException, JsonProcessingException {
        return this.gruppoDiLavoroLogic.estraiGruppoDaModificareById(request, idGruppoDaModificare);
    }


    @PostMapping(value = "/eliminaInteroGruppo")
    public Map<String, Object> eliminaInteroGruppo(HttpServletRequest request, @RequestParam(value = "gruppoConContenutoDTO", required = false) String gruppoConContenutoDTOJson) throws ActivityPayPensFEException, JsonProcessingException {
        GruppoConContenutoDTO gruppoConContenutoDTO =  objectMapper.readValue(gruppoConContenutoDTOJson, new TypeReference<GruppoConContenutoDTO>() {});
        return this.gruppoDiLavoroLogic.eliminaInteroGruppo(request, gruppoConContenutoDTO);
    }


    @PostMapping(value = "/salvaGruppoInCreazione")
    public Map<String, Object> salvaGruppoInCreazione(HttpServletRequest request,
                                                      @RequestParam(value = "nomeGruppo",required = false) String nomeGruppo,
                                                      @RequestParam(value = "emailGruppo",required = false) String emailGruppo,
                                                      @RequestParam(value = "listaComponentiGruppo", required = false) String listaComponentiGruppo,
                                                      @RequestParam(value = "listaReferentiGruppo", required = false) String  listaReferentiGruppo) throws Exception {
        GruppoConContenutoDTO gruppoConContenutoDTO = convertiInputInGruppoConContenutoDTO(nomeGruppo,emailGruppo,listaComponentiGruppo, listaReferentiGruppo,"In Creazione");
        return this.gruppoDiLavoroLogic.salvaGruppoInCreazione(request, gruppoConContenutoDTO);
    }



    @PostMapping(value = "/salvaGruppoInModifica")
    public Map<String, Object> salvaGruppoInModifica(HttpServletRequest request,
                                                      @RequestParam(value = "idGruppoDaModificare",required = false) String idGruppoDaModificare,
                                                      @RequestParam(value = "nomeGruppo",required = false) String nomeGruppo,
                                                      @RequestParam(value = "emailGruppo",required = false) String emailGruppo,
                                                      @RequestParam(value = "listaComponentiGruppo", required = false) String listaComponentiGruppo,
                                                      @RequestParam(value = "listaReferentiGruppo", required = false) String  listaReferentiGruppo) throws Exception {
        GruppoConContenutoDTO gruppoConContenutoDTO = convertiInputInGruppoConContenutoDTO(nomeGruppo,emailGruppo,listaComponentiGruppo, listaReferentiGruppo, "In Modifica");
        gruppoConContenutoDTO = settaIdGruppoSuGruppoDaModificare(idGruppoDaModificare, gruppoConContenutoDTO);
        return this.gruppoDiLavoroLogic.salvaGruppoInModifica(request, gruppoConContenutoDTO);
    }



    public GruppoConContenutoDTO convertiInputInGruppoConContenutoDTO(String nomeGruppo, String emailGruppo, String listaComponentiGruppoJson, String listaReferentiGruppoJson, String tipoOperazione) throws JsonProcessingException {
        GruppoConContenutoDTO gruppoConContenutoDTO = new GruppoConContenutoDTO();
        GruppoDTO gruppoDTO = generaGruppoDTO(nomeGruppo, emailGruppo);
        gruppoConContenutoDTO.setGruppoDTO(gruppoDTO);
        List<ComponenteDTO> listaComponentiDTO = null;
        List<ReferenteDTO> listaReferentiDTO = null;
        if(tipoOperazione.equalsIgnoreCase("In Creazione")){
            listaComponentiDTO = generaListaComponentiInCreazione(listaComponentiGruppoJson);
            listaReferentiDTO = generaListaReferentiInCreazione(listaReferentiGruppoJson);
        } else if(tipoOperazione.equalsIgnoreCase("In Modifica")){
            listaComponentiDTO = generaListaComponentiInModifica(listaComponentiGruppoJson);
            listaReferentiDTO = generaListaReferentiInModifica(listaReferentiGruppoJson);
        }
        gruppoConContenutoDTO.setComponenteDTOList(listaComponentiDTO);
        gruppoConContenutoDTO.setReferenteDTOList(listaReferentiDTO);
        return gruppoConContenutoDTO;
    }



    public GruppoDTO generaGruppoDTO(String nomeGruppo, String emailGruppo) {
        GruppoDTO gruppoDTOCreato =  new GruppoDTO();
        gruppoDTOCreato.setNome(nomeGruppo);
        gruppoDTOCreato.setMail(emailGruppo);
        return gruppoDTOCreato;
    }


    public List<ComponenteDTO> generaListaComponentiInCreazione(String listaComponentiGruppoJson) throws JsonProcessingException {

        List<ComponenteDTO> componentiDTOList = new ArrayList<>();
        List<PersonalePlusFullDTO> personalePlusFullDTOList = objectMapper.readValue(listaComponentiGruppoJson, new TypeReference<List<PersonalePlusFullDTO>>() {});
        if(personalePlusFullDTOList!= null && !personalePlusFullDTOList.isEmpty()){
            for (PersonalePlusFullDTO personalePlusFullDTO : personalePlusFullDTOList){
                ComponenteDTO componenteDTO = new ComponenteDTO();
                componenteDTO.setMatricolaAnagrafica(personalePlusFullDTO.getMatrAnag() != null ? personalePlusFullDTO.getMatrAnag().trim() : null);
                componenteDTO.setNome(personalePlusFullDTO.getNome() != null ? personalePlusFullDTO.getNome().trim() : null);
                componenteDTO.setCognome(personalePlusFullDTO.getCognome() != null ? personalePlusFullDTO.getCognome().trim() : null);
                componenteDTO.setRegione(personalePlusFullDTO.getRegione() != null ? personalePlusFullDTO.getRegione().trim() : null);
                componenteDTO.setCodiceFiscale(personalePlusFullDTO.getCodFis()!= null ? personalePlusFullDTO.getCodFis().trim() : null);
                componenteDTO.setTelefono(personalePlusFullDTO.getTelUfficio() != null ? personalePlusFullDTO.getTelUfficio().trim() : null);
                componenteDTO.setIndirizzoEmail(personalePlusFullDTO.getEmail() != null ? personalePlusFullDTO.getEmail().trim() : null);
                componenteDTO.setDataNascita(personalePlusFullDTO.getDataNasc() != null ? personalePlusFullDTO.getDataNasc() : null);
                componentiDTOList.add(componenteDTO);
            }
        }
        return componentiDTOList;
    }


    public List<ReferenteDTO> generaListaReferentiInCreazione(String listaReferentiGruppoJson) throws JsonProcessingException {

        List<ReferenteDTO> referentiDTOList = new ArrayList<>();
        List<PersonalePlusFullDTO> personalePlusFullDTOList = objectMapper.readValue(listaReferentiGruppoJson, new TypeReference<List<PersonalePlusFullDTO>>() {});
        if(personalePlusFullDTOList!= null && !personalePlusFullDTOList.isEmpty()){
            for (PersonalePlusFullDTO personalePlusFullDTO : personalePlusFullDTOList){
                ReferenteDTO referenteDTO = new ReferenteDTO();
                referenteDTO.setMatricolaAnagrafica(personalePlusFullDTO.getMatrAnag() != null ? personalePlusFullDTO.getMatrAnag().trim() : null);
                referenteDTO.setNome(personalePlusFullDTO.getNome() != null ? personalePlusFullDTO.getNome().trim() : null);
                referenteDTO.setCognome(personalePlusFullDTO.getCognome() != null ? personalePlusFullDTO.getCognome().trim() : null);
                referenteDTO.setRegione(personalePlusFullDTO.getRegione() != null ? personalePlusFullDTO.getRegione().trim() : null);
                referenteDTO.setCodiceFiscale(personalePlusFullDTO.getCodFis()!= null ? personalePlusFullDTO.getCodFis().trim() : null);
                referenteDTO.setTelefono(personalePlusFullDTO.getTelUfficio() != null ? personalePlusFullDTO.getTelUfficio().trim() : null);
                referenteDTO.setIndirizzoEmail(personalePlusFullDTO.getEmail() != null ? personalePlusFullDTO.getEmail().trim() : null);
                referenteDTO.setDataNascita(personalePlusFullDTO.getDataNasc() != null ? personalePlusFullDTO.getDataNasc() : null);
                referenteDTO.setDataInserimento(personalePlusFullDTO.getDataSs());
                referenteDTO.setDataChiusura(personalePlusFullDTO.getDataCess());
                referentiDTOList.add(referenteDTO);
            }
        }
        return referentiDTOList;
    }


    public List<ComponenteDTO> generaListaComponentiInModifica(String listaComponentiGruppoJson) throws JsonProcessingException {
        List<ComponenteDTO> componentiDTOList = new ArrayList<>();

        // Prima deserializzo come lista di Map generiche
        List<Map<String, Object>> rawList = objectMapper.readValue(listaComponentiGruppoJson, new TypeReference<List<Map<String, Object>>>() {});

        for (Map<String, Object> raw : rawList) {
            ComponenteDTO componente = null;
            if (raw.containsKey("codiceFiscale")) {
                componente = settaCampiDiComponenteConTipoComponente(raw);
            } else if (raw.containsKey("codFis")){
                componente = settaCampiDiComponenteConTipoPersonalePlusFull(raw);
            }
            componentiDTOList.add(componente);
        }

        return componentiDTOList;
    }


    public ComponenteDTO settaCampiDiComponenteConTipoComponente(Map<String, Object> raw) {
        ComponenteDTO componente = new ComponenteDTO();
        if(raw != null){
            String idComponente = getString(raw, "id");
            if(idComponente != null){
                componente.setId(Long.valueOf(idComponente));
            }
            componente.setNome(getString(raw, "nome"));
            componente.setCognome(getString(raw, "cognome"));
            componente.setRegione(getString(raw, "regione"));
            componente.setTelefono(getString(raw, "telefono"));
            componente.setIndirizzoEmail(getString(raw, "indirizzoEmail"));
            componente.setMatricolaAnagrafica(getString(raw, "matricolaAnagrafica"));
            componente.setCodiceFiscale(getString(raw, "codiceFiscale"));
            componente.setDataNascita(LocalDateTime.parse(getString(raw, "dataNascita")));
        }
        return componente;
    }


    public ComponenteDTO settaCampiDiComponenteConTipoPersonalePlusFull(Map<String, Object> raw) {
        ComponenteDTO componente = new ComponenteDTO();
        if(raw != null){
            componente.setNome(getString(raw, "nome"));
            componente.setCognome(getString(raw, "cognome"));
            componente.setRegione(getString(raw, "regione"));
            componente.setTelefono(getString(raw, "telUfficio"));
            componente.setIndirizzoEmail(getString(raw, "email"));
            componente.setMatricolaAnagrafica(getString(raw, "matrAnag"));
            componente.setCodiceFiscale(getString(raw, "codFis"));
            componente.setDataNascita(LocalDateTime.parse(getString(raw, "dataNasc")));
        }
        return componente;
    }

    public List<ReferenteDTO> generaListaReferentiInModifica(String listaReferentiGruppoJson) throws JsonProcessingException {
        List<ReferenteDTO> referentiDTOList = new ArrayList<>();

        // Prima deserializzo come lista di Map generiche
        List<Map<String, Object>> rawList = objectMapper.readValue(listaReferentiGruppoJson, new TypeReference<List<Map<String, Object>>>() {});

        for (Map<String, Object> raw : rawList) {
            ReferenteDTO referente = null;
            if (raw.containsKey("codiceFiscale")) {
                referente = settaCampiReferenteConTipoReferente(raw);
            } else if (raw.containsKey("codFis")){
                referente = settaCampiReferenteConTipoPersonalePlusFull(raw);
            }
            referentiDTOList.add(referente);
        }
        return referentiDTOList;
    }

    public ReferenteDTO settaCampiReferenteConTipoPersonalePlusFull(Map<String, Object> raw) {
        ReferenteDTO referente = new ReferenteDTO();
        if(raw != null){
            referente.setNome(getString(raw, "nome"));
            referente.setCognome(getString(raw, "cognome"));
            referente.setRegione(getString(raw, "regione"));
            referente.setTelefono(getString(raw, "telUfficio"));
            referente.setIndirizzoEmail(getString(raw, "email"));
            referente.setMatricolaAnagrafica(getString(raw, "matrAnag"));
            referente.setCodiceFiscale(getString(raw, "codFis"));

            String dataNascStr = getString(raw, "dataNasc");
            if (dataNascStr != null && !dataNascStr.isEmpty()) {
                referente.setDataNascita(LocalDateTime.parse(dataNascStr));
            }

            String dataInserimentoStr = getString(raw, "dataSs");
            if (dataInserimentoStr != null && !dataInserimentoStr.isEmpty()) {
                referente.setDataInserimento(LocalDateTime.parse(dataInserimentoStr));
            }

            String dataChiusuraStr = getString(raw, "dataCess");
            if (dataChiusuraStr != null && !dataChiusuraStr.isEmpty()) {
                referente.setDataChiusura(LocalDateTime.parse(dataChiusuraStr));
            }
        }
        return referente;
    }

    public ReferenteDTO settaCampiReferenteConTipoReferente(Map<String, Object> raw) {
        ReferenteDTO referente = new ReferenteDTO();
        if(raw != null){
            String idReferente = getString(raw, "id");
            if(idReferente != null){
                referente.setId(Long.valueOf(idReferente));
            }
            referente.setNome(getString(raw, "nome"));
            referente.setCognome(getString(raw, "cognome"));
            referente.setRegione(getString(raw, "regione"));
            referente.setTelefono(getString(raw, "telefono"));
            referente.setIndirizzoEmail(getString(raw, "indirizzoEmail"));
            referente.setMatricolaAnagrafica(getString(raw, "matricolaAnagrafica"));
            referente.setCodiceFiscale(getString(raw, "codiceFiscale"));

            String dataNascitaStr = getString(raw, "dataNascita");
            if (dataNascitaStr != null && !dataNascitaStr.isEmpty()) {
                referente.setDataNascita(LocalDateTime.parse(dataNascitaStr));
            }
        }
        return referente;
    }

    public GruppoConContenutoDTO settaIdGruppoSuGruppoDaModificare(String idGruppoDaModificare, GruppoConContenutoDTO gruppoConContenutoDTO) {
        if(gruppoConContenutoDTO != null && idGruppoDaModificare != null){
            gruppoConContenutoDTO.getGruppoDTO().setId(Long.valueOf(idGruppoDaModificare));
            if(gruppoConContenutoDTO.getComponenteDTOList() != null){
                for (ComponenteDTO componenteDTO : gruppoConContenutoDTO.getComponenteDTOList()){
                    componenteDTO.setGruppoId(Long.valueOf(idGruppoDaModificare));
                }
            }
            if(gruppoConContenutoDTO.getReferenteDTOList() != null){
                for (ReferenteDTO referenteDTO : gruppoConContenutoDTO.getReferenteDTOList()){
                    referenteDTO.setGruppoId(Long.valueOf(idGruppoDaModificare));
                }
            }
        }
        return gruppoConContenutoDTO;
    }
}
