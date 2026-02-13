// ANGELO
module.exports = {
    testEnvironment: 'jsdom',
    coverageDirectory: 'coverage',
    coverageReporters: ['lcov', 'text'],
    testMatch: ['**/__tests__/**/*.js?(x)', '**/?(*.)+(spec|test).js?(x)'],
    collectCoverage: true,
    // Specifica i file per i quali raccogliere la copertura
    collectCoverageFrom: [
       'ActivityPayPensFEWeb/src/main/resources/static/js/**/*.js',
       '!ActivityPayPensFEWeb/src/main/resources/static/__tests__/**/*.js'
    ],
    // Contiene i pattern dei percorsi da ignorare durante la raccolta della copertura
    coveragePathIgnorePatterns: [
        '/node_modules/',
        '/coverage/',
        'ActivityPayPensFEWeb/src/main/resources/static/__tests__/'
    ],
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
 };

// module.exports = {
//    testEnvironment: 'jsdom',
//    coverageDirectory: 'coverage',
//    coverageReporters: ['json', 'lcov', 'text', 'clover'],
//    testMatch: ['**/ActivityPayPensFEWeb/src/main/resources/static/__tests__/**/*.js?(x)', '**/ActivityPayPensFEWeb/src/main/resources/static/?(*.)+(spec|test).js?(x)'],
//    collectCoverage: true,
//    collectCoverageFrom: ['ActivityPayPensFEWeb/src/main/resources/static/js/**/*.js'],
//    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
// };
