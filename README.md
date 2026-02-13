# <span style="color: #0066CC;">Frontend Microservizio</span>

## <span style="color: #0066CC;">Introduzione</span>

Il microservizio Frontend costituisce l'interfaccia utente dell'applicazione ActivityPayPens [Acronimo : APP]. Si occupa della presentazione visiva delle informazioni provenienti dai servizi di backend come DataManagement e Orchestratore. Questo documento fornisce un'ampia panoramica delle funzionalità principali offerte dal microservizio Frontend.

## <span style="color: #0066CC;">Tecnologie Utilizzate</span>

Il microservizio Frontend è stato sviluppato utilizzando diverse tecnologie:

- **Framework di Backend**: Spring Boot
- **Server**: JBoss
- **Pagine Dinamiche**: JSP (JavaServer Pages)
- **Frontend Framework**: Bootstrap Italia
- **Linguaggi di Frontend**: JavaScript, CSS
- **Integrazione con Microservizi**: Comunicazione con altri 2 microservizi [DataManagement e Orchestratore] tramite REST API

## <span style="color: #0066CC;">Funzionalità</span>

Il microservizio Frontend offre una vasta gamma di funzionalità, tra cui:
La homepage dell'applicazione ActivityPayPens presenta diverse sezioni interattive:

1. **Ricerca di una Attività**
   - Permette agli utenti di cercare e trovare informazioni specifiche relative a un attività o a una scadenza.


2. **Visualizzazione del GANTT**
   - Le Attività presenti a Sistema vengono esposte graficamente su un Grafico Gantt che può essere [Mensile - Semestrale - Annuale].


3. **Calendario delle Scadenze**
   - Fornisce un calendario mensile che evidenzia le prossime scadenze relative alle attività in programma.


4. **Visualizzazione della TimeLine**
   - Presenta dati rilevanti tramite una TimeLine interattiva.

5. **Gestione e visualizzazione degli Indirizzi Mail e dei Prototipi Mail**
    - Permette agli utenti di cercare e modificare le mail.


6. **Interazione con DataManagement e Orchestratore**
    - Interagisce con i microservizi di DataManagement e Orchestratore per ottenere e inviare dati e informazioni.

## <span style="color: #0066CC;">Note Aggiuntive</span>

- **Ruolo e Utilizzo**: Il microservizio Frontend costituisce l'interfaccia visiva dell'applicazione ActivityPayPens. Si interfaccia con i servizi di backend per presentare dati e informazioni all'utente finale.
- **Responsività e Accessibilità**: L'interfaccia utente è progettata per essere responsive e accessibile, fornendo una buona esperienza utente su diverse piattaforme e dispositivi.

---