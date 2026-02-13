const { src, dest, parallel } = require('gulp');
const concat = require('gulp-concat');
const rename = require('gulp-rename');

// Percorso della cartella di distribuzione
const distPath = 'ActivityPayPensFEWeb/src/main/resources/static/dist';

// Funzione per copiare e unire i file jQuery
function jqueryJS() {
    return src([
        'node_modules/jquery/dist/jquery.min.js'
    ])
        .pipe(concat('jquery.bundle.js')) // Unisce i file in un bundle
        .pipe(dest(distPath + '/js')); // Copia il file nella cartella di distribuzione
}

// Funzione per copiare Popper.js
function popperJS() {
    return src([
        'node_modules/popper.js/dist/umd/popper.min.js'
    ])
        .pipe(dest(distPath + '/js'));
}

// Funzione per copiare e unire i file JS di Bootstrap Italia
function bootstrapItaliaJS() {
    return src([
        'node_modules/bootstrap-italia/dist/js/bootstrap-italia.min.js'
    ])
        .pipe(concat('bootstrap-italia.bundle.js')) // Unisce i file in un bundle
        .pipe(dest(distPath + '/js')); // Copia il file nella cartella di distribuzione
}

// Funzione per copiare e unire i file CSS di Bootstrap Italia
function bootstrapItaliaCSS() {
    return src([
        'node_modules/bootstrap-italia/dist/css/bootstrap-italia.min.css'
    ])
        .pipe(concat('bootstrap-italia.bundle.css')) // Unisce i file in un bundle
        .pipe(dest(distPath + '/css')); // Copia il file nella cartella di distribuzione
}

// Funzione per copiare Moment.js
function momentJS() {
    return src([
        'node_modules/moment/min/moment.min.js'
    ])
        .pipe(concat('moment.bundle.js')) // Unisce i file in un bundle, se necessario
        .pipe(dest(distPath + '/js')); // Copia il file nella cartella di distribuzione
}

// Funzione per copiare Moment Timezone con i dati
function momentTimezoneJS() {
    return src([
        'node_modules/moment-timezone/builds/moment-timezone-with-data.min.js'
    ])
        .pipe(dest(distPath + '/js'));
}

// Percorso dei font
const fontPaths = {
    lora: 'node_modules/typeface-lora/files/*.{woff,woff2}',
    robotoMono: 'node_modules/typeface-roboto-mono/files/*.{woff,woff2}',
    titilliumWeb: 'node_modules/typeface-titillium-web/files/*.{woff,woff2}'
};

// Task per copiare i font di Lora
function loraFonts() {
    return src(fontPaths.lora)
        .pipe(dest(distPath + '/fonts/lora'));
}

// Task per copiare i font di Roboto Mono
function robotoMonoFonts() {
    return src(fontPaths.robotoMono)
        .pipe(dest(distPath + '/fonts/roboto-mono'));
}

// Task per copiare i font di Titillium Web
function titilliumWebFonts() {
    return src(fontPaths.titilliumWeb)
        .pipe(dest(distPath + '/fonts/titillium-web'));
}

function bootstrapItaliaSprites() {
    return src('node_modules/bootstrap-italia/dist/svg/sprite.svg')
        .pipe(dest(distPath + '/svg'));
}

// Copia Chart.js (bundle UMD minificato)
function chartJS() {
    return src('node_modules/chart.js/dist/chart.umd.min.js')
        .pipe(dest(distPath + '/js'));
}

exports.default = parallel(jqueryJS, popperJS, bootstrapItaliaJS, bootstrapItaliaCSS, loraFonts, robotoMonoFonts, titilliumWebFonts, momentJS, momentTimezoneJS, bootstrapItaliaSprites, chartJS);