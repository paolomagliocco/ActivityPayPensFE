$(document).ready(function() {
 /*
  var date = new Date();
  var currYear = date.getFullYear();
  var currMonth = date.getMonth();

  renderCalendar(date, currYear, currMonth);

  function renderCalendar(dateMetodo, currYearMetodo, currMonthMetodo) {

    $("#divCalendar").html("");

    var firstDayofMonth = new Date(currYearMetodo, currMonthMetodo, 0).getDay(); // getting first day of month
    var lastDateofMonth = new Date(currYearMetodo, currMonthMetodo + 1, 0).getDate(); // getting last date of month
    var lastDayofMonth = new Date(currYearMetodo, currMonthMetodo, lastDateofMonth).getDay(); // getting last day of month
    var lastDateofLastMonth = new Date(currYearMetodo, currMonthMetodo, 0).getDate(); // getting last date of previous month

    var primoGiornoDelMese = "";
    var ultimoGiornoDelMese = "";
    var dateSelected = "";

    var ol = "";
    var html = "<div class='form-row mb-5'><div class='col-md-12 text-center'><div class='calendar-month'>";
    html = html + "<div class='calendar-month-header'>";
    html = html + "<div class='col-md-8'><button id='current-date-month' class='btn-success btn-md btnPopover'></button>";
    html = html + "<button id='current-date-year' class='btn-success btn-md btnPopover'></button></div>";
    html = html + "<div class='col-md-4 text-right'>"
    html = html + "<i id='iconPrecedente' title='Precedente'><svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-chevron-left'></use></svg></i>";
    html = html + "<i id='iconSuccessivo' title='Successivo'><svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-chevron-right'></use></svg></i>";
    html = html + "</div>";
    html = html + "</div>";
    html = html + "<ol id='days-of-week' class='day-of-week'><li class='text-center'>Lun</li><li class='text-center'>Mart</li><li class='text-center'>Merc</li><li class='text-center'>Giov</li><li class='text-center'>Ven</li><li class='text-center'>Sab</li><li class='text-center'>Dom</li></ol>";

    for (var i = firstDayofMonth; i > 0; i--) { // creating li of previous month last days
      primoGiornoDelMese = i == firstDayofMonth ? "id = 'primoGiornoDelMese'" : "";
      dateSelected = getDataSelected(lastDateofLastMonth - i + 1, currMonthMetodo == 0 ? 12 : currMonthMetodo, currMonthMetodo == 0 ? currYearMetodo - 1 : currYearMetodo);
      ol = ol + "<li class='calendar-day inactive dayOfMonth' data-dataSelected='" + dateSelected + "'><span>" + (lastDateofLastMonth - i + 1) + "</span></li>";
    }

    for (let i = 1; i <= lastDateofMonth; i++) { // creating li of all days of current month // adding active class to li if the current day, month, and year matched
      var isToday = i === date.getDate() && currMonthMetodo === new Date().getMonth() && currYearMetodo === new Date().getFullYear() ? " class='active'" : "";
      primoGiornoDelMese = firstDayofMonth == 0 && i == 1 ? "id = 'primoGiornoDelMese'" : "";
      ultimoGiornoDelMese = lastDayofMonth == 6 ? "id = 'ultimoGiornoDelMese'" : "";
      dateSelected = getDataSelected(i, currMonthMetodo + 1, currYearMetodo);
      ol = ol + "<li " + primoGiornoDelMese + ultimoGiornoDelMese + "class='calendar-day dayOfMonth' data-dataSelected='" + dateSelected + "'><span" + isToday + ">" + i + "</span></li>";
    }

    for (let i = lastDayofMonth; i < 7; i++) { // creating li of next month first days
      ultimoGiornoDelMese = i == 6 ? "id = 'ultimoGiornoDelMese'" : "";
      dateSelected = getDataSelected(i - lastDayofMonth + 1, currMonthMetodo == 11 ? 1 : currMonthMetodo + 2, currMonthMetodo == 11 ? currYearMetodo + 1 : currYearMetodo);
      ol = ol + "<li " + ultimoGiornoDelMese + "class='calendar-day inactive dayOfMonth' data-dataSelected='" + dateSelected + "'><span>" + (i - lastDayofMonth + 1) + "</span></li>";
    }

    html = html + "<ol id='calendar-days' class='days-grid'>" + ol + "</ol>";

    html = html + "</div></div></div></div>";

    $("#divCalendar").html(html);

    $("#current-date-month").text(MONTH_ARRAY[currMonth]);
    $("#current-date-year").text(currYear);

    //popover anno
    $('#current-date-year').popover({
      html: true,
      placement: "right",
      title: "Seleziona Anno",
      content: generateHtmlPopoverYear(currYear)
    })

    //popover mese
    $('#current-date-month').popover({
      html: true,
      placement: "right",
      title: "Seleziona Mese",
      content: generateHtmlPopoverMonth(currMonth)
    });
  }

  //funzione che restituisce la data del giorno del calendario
  function getDataSelected(giorno, mese, anno) {
    giorno = giorno < 10 ? "0" + giorno : giorno;
    mese = mese < 10 ? "0" + mese : mese;
    return anno + "/" + mese + "/" + giorno;
  }

  //icona precedente
  $(document).on('click', '#iconPrecedente', function() {
    currMonth = currMonth - 1;
    cambioData(currMonth)
    renderCalendar(date, currYear, currMonth);
  });

  //icona successivo
  $(document).on('click', '#iconSuccessivo', function() {
    currMonth = currMonth + 1;
    cambioData(currMonth)
    renderCalendar(date, currYear, currMonth);
  });

  function cambioData(mese) {
    var giorno;
    if (mese < 0) {
      currMonth = 11;
      currYear = currYear - 1;
    } else if (mese > 11) {
      currMonth = 0;
      currYear = currYear + 1;
    }
    //se il mese e anno del calendario sono uguali a quelli attuali allora nella data ci metto anche il giorno, cosi quando si renderizza il calendario, la classe active scatta sul giorno attuale
    if ((new Date()).getFullYear() == currYear && (new Date()).getMonth() == currMonth) {
      date = new Date(currYear, currMonth, (new Date()).getDate());
    } else {
      date = new Date(currYear, currMonth);
    }
  }

  //metodi popover - INIZIO
  //serve per far scomparire il popover quando clicco nella pagina
  $('html').on('click', function(e) {
    if (!$(e.target).is('#current-date-month') && $(e.target).closest('.popover').length == 0) {
      $("#current-date-month").popover('hide');
    }
    if (!$(e.target).is('#current-date-year') && $(e.target).closest('.popover').length == 0) {
      $("#current-date-year").popover('hide');
    }
  });

  //click sul mese del popover
  $(document).on('click', '.monthPopover', function() {
    //visto che non si riesce ad attaccare un dataattribute al popover ho messo id mese nella classe idMese, quindi me la prendo e la splitto per avere id
    var id = this.classList[this.classList.length - 1].split("idMesePopover");
    currMonth = +id[1];
    $('#current-date-month').popover('hide')
    cambioData(currMonth)
    renderCalendar(date, currYear, currMonth);
    numeroAttivitaPerGiorno();
  });

  //click sull anno del popover
  $(document).on('click', '.yearPopover', function() {
    //visto che non si riesce ad attaccare un dataattribute al popover ho messo id mese nella classe idMese, quindi me la prendo e la splitto per avere id
    var id = this.classList[this.classList.length - 1].split("idAnnoPopover");
    currYear = +id[1];
    $('#current-date-year').popover('hide');
    cambioData(currMonth)
    renderCalendar(date, currYear, currMonth);
    numeroAttivitaPerGiorno();
  });

  //quando clicco sul pulsante dell anno, lo scroll si deve aprire nell anno corrente
  $(document).on('click', '#current-date-year', function() {
    var element = document.getElementById("idCurrentYear-" + currYear);
    element.scrollIntoView({
      block: 'center',
      inline: 'center'
    });
  });
  //quando clicco sul pulsante del mese, lo scroll si deve aprire nel mese corrente
  $(document).on('click', '#current-date-month', function() {
    var element = document.getElementById("idCurrentMonth-" + currMonth);
    element.scrollIntoView({
      block: 'center',
      inline: 'center'
    });
  });
  //metodi popover - FINE
*/
});