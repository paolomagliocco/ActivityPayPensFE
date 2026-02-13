$(document).ready(function() {

  const elementiPerPaginaArray = [25, 50, 100];
  const _visiblePagesCount = 5; //numero di pagine visibili per la scelta
  var pages = [];
  var numeroTotalePagine;
  var jumpToNumber;

  makePaginator();

  function makePaginator() {
    calcoloNumeroTotalePagine();
    setHtmlElementiPerPagina();
    setHtmlPagine();
    setHtmlJumpToPage();
    setHtmlRiepilogoPagine();
    selezionaPagina(PAGINA_CORRENTE);
  }

  function calcoloNumeroTotalePagine() {
    numeroTotalePagine = Math.max(1, Math.ceil(LIST_SIZE / ELEMENTI_PER_PAGINA_SELEZIONATI));
  }

  //funzione per creare il div con gli elementi per pagina
  function setHtmlElementiPerPagina() {
    $("#divElementiPerPagina").html("");
    var htmlTable = "<nav class='pagination-wrapper pull-left' aria-label='Scelta elementi per pagina'><ul class='pagination'>";

    if (elementiPerPaginaArray != null) {
      var ariaCurrent = "";
      elementiPerPaginaArray.forEach((item) => {
        if (item == ELEMENTI_PER_PAGINA_SELEZIONATI) {
          ariaCurrent = "aria-current='page'"
        } else {
          ariaCurrent = "";
        }
        htmlTable = htmlTable + "<li class='page-item elementForPage' id='liNumeroElementiPerPagina' data-label=" + item + "><a class='page-link' href='javascript:void(0)' " + ariaCurrent + ">" + item + " </a></li>";
      });
    }

    htmlTable = htmlTable + "</ul></nav>";
    $("#divElementiPerPagina").append(htmlTable);
  }

  //div per creare le pagine
  function setHtmlPagine() {
    calcoloPagine();
    $("#divPagine").html("");
    var htmlTable = "<nav class='pagination-wrapper pull-right' aria-label='Navigazione con jump to page'><ul class='pagination'>";
    htmlTable = htmlTable + "<li class='page-item selezionaPaginaUno' data-label='1'><a class='page-link' href='javascript:void(0)'><svg class='icon icon-primary'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-left'></use> </svg><svg class='icon icon-primary marginLeftIcon'> <use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-left'></use> </svg></a></li>";
    htmlTable = htmlTable + "<li class='page-item prevPage'><a class='page-link' href='javascript:void(0)'><svg class='icon icon-primary'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-left'></use></svg></a></li>";

    if (LIST_SIZE > 0) {
      var ariaCurrent = "";
      for (var i = 0; i < pages.length; i++) {
        if (pages[i] == PAGINA_CORRENTE) {
          ariaCurrent = "aria-current='page'"
        } else {
          ariaCurrent = "";
        }
        htmlTable = htmlTable + "<li class='page-item selezionaPagina' data-label='" + pages[i] + "'><a class='page-link' href='javascript:void(0)' " + ariaCurrent + ">" + pages[i] + "</a></li>";
      };
    }

    htmlTable = htmlTable + "<li class='page-item nextPage' data-numeroTotalePagine='" + numeroTotalePagine + "'><a class='page-link' href='javascript:void(0)'><svg class='icon icon-primary'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-right'></use></svg></a></li>";
    htmlTable = htmlTable + "<li class='page-item selezionaUltimaPagina' data-label='" + numeroTotalePagine + "'><a class='page-link' href='javascript:void(0)'><svg class='icon icon-primary'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-right'></use></svg><svg class='icon icon-primary marginLeftIcon'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-right'></use></svg></a></li>";
    htmlTable = htmlTable + "</ul></nav>";
    $("#divPagine").append(htmlTable);
  }

  //input per andare alla pagina
  function setHtmlJumpToPage() {
    $("#divJumpToPage").html("");
    var htmlTable = "<input type='number' class='form-control jumpToInput' id='jumpToInput' data-numeroTotalePagine='" + numeroTotalePagine + "' placeholder='Vai a...'>";
    $("#divJumpToPage").append(htmlTable);
  }

  //crea html div riepilogo pagine
  function setHtmlRiepilogoPagine() {
    $("#divRiepilogoPagine").html("");
    var htmlTable = "<div class='col-md-5'></div><div class='col-md-5'><p class='text-center font-weight-bold'>Pagina " + PAGINA_CORRENTE + " di " + numeroTotalePagine + "</p></div><div class='col-md-2'></div>";
    $("#divRiepilogoPagine").append(htmlTable);
  }

  //calvolo pagine
  function calcoloPagine(pag) {
    pages = [];
    var startPage = 1;
    var endPage = numeroTotalePagine;
    var isMaxSized = _visiblePagesCount < numeroTotalePagine;
    PAGINA_CORRENTE = pag || PAGINA_CORRENTE;

    if (isMaxSized) {
      startPage = PAGINA_CORRENTE - Math.floor(_visiblePagesCount / 2);
      endPage = Number(PAGINA_CORRENTE) + Number(Math.floor(_visiblePagesCount / 2));

      if (startPage < 1) {
        startPage = 1;
        endPage = Math.min(startPage + _visiblePagesCount - 1, numeroTotalePagine);
      } else if (endPage > numeroTotalePagine) {
        startPage = Math.max(numeroTotalePagine - _visiblePagesCount + 1, 1);
        endPage = numeroTotalePagine;
      }
    }

    for (var num = startPage; num <= endPage; num++) {
      pages.push(num);
    }
  }

  function selezionaPagina(pag) {
    if (pag > 0 && pag <= numeroTotalePagine) {
      PAGINA_CORRENTE = pag;
      calcoloPagine(pag);
      setHtmlPagine();
      setHtmlRiepilogoPagine();
    }
  }

  /*
    $(document).on('click', '.selezionaPaginaUno', function() {
      selezionaPagina(1);
    });

    $(document).on('click', '.prevPage', function() {
      selezionaPagina(PAGINA_CORRENTE - 1);
    });

    $(document).on('click', '.selezionaPagina', function() {
      selezionaPagina(this.getAttribute('data-label'));
    });

    $(document).on('click', '.nextPage', function() {
      selezionaPagina(PAGINA_CORRENTE + 1);
    });

    $(document).on('click', '.selezionaUltimaPagina', function() {
      selezionaPagina(numeroTotalePagine);
    });

    //click sul pulsante per selezionare gli elementi per pagina
      $(document).on('click', '.elementForPage', function() {
        if (ELEMENTI_PER_PAGINA_SELEZIONATI != this.getAttribute('data-label')) {
        paginaCorrente = 1;
          ELEMENTI_PER_PAGINA_SELEZIONATI = this.getAttribute('data-label')
          makePaginator();
        }
      });

      //on change input cambio pagina
        $(document).on('change', '.jumpToInput', function() {
          var value = document.getElementById("jumpToInput").value;
          if (isNumeric(value) && value > 0 && value <= numeroTotalePagine) {
            PAGINA_CORRENTE = value;
            setHtmlPagine();
            setHtmlRiepilogoPagine();
            selezionaPagina(value);
            document.getElementById("jumpToInput").value = "";
          }
        });
  */

});