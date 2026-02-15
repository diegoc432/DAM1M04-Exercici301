const express = require('express');
const hbs = require('hbs');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Cargar datos JSON
const siteData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/site.json'), 'utf8'));
const citiesData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/cities.json'), 'utf8'));
const countriesData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/countries.json'), 'utf8'));

// Configuración de Handlebars
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
hbs.registerPartials(path.join(__dirname, 'views/partials'));
app.use(express.static(path.join(__dirname, '../public')));

// --- D) HELPER OBLIGATORI: lte ---
hbs.registerHelper('lte', function (a, b) {
    return a <= b;
});

// --- B) RUTA / ---
app.get('/', (req, res) => {
    res.render('index', siteData);
});

// --- C) RUTA /informe ---
app.get('/informe', (req, res) => {
    // Combinamos los datos en un solo objeto para la plantilla
    const combinedData = {
        site: siteData,
        cities: citiesData.cities,
        countries: countriesData.countries // Para el lookup
    };
    res.render('informe', combinedData);
});

app.listen(PORT, () => {
    console.log(`Servidor funcionant a http://localhost:${PORT}`);
});