🗺️ Interactive CDMX Map - Sewer System and Green Areas
📋 Description
Interactive web system that shows the relationship between green areas and the sewer system in Mexico City, highlighting issues like overflows and risk areas.

🚀 Features
Interactive Map: CDMX visualization with Leaflet.js

Information Layers:

Green areas and parks

Sewer network

Flood risk areas

Water absorption capacity

Rain Simulator: Visual precipitation effects

PDF Reports: Statistics report generation

Real-time Statistics: Updated city data

🛠️ Technologies
HTML5, CSS3, JavaScript

Leaflet.js for interactive maps

OpenStreetMap as map base

📁 Project Structure
text
proyecto-cdmx/
│
├── index.html          # Main page
├── styles/
│   └── main.css        # Main styles
├── js/
│   └── app.js          # Application logic
├── img/               # Images and resources
└── README.md          # This file
🎯 How to Change to Another City
1. Modify Center Coordinates
In js/app.js, find and update:

javascript
const mapData = {
    center: [19.4326, -99.1332],  // Change coordinates
    zoom: 12,  // Adjust zoom level
    // ... rest of data
};
2. Update Geographic Data
Replace existing data in mapData:

javascript
parks: [
    {
        name: "New Park",
        coords: [[LAT1, LNG1], [LAT2, LNG2], ...],  // New coordinates
        area: "10",
        trees: 500,
        // ... more properties
    }
    // ... more parks
],
sewers: [
    {
        name: "New Collector",
        coords: [[LAT1, LNG1], [LAT2, LNG2], ...],  // New coordinates
        diameter: "1000 mm",
        // ... more properties
    }
    // ... more sewers
],
// ... more data
3. Data Sources for Other Cities
Open Data: Search local government portals

OpenStreetMap: Export geospatial data

Environmental Institutions: Official hydrological data

4. Reference Coordinates for Mexican Cities
javascript
// Guadalajara
center: [20.6597, -103.3496], zoom: 12

// Monterrey  
center: [25.6866, -100.3161], zoom: 12

// Puebla
center: [19.0414, -98.2063], zoom: 13

// Tijuana
center: [32.5149, -117.0382], zoom: 12
📊 Required Data Structure
Each city needs:

Parks: name, coordinates, area, trees, absorption

Sewers: name, coordinates, diameter, status

Risk Areas: name, coordinates, risk level

University: name, coordinates, population

🚀 Installation and Usage
Prerequisites
Local web server (XAMPP, Live Server, etc.)

Modern browser (Chrome, Firefox, Safari)

Execution
Clone or download the project

Open index.html in a local web server

The CDMX map will load automatically

Quick Local Server
bash
# With Python
python -m http.server 8000

# With Node.js
npx http-server

# With PHP
php -S localhost:8000
🔧 Customization
Colors and Styles
Modify in styles/main.css:

css
.park-color { background-color: #2ecc71; }
.sewer-color { background-color: #3498db; }
.flood-color { background-color: #e74c3c; }
Icons and Markers
In js/app.js, function createCustomIcons():

javascript
park: L.divIcon({
    html: '<div class="custom-icon icon-park">🌳</div>',
    // ... configuration
})
📈 Report Generation
Click "Generate PDF Report"

Select desired options

Browser will open print dialog

Choose "Save as PDF"

🐛 Troubleshooting
Map Not Visible
Check internet connection

Verify Leaflet CSS and JS are loading

Check browser console for errors

Data Not Loading
Verify data structure in app.js

Check valid coordinates

Review JSON syntax

Rain Simulator Not Working
Verify controls are connected

Check console for JavaScript errors

👨‍💻 Author
Developed by Bravo. For inquiries or collaborations, contact through GitHub.

📄 License
Open source project for educational and research purposes.


🗺️ Mapa Interactivo CDMX - Sistema de Alcantarillado y Zonas Verdes
📋 Descripción
Sistema web interactivo que muestra la relación entre las zonas verdes y el sistema de alcantarillado en la Ciudad de México, destacando problemas como desbordamientos y áreas de riesgo.

🚀 Características
Mapa Interactivo: Visualización de CDMX con Leaflet.js

Capas de Información:

Zonas verdes y parques

Red de alcantarillado

Áreas de riesgo de inundación

Capacidad de absorción de agua

Simulador de Lluvia: Efectos visuales de precipitación

Reportes PDF: Generación de reportes con estadísticas

Estadísticas en Tiempo Real: Datos actualizados de la ciudad

🛠️ Tecnologías
HTML5, CSS3, JavaScript

Leaflet.js para mapas interactivos

OpenStreetMap como base de mapas

📁 Estructura del Proyecto
text
proyecto-cdmx/
│
├── index.html          # Página principal
├── styles/
│   └── main.css        # Estilos principales
├── js/
│   └── app.js          # Lógica de la aplicación
├── img/               # Imágenes y recursos
└── README.md          # Este archivo
🎯 Cómo Cambiar a Otra Ciudad
1. Modificar Coordenadas Centrales
En js/app.js, buscar y actualizar:

javascript
const mapData = {
    center: [19.4326, -99.1332],  // Cambiar coordenadas
    zoom: 12,  // Ajustar nivel de zoom
    // ... resto de datos
};
2. Actualizar Datos Geográficos
Reemplazar los datos existentes en mapData:

javascript
parks: [
    {
        name: "Nuevo Parque",
        coords: [[LAT1, LNG1], [LAT2, LNG2], ...],  // Nuevas coordenadas
        area: "10",
        trees: 500,
        // ... más propiedades
    }
    // ... más parques
],
sewers: [
    {
        name: "Nuevo Colector",
        coords: [[LAT1, LNG1], [LAT2, LNG2], ...],  // Nuevas coordenadas
        diameter: "1000 mm",
        // ... más propiedades
    }
    // ... más alcantarillado
],
// ... más datos
3. Fuentes de Datos para Otras Ciudades
Datos Abiertos: Buscar en portales de gobierno local

OpenStreetMap: Exportar datos geoespaciales

Instituciones Ambientales: Datos hidrológicos oficiales

4. Coordenadas de Referencia para Ciudades Mexicanas
javascript
// Guadalajara
center: [20.6597, -103.3496], zoom: 12

// Monterrey  
center: [25.6866, -100.3161], zoom: 12

// Puebla
center: [19.0414, -98.2063], zoom: 13

// Tijuana
center: [32.5149, -117.0382], zoom: 12
📊 Estructura de Datos Requerida
Cada ciudad necesita:

Parques: nombre, coordenadas, área, árboles, absorción

Alcantarillado: nombre, coordenadas, diámetro, estado

Áreas de Riesgo: nombre, coordenadas, nivel de riesgo

Universidad: nombre, coordenadas, población

🚀 Instalación y Uso
Prerrequisitos
Servidor web local (XAMPP, Live Server, etc.)

Navegador moderno (Chrome, Firefox, Safari)

Ejecución
Clonar o descargar el proyecto

Abrir index.html en un servidor web local

El mapa de CDMX se cargará automáticamente

Servidor Local Rápido
bash
# Con Python
python -m http.server 8000

# Con Node.js
npx http-server

# Con PHP
php -S localhost:8000
🔧 Personalización
Colores y Estilos
Modificar en styles/main.css:

css
.park-color { background-color: #2ecc71; }
.sewer-color { background-color: #3498db; }
.flood-color { background-color: #e74c3c; }
Iconos y Marcadores
En js/app.js, función createCustomIcons():

javascript
park: L.divIcon({
    html: '<div class="custom-icon icon-park">🌳</div>',
    // ... configuración
})
📈 Generación de Reportes
Click en "Generar Reporte PDF"

Seleccionar opciones deseadas

El navegador abrirá diálogo de impresión

Elegir "Guardar como PDF"

🐛 Solución de Problemas
Mapa No Se Ve
Verificar conexión a internet

Comprobar que Leaflet CSS y JS se carguen

Revisar consola del navegador para errores

Datos No Cargan
Verificar estructura de datos en app.js

Comprobar coordenadas válidas

Revisar sintaxis JSON

Simulador de Lluvia No Funciona
Verificar que los controles estén conectados

Revisar consola para errores JavaScript

👨‍💻 Autor
Desarrollado por Bravo. Para consultas o colaboraciones, contacta a través de GitHub.

📄 Licencia
Proyecto de código abierto para fines educativos y de investigación.

