package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.*;
import it.inps.activitypaypensfe.general.service.GanttMultipliService;
import it.inps.activitypaypensfe.general.service.TipoStatoAttivitaService;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
public class GanttMultipliLogicImpl implements GanttMultipliLogic {

    @Autowired
    private GanttMultipliService ganttMultipliService;

    @Autowired
    private TipoStatoAttivitaService tipoStatoAttivitaService;

    // DA MODIFICARE PERCHE' ADESSO IL GANTT E' CAMBIATO PERCHE' SONO CAMBIATI I SUOI CAMPI.
    @Override
    public Map<String, Object> estraiGanttMultipli(HttpServletRequest request, String nome, String utenteCreatore, String dataInizio, String dataFine, String statoGantt, String visibile, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            UtenteInSessioneDTO utente = Utility.getUtenteInSessione(request);

            GanttDTO ganttDTO = new GanttDTO();
            ganttDTO.setStato(new StatoGanttDTO());
            if (nome != null && !nome.trim().equals(""))
                ganttDTO.setNome(nome.trim());
            if (utenteCreatore != null && !utenteCreatore.trim().equals(""))
                ganttDTO.setUtente(utente.getNome().concat(" ".concat(utente.getCognome())));
            if (dataInizio != null && !dataInizio.trim().equals("")) {
                ganttDTO.setDataInizio(Utility.dateStringToLocalDateTime(dataInizio.trim() + Constants.LOCALDATETIME_MEZZANOTTE));
                ganttDTO.setDataPubblicazione(Utility.dateStringToLocalDateTime(dataInizio.trim() + Constants.LOCALDATETIME_MEZZANOTTE));
            }
            if (dataFine != null && !dataFine.trim().equals("")) {
                LocalDateTime dataFineDate = Utility.dateStringToLocalDateTime(dataFine.trim() + Constants.LOCALDATETIME_23_59_59);
                ganttDTO.setDataFine(dataFineDate);
                ganttDTO.setDataTest(Utility.addDays(dataFineDate, 1L));
            }
            if (statoGantt != null && !statoGantt.trim().equals("") && !statoGantt.equalsIgnoreCase( "0"))
                ganttDTO.getStato().setId(Long.valueOf(statoGantt));
            if (visibile != null && !visibile.trim().equals("")) {
                if(visibile.equalsIgnoreCase("si")) {
                    ganttDTO.setVisibile(true);
                }else if(visibile.equalsIgnoreCase("no")) {
                    ganttDTO.setVisibile(false);
                }else{
                    ganttDTO.setVisibile(null);
                }
            }
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                ganttDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                ganttDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

            responseMap = this.ganttMultipliService.estraiGanttMultipli(request, ganttDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> estraiTuttiGliStatiDelGantt(HttpServletRequest request, String id, String descrizione, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {
        try {
            Utility.getUtenteInSessione(request);
            StatoGanttDTO statoGanttDTO = new StatoGanttDTO();
            if(id != null && !id.trim().equals("")) statoGanttDTO.setId(Long.parseLong(id.trim()));
            if(descrizione != null && !descrizione.trim().equals("")) statoGanttDTO.setDescrizione(descrizione.trim());
            if (paginaCorrente != null && !paginaCorrente.trim().equals("")) statoGanttDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()));
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals("")) statoGanttDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));
            return this.ganttMultipliService.estraiTuttiGliStatiDelGantt(request,statoGanttDTO);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> salvaGanttInCreazione(HttpServletRequest request, String nomeGantt, String dataPubblicazioneGantt, String dataTestGantt, String dataProduzioneGantt, StatoGanttDTO statoGantt, PrioritaDTO prioritaDTO, DirezioneDTO direzioneDTO, List<ApplicazioneDTO> listaApplicazioniGantt, List<ReferenteDTO> listaReferentiGantt, List<GruppoDTO> listaGruppiGanttDaSalvare, List<DettaglioAttivitaDTO> listaAttivitaGantt, MultipartFile[] multipartFiles) throws Exception {
        UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
        GanttConContenutoDTO ganttConContenutoDTO = creaGanttConContenutoDTOCommon(utenteInSessioneDTO, nomeGantt, dataPubblicazioneGantt, dataTestGantt, dataProduzioneGantt, statoGantt, prioritaDTO, direzioneDTO, listaApplicazioniGantt, listaReferentiGantt, listaGruppiGanttDaSalvare, listaAttivitaGantt, multipartFiles, null);
        Map<String, Object> mapResult = this.ganttMultipliService.salvaGanttInCreazione(request,ganttConContenutoDTO);
        return mapResult;
    }

    @Override
    public Map<String, Object> salvaGanttInModifica(HttpServletRequest request, String nomeGantt, String dataPubblicazioneGantt, String dataTestGantt, String dataProduzioneGantt, StatoGanttDTO statoGantt, PrioritaDTO prioritaDTO, DirezioneDTO direzioneDTO, List<ApplicazioneDTO> listaApplicazioniGantt, List<ReferenteDTO> listaReferentiGantt, List<GruppoDTO> listaGruppiGanttDaSalvare, List<DettaglioAttivitaDTO> listaAttivitaGantt, MultipartFile[] multipartFiles, String idGanttDaModificare) throws Exception {
        UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
        GanttConContenutoDTO ganttConContenutoDTO = creaGanttConContenutoDTOCommon(utenteInSessioneDTO, nomeGantt, dataPubblicazioneGantt, dataTestGantt, dataProduzioneGantt, statoGantt, prioritaDTO, direzioneDTO, listaApplicazioniGantt, listaReferentiGantt, listaGruppiGanttDaSalvare, listaAttivitaGantt, multipartFiles,idGanttDaModificare);
        return this.ganttMultipliService.salvaGanttInModifica(request,ganttConContenutoDTO);
    }

    public GanttConContenutoDTO creaGanttConContenutoDTOCommon(UtenteInSessioneDTO utenteInSessioneDTO, String nomeGantt, String dataPubblicazioneGantt, String dataTestGantt, String dataProduzioneGantt, StatoGanttDTO statoGantt, PrioritaDTO prioritaDTO, DirezioneDTO direzioneDTO, List<ApplicazioneDTO> listaApplicazioniGantt, List<ReferenteDTO> listaReferentiGantt, List<GruppoDTO> listaGruppiGanttDaSalvare, List<DettaglioAttivitaDTO> listaAttivitaGantt, MultipartFile[] multipartFiles, String idGanttDaModificare) throws Exception {
        /* Creazione del GanttDTO da salvare nella tabella gantt. */
        GanttDTO ganttDaSalvare = creaNuovoGantt(utenteInSessioneDTO, idGanttDaModificare, nomeGantt, dataPubblicazioneGantt, dataTestGantt, dataProduzioneGantt, statoGantt, prioritaDTO,direzioneDTO,listaApplicazioniGantt, listaReferentiGantt,listaGruppiGanttDaSalvare);

        /* Creazione di una serie di oggetti fileDTO da caricare nella tabella files del database.
         *  Da settare ganttId dopo il salvataggio del gantt nell'apposita tabella */
        List<FileDTO> fileDTOList = creaFilesDTOAssociatiAlGantt(utenteInSessioneDTO, multipartFiles);

        /* Creazione e valorizzazione di un'unica Lista di Attività */
        List<DettaglioAttivitaDTO> attivitaDTOListTotali = creaValorizzaListaCompletaDiAttivita(idGanttDaModificare,listaAttivitaGantt, multipartFiles,utenteInSessioneDTO, listaGruppiGanttDaSalvare);

        /* Creazione del ConoGanttDTO da salvare nella tabella cono_gantt DA SISTEMARE */
        List<ConoGanttDTO> coniGanttDTOList = creaConiGantt(utenteInSessioneDTO,listaGruppiGanttDaSalvare);

        /* Creazione dello StoricoStatoGanttDTO da salvare nella tabella storico_stato_gantt DA SISTEMARE  */
        StoricoStatoGanttDTO storicoStatoGanttDTO = creaStoricoStatoGanttInCreazione(ganttDaSalvare);

        /* Creazione del Gantt con tutti gli oggetti associati da passare ai successivi microservizi e salvare sul database */
        GanttConContenutoDTO ganttConContenutoDTO = creaGanttConContenuto(ganttDaSalvare,fileDTOList,attivitaDTOListTotali, listaAttivitaGantt, listaReferentiGantt, listaGruppiGanttDaSalvare, listaApplicazioniGantt,coniGanttDTOList,storicoStatoGanttDTO);

        return ganttConContenutoDTO;
    }


    public List<DettaglioAttivitaDTO> creaValorizzaListaCompletaDiAttivita(String idGanttDaModificare, List<DettaglioAttivitaDTO> listaAttivitaGantt, MultipartFile[] multipartFiles, UtenteInSessioneDTO utenteInSessioneDTO, List<GruppoDTO> listaGruppiGanttDaSalvare) throws Exception {
        List<DettaglioAttivitaDTO> attivitaDTOListTotali = new ArrayList<>();

        /* Creazione di una lista di attivitaDTO da caricare nella tabella dettaglio_Attivita del database.*/
        List<DettaglioAttivitaDTO> attivitaDTOListDaExcel = creaListaAttivitaDaMultipartFile(idGanttDaModificare,multipartFiles,utenteInSessioneDTO, listaGruppiGanttDaSalvare);
        List<DettaglioAttivitaDTO> attivitaDTOListManuali = creaListaAttivitaManualiDaModale(idGanttDaModificare,listaAttivitaGantt,utenteInSessioneDTO, listaGruppiGanttDaSalvare);

        attivitaDTOListTotali.addAll(attivitaDTOListDaExcel);
        attivitaDTOListTotali.addAll(attivitaDTOListManuali);

        return attivitaDTOListTotali;
    }


    public List<DettaglioAttivitaDTO> creaListaAttivitaDaMultipartFile(String idGanttDaModificare, MultipartFile[] files, UtenteInSessioneDTO utenteInSessioneDTO, List<GruppoDTO> listaGruppiGantt) throws Exception {
        List<DettaglioAttivitaDTO> dettaglioList = new ArrayList<>();
        int numeroCellePerRiga = 0;
        if(files != null) {
            for(MultipartFile file : files) {
                try (InputStream is = file.getInputStream();
                     Workbook workbook = new XSSFWorkbook(is)) {

                    Sheet sheet = workbook.getSheetAt(0); // Presumo che i dati siano nel primo foglio
                    for (Row row : sheet) { // devo mettere un if se il numero di cell di row è maggiore di 1
                        if (row.getRowNum() == 0) {
                            // Salta la riga di intestazione
                            continue;
                        }
                        numeroCellePerRiga = row.getLastCellNum();
                        if (numeroCellePerRiga <= 1) {
                            break;
                        }
                        DettaglioAttivitaDTO attivitaDTO = new DettaglioAttivitaDTO();
                        // Mappa ogni cella a un campo in DettaglioAttivitaDTO
                        attivitaDTO.setTitolo(row.getCell(1) != null ? row.getCell(1).getStringCellValue() : "");
                        String descrizione = "";
                        if(row.getCell(2)!=null) {
                            descrizione = row.getCell(2).getStringCellValue();
                            attivitaDTO.setDescrizione(descrizione);
                        }
                        else
                            attivitaDTO.setDescrizione(row.getCell(1) != null ? row.getCell(1).getStringCellValue() : "");

                        XTipoStatoAttivitaDTO xTipoStatoAttivitaDTO = generaValorizzaXTipoStatoAttivitaDTO(row.getCell(3) != null ? row.getCell(3).getStringCellValue() : "", utenteInSessioneDTO);
                        attivitaDTO.setXTipoStatoAttivita(xTipoStatoAttivitaDTO);
                        Double percentualeAvanzamento = row.getCell(4).getNumericCellValue();
                        String strAvanzamento = null;
                        if(percentualeAvanzamento != null)
                            strAvanzamento = percentualeAvanzamento.toString();
                        else
                            strAvanzamento = "0";
                        attivitaDTO.setPercentualeAvanzamento(null);
                     /*  if (row.getCell(5) != null && row.getCell(5).getCellType() == CellType.STRING) {
                            LocalDateTime x = LocalDateTime.parse(row.getCell(5).getStringCellValue(),
                                    DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
                            attivitaDTO.setDataInizio(x);
                        }
                        if (row.getCell(6) != null && row.getCell(6).getCellType() == CellType.STRING) {
                            LocalDateTime x = LocalDateTime.parse(row.getCell(6).getStringCellValue(),
                                    DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
                            attivitaDTO.setDataFine(x);
                        } */
                        attivitaDTO.setDataInizio(parseDateCell(row.getCell(5)));
                        attivitaDTO.setDataFine(parseDateCell(row.getCell(6)));
                        Double durata = row.getCell(7).getNumericCellValue();
                        Long durataLong = 0l;
                        if(durata != null)
                            durataLong = durata.longValue();
                        attivitaDTO.setDurata(durataLong);
                        // attivitaDTO.setDataInizio(row.getCell(5) != null ? row.getCell(5).getLocalDateTimeCellValue() : null);
                        // attivitaDTO.setDataFine(row.getCell(6) != null ? row.getCell(6).getLocalDateTimeCellValue() : null); */
                        LocalDateTime now = LocalDateTime.now();
                      //  attivitaDTO.setDataInizio(now);
                      //  attivitaDTO.setDataFine(now);
                        attivitaDTO.setDataCreazione(now);
                        attivitaDTO.setDataUltimaModifica(now);
                        attivitaDTO.setCreatoDa(utenteInSessioneDTO != null ? utenteInSessioneDTO.getCodiceFiscale() : null);
                        attivitaDTO.setModificatoDa(utenteInSessioneDTO != null ? utenteInSessioneDTO.getCodiceFiscale() : null);
                        attivitaDTO.setAutore(utenteInSessioneDTO.getNome()+" "+utenteInSessioneDTO.getCognome());
                        attivitaDTO.setEstemporanea(Boolean.FALSE);
                        attivitaDTO.setIntestazioneFlag(Boolean.FALSE);
                        attivitaDTO.setOrdinamento(1l);
                    if (idGanttDaModificare != null)
                            attivitaDTO.setIdGantt(Long.valueOf(idGanttDaModificare));

                    // Setto il nome dei gruppi nell attivita corrente (che sto leggendo dal file excel)
                        attivitaDTO = settaNomiGruppiDiLavoro(attivitaDTO,listaGruppiGantt);

                    // Aggiungo l'elemento appena creato e settato nella lista
                        dettaglioList.add(attivitaDTO);
                    }
                } catch (Exception e) {
                    throw new Exception("Errore durante la lettura del file Excel", e);
                }
            }
        }

        return dettaglioList;
    }

    public LocalDateTime parseDateCell(Cell cell) {
        if (cell == null) return null;

        String value = null;
        if (cell.getCellType() == CellType.STRING) {
            value = cell.getStringCellValue().trim();
        } else if (cell.getCellType() == CellType.NUMERIC && DateUtil.isCellDateFormatted(cell)) {
            return cell.getLocalDateTimeCellValue();
        }

        if (value == null || value.isEmpty()) return null;

        // Normalizza la "T" in spazio
        value = value.replace("T", " ");

        // Parsing con pattern standard SQL
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        return LocalDateTime.parse(value, formatter);
    }





    public List<DettaglioAttivitaDTO> creaListaAttivitaManualiDaModale(String idGanttDaModificare, List<DettaglioAttivitaDTO> listaAttivitaGantt, UtenteInSessioneDTO utenteInSessioneDTO, List<GruppoDTO> listaGruppiGantt) {
        if(listaAttivitaGantt!= null && listaAttivitaGantt.size()>0) {
            for (DettaglioAttivitaDTO attivitaDTO:listaAttivitaGantt){
                valorizzaCampiAttivitaCommon(attivitaDTO,utenteInSessioneDTO,listaGruppiGantt);
                String descrizioneStato = verificaInversaStatoIdByMappa(attivitaDTO.getIdStatoAttivita());
                XTipoStatoAttivitaDTO xTipoStatoAttivitaDTO = generaValorizzaXTipoStatoAttivitaDTO(descrizioneStato,utenteInSessioneDTO);
                attivitaDTO.setXTipoStatoAttivita(xTipoStatoAttivitaDTO);
                attivitaDTO.setIdStatoAttivita(
                        attivitaDTO.getXTipoStatoAttivita() != null && attivitaDTO.getXTipoStatoAttivita().getDescrizione() != null
                                ? verificaStatoIdByMappa(attivitaDTO.getXTipoStatoAttivita().getDescrizione()) : null);
                if(idGanttDaModificare != null){
                    attivitaDTO.setIdGantt(Long.valueOf(idGanttDaModificare));
                }
            }
        }
        return listaAttivitaGantt;
    }


    public DettaglioAttivitaDTO valorizzaCampiAttivitaCommon(DettaglioAttivitaDTO attivitaDTO, UtenteInSessioneDTO utenteInSessioneDTO, List<GruppoDTO> listaGruppiGantt) {
        attivitaDTO.setAutore(utenteInSessioneDTO.getNome() + " " + utenteInSessioneDTO.getCognome());
        attivitaDTO.setCategoria("Generica");
        attivitaDTO.setOrdinamento(1L);
        attivitaDTO.setEstemporanea(Boolean.FALSE);
        attivitaDTO.setSottoattivitaFlag(Boolean.FALSE);
        attivitaDTO.setCreatoDa(utenteInSessioneDTO.getCodiceFiscale());
        attivitaDTO.setModificatoDa(utenteInSessioneDTO.getCodiceFiscale());
        attivitaDTO.setDataCreazione(LocalDateTime.now());
        attivitaDTO.setDataUltimaModifica(LocalDateTime.now());
        Long durata = ChronoUnit.DAYS.between(attivitaDTO.getDataInizio(), attivitaDTO.getDataFine());
        attivitaDTO.setDurata(durata.equals(0L) ? 1L : durata);
        attivitaDTO.setIntestazioneFlag(false);
        attivitaDTO = settaNomiGruppiDiLavoro(attivitaDTO,listaGruppiGantt);
        return attivitaDTO;
    }

    public XTipoStatoAttivitaDTO generaValorizzaXTipoStatoAttivitaDTO(String descrizioneStatoAttivita, UtenteInSessioneDTO utenteInSessioneDTO) {
        XTipoStatoAttivitaDTO xTipoStatoAttivitaDTO = new XTipoStatoAttivitaDTO();
        xTipoStatoAttivitaDTO.setDescrizione(descrizioneStatoAttivita);
        xTipoStatoAttivitaDTO.setCreatoDa(utenteInSessioneDTO.getCodiceFiscale());
        xTipoStatoAttivitaDTO.setModificatoDa(utenteInSessioneDTO.getCodiceFiscale());
        xTipoStatoAttivitaDTO.setDataCreazione(LocalDateTime.now());
        xTipoStatoAttivitaDTO.setDataUltimaModifica(LocalDateTime.now());
        xTipoStatoAttivitaDTO.setOrdinamento(1l);
        Long idStatoAttivita = verificaStatoIdByMappa(descrizioneStatoAttivita);
        xTipoStatoAttivitaDTO.setId(idStatoAttivita);
        if(idStatoAttivita == 8l) {
            xTipoStatoAttivitaDTO.setDescrizione("DA FARE");
            xTipoStatoAttivitaDTO.setId(new Long(1));
        }
        return xTipoStatoAttivitaDTO;
    }

    public GanttDTO creaNuovoGantt(UtenteInSessioneDTO utenteInSessioneDTO, String idGantt, String nomeGantt, String dataPubblicazioneGantt, String dataTestGantt, String dataProduzioneGantt, StatoGanttDTO statoGantt, PrioritaDTO prioritaDTO, DirezioneDTO direzioneDTO, List<ApplicazioneDTO> listaApplicazioniGantt, List<ReferenteDTO> listaReferentiGantt, List<GruppoDTO> listaGruppiGantt) throws ActivityPayPensFEException {

        GanttDTO ganttDTO = new GanttDTO();
        if(utenteInSessioneDTO != null)
            ganttDTO.setUtente(utenteInSessioneDTO.getNome()+" "+utenteInSessioneDTO.getCognome());

        if (idGantt != null && !idGantt.trim().equals(""))
            ganttDTO.setId(Long.valueOf(idGantt));

        if (nomeGantt != null && !nomeGantt.trim().equals(""))
            ganttDTO.setNome(nomeGantt.trim());

        LocalDateTime dataPubblicazioneLocalDate = dataPubblicazioneGantt != null && !dataPubblicazioneGantt.trim().equals("") ? Utility.dateStringToLocalDateTime(dataPubblicazioneGantt.trim()+ Constants.LOCALDATETIME_MEZZANOTTE) : null;
        ganttDTO.setDataPubblicazione(dataPubblicazioneLocalDate);
        ganttDTO.setDataInizio(dataPubblicazioneLocalDate); // solo per ora (da togliere quando elimino la colonna dataInizio)

        LocalDateTime dataTestLocalDate = dataTestGantt != null && !dataTestGantt.trim().equals("") ? Utility.dateStringToLocalDateTime(dataTestGantt.trim()+ Constants.LOCALDATETIME_MEZZANOTTE) : null;
        ganttDTO.setDataTest(dataTestLocalDate);

        LocalDateTime dataProduzioneLocalDate = dataProduzioneGantt != null && !dataProduzioneGantt.trim().equals("") ? Utility.dateStringToLocalDateTime(dataProduzioneGantt.trim()+ Constants.LOCALDATETIME_MEZZANOTTE) : null;
        ganttDTO.setDataProduzione(dataProduzioneLocalDate);
        ganttDTO.setDataFine(dataProduzioneLocalDate); // solo per ora (da togliere quando elimino la colonna dataFine)

        if(statoGantt.getDescrizione().equals("BOZZA"))
            ganttDTO.setVisibile(false);
        else
            ganttDTO.setVisibile(true);

        ganttDTO.setStato(statoGantt);
        ganttDTO.setPriorita(prioritaDTO);
        ganttDTO.setDirezione(direzioneDTO);

        ganttDTO = settaListaReferenti(ganttDTO,listaReferentiGantt);

        ganttDTO = settaListaApplicazioni(ganttDTO,listaApplicazioniGantt);

       // ganttDTO = settaListaGruppi(ganttDTO,listaGruppiGantt);

        return ganttDTO;

    }


    public GanttDTO settaListaReferenti(GanttDTO ganttDTO, List<ReferenteDTO> listaReferentiGantt) {
        List<ReferenteDTO> referenti = new ArrayList<>();
        if(listaReferentiGantt!=null && listaReferentiGantt.size() != 0){
            for (ReferenteDTO referenteDTO:listaReferentiGantt) {
                referenti.add(referenteDTO);
            }
            ganttDTO.setReferentiList(referenti);
        }
        return ganttDTO;
    }


    public GanttDTO settaListaApplicazioni(GanttDTO ganttDTO, List<ApplicazioneDTO> listaApplicazioniGantt) {
        List<ApplicazioneDTO> applicazioni = new ArrayList<>();
        if(listaApplicazioniGantt!=null && listaApplicazioniGantt.size() != 0){
            for (ApplicazioneDTO applicazioneDTO:listaApplicazioniGantt) {
                applicazioni.add(applicazioneDTO);
            }
            ganttDTO.setApplicazioniList(applicazioni);
        }
        return ganttDTO;
    }




    public List<FileDTO> creaFilesDTOAssociatiAlGantt(UtenteInSessioneDTO utenteInSessioneDTO, MultipartFile[] multipartFiles) throws IOException {
        // Recupera il nome completo del file
        List<FileDTO> fileDTOList = new ArrayList<>();
        if(multipartFiles != null) {
            for (MultipartFile file : multipartFiles) {
                FileDTO fileDTO = convertiMultipartFileInFileDTO(utenteInSessioneDTO, file);
                fileDTOList.add(fileDTO);
            }
        }
        return fileDTOList;
    }

    public FileDTO convertiMultipartFileInFileDTO(UtenteInSessioneDTO utenteDTO, MultipartFile multipartFile) throws IOException, IOException {
        // Recupera il nome completo del file
        LocalDateTime now = LocalDateTime.now();
        FileDTO fileDTO = new FileDTO();
        String fileName = multipartFile.getOriginalFilename();
        if (fileName != null) {
            // Setto [nome - estensione - dimensione - contenuto - date - creatoDa] del file
            fileDTO.setNomeFile(fileName);
            fileDTO.setEstensione(fileName.substring(fileName.lastIndexOf(".") + 1));
            fileDTO.setDimensione(multipartFile.getSize());
            fileDTO.setContenuto(multipartFile.getBytes());
            fileDTO.setDataCreazione(now);
            fileDTO.setDataModifica(now);
            fileDTO.setDataUpload(now);
            fileDTO.setCreatoDa(utenteDTO.getCognome()+" "+utenteDTO.getNome());
            fileDTO.setModificatoDa(utenteDTO.getCognome()+" "+utenteDTO.getNome());
            fileDTO.setNomeUtente(utenteDTO.getCognome()+" "+utenteDTO.getNome());
        } else {
            System.out.println("Il nome del file è null");
        }
        return fileDTO;
    }



    public DettaglioAttivitaDTO settaNomiGruppiDiLavoro(DettaglioAttivitaDTO attivitaDTO, List<GruppoDTO> listaGruppiGantt) {
    StringBuffer buffer = new StringBuffer();
        if(attivitaDTO != null){
            if(listaGruppiGantt!= null && listaGruppiGantt.size()>0){
                for (GruppoDTO gruppo: listaGruppiGantt){
                    buffer.append(gruppo.getNome()).append(";");
                }
            }
          attivitaDTO.setGruppoLavoro(buffer.toString());
        }
        return attivitaDTO;
    }


    /* Nota: le associazioni tra id-descrizione sono riprese dalla tabella x_tipo_stato_Attivita del database */
    public Long verificaStatoIdByMappa(String state) {
        switch (state) {
            case "DA FARE":
                return 1L;
            case "INIZIATA":
                return 2L;
            case "ANNULLATA":
                return 3L;
            case "COMPLETATA":
                return 4L;
            case "ELIMINATA":
                return 5L;
            case "IN ERRORE":
                return 7L;
            default:
                return 8L; // Gestisci il caso di stato sconosciuto come preferisci
        }
    }

    public String verificaInversaStatoIdByMappa(Long idStato) {
        String statoId = String.valueOf(idStato);
        if(statoId.equalsIgnoreCase("null") || statoId == null)
            statoId="1";
        int valoreStatoId = Integer.valueOf(statoId);
        switch (valoreStatoId) {
            case 1:
                return "DA FARE";
            case 2:
                return "INIZIATA";
            case 3:
                return "ANNULLATA";
            case 4:
                return "COMPLETATA";
            case 5:
                return "ELIMINATA";
            case 7:
                return "IN ERRORE";
            default:
                return "DA FARE"; // Gestisci il caso di stato sconosciuto come preferisci
        }
    }


    public GanttConContenutoDTO creaGanttConContenuto(GanttDTO ganttDaSalvare, List<FileDTO> fileDTOList, List<DettaglioAttivitaDTO> attivitaDTOListTotali, List<DettaglioAttivitaDTO> listaAttivitaGanttManuali, List<ReferenteDTO> listaReferentiGantt, List<GruppoDTO> listaGruppiGantt, List<ApplicazioneDTO> listaApplicazioniGantt, List<ConoGanttDTO> coniGanttDTOList, StoricoStatoGanttDTO storicoStatoGanttDTO) {

        GanttConContenutoDTO ganttConContenutoDTO = new GanttConContenutoDTO();
        ganttConContenutoDTO.setGanttDTO(ganttDaSalvare);
        ganttConContenutoDTO.setFileDTOList(fileDTOList);
        ganttConContenutoDTO.setAttivitaDTOList(attivitaDTOListTotali);
        ganttConContenutoDTO.setGruppiDTOList(listaGruppiGantt);
        ganttConContenutoDTO.setApplicazioniDTOList(listaApplicazioniGantt);
        ganttConContenutoDTO.setReferentiDTOList(listaReferentiGantt);
        ganttConContenutoDTO.setConiGanttDTOList(coniGanttDTOList);
        ganttConContenutoDTO.setStoricoStatoGanttDTO(storicoStatoGanttDTO);
        return ganttConContenutoDTO;
    }


    public List<ConoGanttDTO> creaConiGantt(UtenteInSessioneDTO utenteInSessioneDTO, List<GruppoDTO> listaGruppiGantt) {
        if (listaGruppiGantt == null || listaGruppiGantt.isEmpty()) {
            return Collections.emptyList();
        }

        return listaGruppiGantt.stream()
                .map(gruppo -> ConoGanttDTO.builder()
                        .gruppoId(gruppo.getId())
                        .visibile(gruppo.getVisualizzabile())
                        .modificabile(gruppo.getModificabile())
                        .dataInserimento(LocalDateTime.now())
                        .dataCreazione(LocalDateTime.now())
                        .dataModifica(LocalDateTime.now())
                        .creatoDa(utenteInSessioneDTO.getCognome()+" "+utenteInSessioneDTO.getNome())
                        .modificatoDa(utenteInSessioneDTO.getCognome()+" "+utenteInSessioneDTO.getNome())
                        .build())
                .collect(Collectors.toList());
    }



    public StoricoStatoGanttDTO creaStoricoStatoGanttInCreazione(GanttDTO ganttDaSalvare) {
        StoricoStatoGanttDTO storicoStatoGanttDTO = new StoricoStatoGanttDTO();
        storicoStatoGanttDTO.setStatoAttuale(ganttDaSalvare.getStato().getDescrizione());
        storicoStatoGanttDTO.setStatoPrecedente(ganttDaSalvare.getStato().getDescrizione());
        storicoStatoGanttDTO.setPrioritaAttuale(ganttDaSalvare.getPriorita().getDescrizione());
        storicoStatoGanttDTO.setPrioritaPrecedente(ganttDaSalvare.getPriorita().getDescrizione());
        storicoStatoGanttDTO.setDirezioneAttuale(ganttDaSalvare.getDirezione().getDescrizione());
        storicoStatoGanttDTO.setDirezionePrecedente(ganttDaSalvare.getDirezione().getDescrizione());
        storicoStatoGanttDTO.setNomeAttuale(ganttDaSalvare.getNome());
        storicoStatoGanttDTO.setNomePrecedente(ganttDaSalvare.getNome());
        storicoStatoGanttDTO.setUtente(ganttDaSalvare.getUtente());
        /* Se lo stato del Gantt ha il valore 'IN BOZZA' allora il Gantt non è visibile */
        if(ganttDaSalvare.getStato().getDescrizione().equalsIgnoreCase("BOZZA")){
            storicoStatoGanttDTO.setVisibleAttuale(false);
            storicoStatoGanttDTO.setVisiblePrecedente(false);
        }else{
            /* Altrimenti il Gantt (qualsiasi sia lo Stato) sarà sempre visibile */
            storicoStatoGanttDTO.setVisibleAttuale(true);
            storicoStatoGanttDTO.setVisiblePrecedente(true);
        }
        LocalDateTime dataAttuale = LocalDateTime.now();
        storicoStatoGanttDTO.setDataInizioAttuale(dataAttuale);
        storicoStatoGanttDTO.setDataInizioPrecedente(dataAttuale);
        storicoStatoGanttDTO.setDataFineAttuale(dataAttuale);
        storicoStatoGanttDTO.setDataFinePrecedente(dataAttuale);
        storicoStatoGanttDTO.setDataPubblicazionePrecedente(dataAttuale);
        storicoStatoGanttDTO.setDataPubblicazioneAttuale(dataAttuale);
        storicoStatoGanttDTO.setDataTestPrecedente(dataAttuale);
        storicoStatoGanttDTO.setDataTestAttuale(dataAttuale);
        storicoStatoGanttDTO.setDataProduzionePrecedente(dataAttuale);
        storicoStatoGanttDTO.setDataProduzioneAttuale(dataAttuale);
        return storicoStatoGanttDTO;
    }


    @Override
    public Map<String, Object> estraiGanttDaModificareById(HttpServletRequest request, String idGanttDaModificare) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            Long valoreIdGanttDaModificare = Long.valueOf(idGanttDaModificare);
            return this.ganttMultipliService.estraiGanttDaModificareById(request, valoreIdGanttDaModificare);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> salvaStatoGanttInApprovato(HttpServletRequest request, String idGanttDaApprovare) throws ActivityPayPensFEException {
        return this.ganttMultipliService.salvaStatoGanttInApprovato(request,idGanttDaApprovare);
    }

    @Override
    public Map<String, Object> eliminaInteroGanttById(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return this.ganttMultipliService.eliminaInteroGanttById(request, idGantt);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> cercaGanttCondivisiByNome(HttpServletRequest request, String nomeGantt) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return this.ganttMultipliService.cercaGanttCondivisiByNome(request, nomeGantt);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> estraiTuttiGantt(HttpServletRequest request) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return this.ganttMultipliService.estraiTuttiGantt(request);
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

}
