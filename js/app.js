// DATOS DEL MAPA - Ciudad de México
const mapData = {
    center: [19.4326, -99.1332],
    zoom: 11,
    
    parks: [
        {
            id: 1,
            name: "Bosque de Chapultepec",
            coords: [
                [19.4225, -99.1842], 
                [19.4235, -99.1832], 
                [19.4215, -99.1822], 
                [19.4205, -99.1832],
                [19.4195, -99.1852],
                [19.4210, -99.1862]
            ],
            area: "686",
            trees: 15000,
            absorption: "Muy Alta",
            facilities: ["Lagos", "Museos", "Zoológico", "Jardines", "Auditorio"],
            recommendations: [
                "Mantener programa de reforestación continua",
                "Ampliar áreas de infiltración natural", 
                "Implementar sistema de captación de agua pluvial"
            ],
            precautions: [
                "Evitar zonas bajas durante lluvias intensas",
                "Respetar cierres temporales por mantenimiento",
                "Cuidado con árboles viejos en tormentas"
            ],
            yearEstablished: "1530"
        },
        {
            id: 2,
            name: "Viveros de Coyoacán",
            coords: [
                [19.3525, -99.1627],
                [19.3535, -99.1617],
                [19.3515, -99.1607],
                [19.3505, -99.1617],
                [19.3495, -99.1637],
                [19.3510, -99.1647]
            ],
            area: "39",
            trees: 2500,
            absorption: "Alta",
            facilities: ["Vivero", "Áreas deportivas", "Caminos", "Invernadero"],
            recommendations: [
                "Mejorar drenaje en áreas recreativas",
                "Ampliar zonas de absorción natural",
                "Instalar sistema de riego por goteo"
            ],
            precautions: [
                "Cuidado con árboles viejos en tormentas",
                "Evitar áreas de cultivo en lluvias"
            ],
            yearEstablished: "1901"
        },
        {
            id: 3,
            name: "Alameda Central",
            coords: [
                [19.4362, -99.1443],
                [19.4372, -99.1433],
                [19.4352, -99.1423],
                [19.4342, -99.1433],
                [19.4332, -99.1453],
                [19.4347, -99.1463]
            ],
            area: "28",
            trees: 1800,
            absorption: "Media",
            facilities: ["Fuentes", "Esculturas", "Andadores", "Bancas"],
            recommendations: [
                "Renovación de sistema de drenaje",
                "Incrementar áreas verdes",
                "Mejorar infiltración en caminos"
            ],
            precautions: [
                "Evitar inundaciones en áreas bajas",
                "Cuidado en calles aledañas durante lluvias"
            ],
            yearEstablished: "1592"
        }
    ],
    
    sewers: [
        {
            id: 1,
            name: "Colector Central CDMX",
            coords: [
                [19.4326, -99.1332],
                [19.4316, -99.1322],
                [19.4306, -99.1312],
                [19.4296, -99.1302],
                [19.4286, -99.1292]
            ],
            diameter: "3.5 metros",
            capacity: "Alta",
            status: "Regular",
            material: "Concreto",
            flowCapacity: "15,000 l/s",
            installationYear: "1975",
            lastMaintenance: "2023",
            recommendations: [
                "Limpieza programada cada 6 meses",
                "Refuerzo en tramos críticos",
                "Monitoreo constante de capacidad"
            ],
            precautions: [
                "Evitar descargas de sólidos",
                "Monitorear niveles en época de lluvias",
                "Mantenimiento preventivo en temporada seca"
            ],
            emergencyProtocol: "En caso de saturación, activar sistema de bombeo de emergencia hacia ríos."
        },
        {
            id: 2,
            name: "Colector Oriente",
            coords: [
                [19.4200, -99.1000],
                [19.4190, -99.0990],
                [19.4180, -99.0980],
                [19.4170, -99.0970]
            ],
            diameter: "2.8 metros",
            capacity: "Media",
            status: "Crítico",
            material: "Concreto",
            flowCapacity: "8,500 l/s",
            installationYear: "1982",
            lastMaintenance: "2021",
            recommendations: [
                "URGENTE: Rehabilitación completa",
                "Ampliar capacidad a 3.2 metros",
                "Refuerzo estructural inmediato"
            ],
            precautions: [
                "ALERTA ROJA: Saturación frecuente",
                "Evitar tránsito pesado en superficie",
                "Monitoreo 24/7 en lluvias"
            ],
            emergencyProtocol: "Protocolo de evacuación en colonias aledañas. Activar bombas auxiliares."
        }
    ],
    
    floodRiskAreas: [
        {
            id: 1,
            name: "Zona Centro Histórico",
            coords: [
                [19.4350, -99.1400],
                [19.4360, -99.1390],
                [19.4340, -99.1380],
                [19.4330, -99.1390],
                [19.4320, -99.1410],
                [19.4335, -99.1420]
            ],
            risk: "Alto",
            lastFlood: "2021-08-15",
            affected: "Comercios y viviendas antiguas",
            depth: "1.2 metros",
            duration: "4-6 horas",
            causes: [
                "Sistema de drenaje antiguo",
                "Sobrepoblación urbana",
                "Falta de áreas de infiltración",
                "Pavimento impermeable"
            ],
            recommendations: [
                "Modernizar sistema de drenaje",
                "Crear jardines de lluvia",
                "Implementar pavimentos permeables",
                "Sistema de bombeo adicional"
            ],
            emergencyMeasures: [
                "Evacuar sótanos y plantas bajas",
                "Activar bombas de emergencia",
                "Cerrar vialidades inundadas",
                "Establecer albergues temporales"
            ],
            prevention: "Mantenimiento constante del drenaje y reforestación urbana en áreas estratégicas."
        },
        {
            id: 2,
            name: "Iztapalapa - Sierra Santa Catarina",
            coords: [
                [19.3500, -99.0500],
                [19.3510, -99.0490],
                [19.3490, -99.0480],
                [19.3480, -99.0490],
                [19.3470, -99.0510],
                [19.3485, -99.0520]
            ],
            risk: "Medio",
            lastFlood: "2022-06-10",
            affected: "Colonias populares y vialidades",
            depth: "50-80 cm",
            duration: "2-4 horas",
            causes: [
                "Escorrentía de cerros",
                "Drenaje insuficiente",
                "Asentamientos irregulares",
                "Falta de infraestructura"
            ],
            recommendations: [
                "Construcción de bordos de contención",
                "Mejorar infraestructura de drenaje",
                "Reforestación de laderas",
                "Sistema de alerta temprana"
            ],
            emergencyMeasures: [
                "Rutas de evacuación alternas",
                "Sistema de alerta temprana",
                "Coordinación con protección civil",
                "Brigadas de rescate"
            ],
            prevention: "Reforestación de áreas naturales y mantenimiento de infraestructura hidráulica."
        }
    ],
    
    university: {
        name: "Universidad Nacional Autónoma de México",
        coords: [
            [19.3320, -99.1882],
            [19.3330, -99.1872],
            [19.3310, -99.1862],
            [19.3300, -99.1872],
            [19.3290, -99.1892],
            [19.3305, -99.1902]
        ],
        population: "~350,000 estudiantes",
        facilities: [
            "Biblioteca Central",
            "Estadio Olímpico",
            "Jardín Botánico",
            "Museos Universitarios",
            "Centros de Investigación",
            "Institutos"
        ],
        environmentalInitiatives: [
            "Programa de sustentabilidad universitaria",
            "Sistema de captación de agua pluvial",
            "Reforestación de áreas verdes",
            "Manejo de residuos sustentable"
        ],
        recommendations: [
            "Ampliar sistema de drenaje pluvial",
            "Implementar más jardines de lluvia",
            "Mejorar infiltración en áreas deportivas",
            "Sistema de recolección de agua"
        ],
        emergencyProtocol: "En caso de inundación, evacuar hacia edificios de concreto en zonas altas del campus. Activar protocolos de seguridad por facultad."
    }
};

// Variables globales
let map;
let layers = {
    parks: L.layerGroup(),
    sewers: L.layerGroup(),
    floodRisk: L.layerGroup(),
    university: L.layerGroup(),
    absorption: L.layerGroup()
};
let rainOverlay = null;

// Crear iconos personalizados
function createCustomIcons() {
    return {
        park: L.divIcon({
            html: '<div class="custom-icon icon-park">🌳</div>',
            className: 'custom-div-icon',
            iconSize: [35, 35],
            iconAnchor: [17, 17]
        }),
        sewer: L.divIcon({
            html: '<div class="custom-icon icon-sewer">🚰</div>',
            className: 'custom-div-icon',
            iconSize: [35, 35],
            iconAnchor: [17, 17]
        }),
        flood: L.divIcon({
            html: '<div class="custom-icon icon-flood">⚠️</div>',
            className: 'custom-div-icon',
            iconSize: [35, 35],
            iconAnchor: [17, 17]
        }),
        tree: L.divIcon({
            html: '<div class="custom-icon icon-tree">🌿</div>',
            className: 'custom-div-icon',
            iconSize: [35, 35],
            iconAnchor: [17, 17]
        }),
        university: L.divIcon({
            html: '<div class="custom-icon icon-university">🏫</div>',
            className: 'custom-div-icon',
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        })
    };
}

// Inicialización del mapa
function initMap() {
    console.log("🚀 Iniciando mapa CDMX...");
    
    try {
        // Crear mapa primero
        map = L.map('map').setView(mapData.center, mapData.zoom);
        
        // Añadir capa base
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        console.log("✅ Mapa base cargado");
        
        // Cargar datos
        loadUniversity();
        loadParks();
        loadSewers(); 
        loadFloodRisk();
        
        // Actualizar estadísticas
        updateStats();
        
        // Configurar eventos
        setupEventListeners();
        
        console.log("✅ Todas las capas cargadas correctamente");
        
    } catch (error) {
        console.error('❌ Error al cargar el mapa:', error);
        // Mostrar error visual
        document.getElementById('map').innerHTML = `
            <div style="display: flex; justify-content: center; align-items: center; height: 100%; background: #f8d7da; color: #721c24;">
                <div style="text-align: center;">
                    <h3>❌ Error al cargar el mapa</h3>
                    <p>${error.message}</p>
                    <button onclick="location.reload()" style="padding: 10px 20px; background: #e74c3c; color: white; border: none; border-radius: 5px; cursor: pointer;">
                        Reintentar
                    </button>
                </div>
            </div>
        `;
    }
}

// Cargar universidad
function loadUniversity() {
    try {
        const icons = createCustomIcons();
        
        // Polígono de la universidad
        const polygon = L.polygon(mapData.university.coords, {
            color: '#9b59b6',
            fillColor: '#9b59b6',
            fillOpacity: 0.2,
            weight: 3,
            dashArray: '5, 5'
        }).bindPopup(`
            <div style="padding: 15px; max-width: 350px;">
                <h3 style="color: #9b59b6; margin-bottom: 10px;">🏫 ${mapData.university.name}</h3>
                
                <div style="margin-bottom: 15px;">
                    <p><strong>📊 Información General:</strong></p>
                    <p>${mapData.university.description || 'Principal universidad de México'}</p>
                    <p><strong>Población:</strong> ${mapData.university.population}</p>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <p><strong>🏗️ Instalaciones:</strong></p>
                    <ul style="padding-left: 20px; margin: 5px 0;">
                        ${mapData.university.facilities.map(facility => `<li>${facility}</li>`).join('')}
                    </ul>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <p><strong>🌱 Iniciativas Ambientales:</strong></p>
                    <ul style="padding-left: 20px; margin: 5px 0;">
                        ${mapData.university.environmentalInitiatives.map(initiative => `<li>${initiative}</li>`).join('')}
                    </ul>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <p><strong>💡 Recomendaciones:</strong></p>
                    <ul style="padding-left: 20px; margin: 5px 0;">
                        ${mapData.university.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                </div>
                
                <div style="background: #fff3cd; padding: 10px; border-radius: 5px; border-left: 4px solid #ffc107;">
                    <p><strong>🚨 Protocolo de Emergencia:</strong></p>
                    <p style="margin: 5px 0; font-size: 0.9em;">${mapData.university.emergencyProtocol}</p>
                </div>
            </div>
        `);
        
        // Marcador de la universidad
        const center = getPolygonCenter(mapData.university.coords);
        const marker = L.marker(center, { icon: icons.university })
            .bindPopup(`<b>${mapData.university.name}</b><br>Centro educativo y de investigación`);
        
        layers.university.addLayer(polygon);
        layers.university.addLayer(marker);
        layers.university.addTo(map);
        
    } catch (error) {
        console.error('Error cargando universidad:', error);
    }
}

// Cargar parques
function loadParks() {
    try {
        const icons = createCustomIcons();
        
        mapData.parks.forEach(park => {
            const center = getPolygonCenter(park.coords);
            const marker = L.marker(center, { icon: icons.park });
            
            const polygon = L.polygon(park.coords, {
                color: '#2ecc71',
                fillColor: '#2ecc71',
                fillOpacity: 0.3,
                weight: 2
            }).bindPopup(`
                <div style="padding: 15px; max-width: 350px;">
                    <h3 style="color: #2ecc71; margin-bottom: 10px;">🌳 ${park.name}</h3>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">
                        <div style="background: #e8f6f3; padding: 8px; border-radius: 5px;">
                            <strong>Área</strong><br>${park.area} hectáreas
                        </div>
                        <div style="background: #e8f6f3; padding: 8px; border-radius: 5px;">
                            <strong>Árboles</strong><br>${park.trees} unidades
                        </div>
                        <div style="background: #e8f6f3; padding: 8px; border-radius: 5px;">
                            <strong>Absorción</strong><br>${park.absorption}
                        </div>
                        <div style="background: #e8f6f3; padding: 8px; border-radius: 5px;">
                            <strong>Establecido</strong><br>${park.yearEstablished}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>🏗️ Instalaciones:</strong></p>
                        <div style="display: flex; flex-wrap: wrap; gap: 5px; margin: 5px 0;">
                            ${park.facilities.map(facility => 
                                `<span style="background: #3498db; color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.8em;">${facility}</span>`
                            ).join('')}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>💡 Recomendaciones de Mejora:</strong></p>
                        <ul style="padding-left: 20px; margin: 5px 0; font-size: 0.9em;">
                            ${park.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div style="background: #fff3cd; padding: 10px; border-radius: 5px; border-left: 4px solid #ffc107;">
                        <p><strong>⚠️ Precauciones:</strong></p>
                        <ul style="padding-left: 20px; margin: 5px 0; font-size: 0.9em;">
                            ${park.precautions.map(precaution => `<li>${precaution}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `);
            
            marker.bindPopup(`<b>${park.name}</b><br>${park.area} hectáreas - ${park.trees} árboles - ${park.absorption} absorción`);
            layers.parks.addLayer(polygon);
            layers.parks.addLayer(marker);
        });
        
        layers.parks.addTo(map);
        
    } catch (error) {
        console.error('Error cargando parques:', error);
    }
}

// Cargar alcantarillado
function loadSewers() {
    try {
        const icons = createCustomIcons();
        
        mapData.sewers.forEach(sewer => {
            const center = getPolylineCenter(sewer.coords);
            const marker = L.marker(center, { icon: icons.sewer });
            
            const lineColor = sewer.status === "Crítico" ? "#e74c3c" : 
                             sewer.status === "Regular" ? "#f39c12" : "#3498db";
            
            const line = L.polyline(sewer.coords, {
                color: lineColor,
                weight: 4,
                opacity: 0.8
            }).bindPopup(`
                <div style="padding: 15px; max-width: 350px;">
                    <h3 style="color: ${lineColor}; margin-bottom: 10px;">🚰 ${sewer.name}</h3>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">
                        <div style="background: #e3f2fd; padding: 8px; border-radius: 5px;">
                            <strong>Diámetro</strong><br>${sewer.diameter}
                        </div>
                        <div style="background: #e3f2fd; padding: 8px; border-radius: 5px;">
                            <strong>Capacidad</strong><br>${sewer.capacity}
                        </div>
                        <div style="background: #e3f2fd; padding: 8px; border-radius: 5px;">
                            <strong>Estado</strong><br>
                            <span style="color: ${lineColor}; font-weight: bold;">${sewer.status}</span>
                        </div>
                        <div style="background: #e3f2fd; padding: 8px; border-radius: 5px;">
                            <strong>Material</strong><br>${sewer.material}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>📊 Especificaciones Técnicas:</strong></p>
                        <p><strong>Capacidad de flujo:</strong> ${sewer.flowCapacity}</p>
                        <p><strong>Año de instalación:</strong> ${sewer.installationYear}</p>
                        <p><strong>Último mantenimiento:</strong> ${sewer.lastMaintenance}</p>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>🔧 Recomendaciones de Mantenimiento:</strong></p>
                        <ul style="padding-left: 20px; margin: 5px 0; font-size: 0.9em;">
                            ${sewer.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>⚠️ Precauciones Operativas:</strong></p>
                        <ul style="padding-left: 20px; margin: 5px 0; font-size: 0.9em;">
                            ${sewer.precautions.map(precaution => `<li>${precaution}</li>`).join('')}
                        </ul>
                    </div>
                    
                    ${sewer.status === "Crítico" ? `
                    <div style="background: #f8d7da; padding: 10px; border-radius: 5px; border-left: 4px solid #e74c3c;">
                        <p><strong>🚨 ALERTA CRÍTICA - Protocolo de Emergencia:</strong></p>
                        <p style="margin: 5px 0; font-size: 0.9em;">${sewer.emergencyProtocol}</p>
                    </div>
                    ` : `
                    <div style="background: #d4edda; padding: 10px; border-radius: 5px; border-left: 4px solid #28a745;">
                        <p><strong>✅ Protocolo Estándar:</strong></p>
                        <p style="margin: 5px 0; font-size: 0.9em;">${sewer.emergencyProtocol}</p>
                    </div>
                    `}
                </div>
            `);
            
            marker.bindPopup(`<b>${sewer.name}</b><br>Estado: ${sewer.status} - ${sewer.diameter}`);
            layers.sewers.addLayer(line);
            layers.sewers.addLayer(marker);
        });
        
        layers.sewers.addTo(map);
        
    } catch (error) {
        console.error('Error cargando alcantarillado:', error);
    }
}

// Cargar áreas de riesgo
function loadFloodRisk() {
    try {
        const icons = createCustomIcons();
        
        mapData.floodRiskAreas.forEach(area => {
            const center = getPolygonCenter(area.coords);
            const marker = L.marker(center, { icon: icons.flood });
            
            const color = area.risk === 'Alto' ? '#e74c3c' : 
                         area.risk === 'Medio' ? '#f39c12' : '#f1c40f';
            
            const polygon = L.polygon(area.coords, {
                color: color,
                fillColor: color,
                fillOpacity: 0.3,
                weight: 2
            }).bindPopup(`
                <div style="padding: 15px; max-width: 350px;">
                    <h3 style="color: ${color}; margin-bottom: 10px;">⚠️ ${area.name}</h3>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">
                        <div style="background: #fdedec; padding: 8px; border-radius: 5px;">
                            <strong>Nivel de Riesgo</strong><br>
                            <span style="color: ${color}; font-weight: bold;">${area.risk}</span>
                        </div>
                        <div style="background: #fdedec; padding: 8px; border-radius: 5px;">
                            <strong>Última Inundación</strong><br>${area.lastFlood}
                        </div>
                        <div style="background: #fdedec; padding: 8px; border-radius: 5px;">
                            <strong>Profundidad Máxima</strong><br>${area.depth}
                        </div>
                        <div style="background: #fdedec; padding: 8px; border-radius: 5px;">
                            <strong>Duración Promedio</strong><br>${area.duration}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>🏘️ Áreas Afectadas:</strong></p>
                        <p>${area.affected}</p>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>🔍 Causas Identificadas:</strong></p>
                        <ul style="padding-left: 20px; margin: 5px 0; font-size: 0.9em;">
                            ${area.causes.map(cause => `<li>${cause}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>💡 Recomendaciones de Mitigación:</strong></p>
                        <ul style="padding-left: 20px; margin: 5px 0; font-size: 0.9em;">
                            ${area.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div style="background: #f8d7da; padding: 10px; border-radius: 5px; border-left: 4px solid #e74c3c;">
                        <p><strong>🚨 Medidas de Emergencia:</strong></p>
                        <ul style="padding-left: 20px; margin: 5px 0; font-size: 0.9em;">
                            ${area.emergencyMeasures.map(measure => `<li>${measure}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div style="background: #fff3cd; padding: 10px; border-radius: 5px; border-left: 4px solid #ffc107; margin-top: 10px;">
                        <p><strong>🛡️ Prevención:</strong></p>
                        <p style="margin: 5px 0; font-size: 0.9em;">${area.prevention}</p>
                    </div>
                </div>
            `);
            
            marker.bindPopup(`<b>${area.name}</b><br>Riesgo: ${area.risk} - Última: ${area.lastFlood}`);
            layers.floodRisk.addLayer(polygon);
            layers.floodRisk.addLayer(marker);
        });
        
        layers.floodRisk.addTo(map);
        
    } catch (error) {
        console.error('Error cargando áreas de riesgo:', error);
    }
}

// Cargar capa de absorción (actualizada)
function loadAbsorptionLayer() {
    try {
        const icons = createCustomIcons();
        
        mapData.parks.forEach(park => {
            const center = getPolygonCenter(park.coords);
            const radius = getAbsorptionRadius(park.trees);
            const marker = L.marker(center, { icon: icons.tree });
            
            const circle = L.circle(center, {
                radius: radius,
                color: '#f39c12',
                fillColor: '#f39c12',
                fillOpacity: 0.2,
                weight: 1
            }).bindPopup(`
                <div style="padding: 15px; max-width: 350px;">
                    <h3 style="color: #f39c12; margin-bottom: 10px;">💧 Capacidad de Absorción</h3>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">
                        <div style="background: #fef5e7; padding: 8px; border-radius: 5px;">
                            <strong>Zona</strong><br>${park.name}
                        </div>
                        <div style="background: #fef5e7; padding: 8px; border-radius: 5px;">
                            <strong>Nivel</strong><br>${park.absorption}
                        </div>
                        <div style="background: #fef5e7; padding: 8px; border-radius: 5px;">
                            <strong>Árboles</strong><br>${park.trees}
                        </div>
                        <div style="background: #fef5e7; padding: 8px; border-radius: 5px;">
                            <strong>Radio</strong><br>${(radius/100).toFixed(1)} m
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>📊 Impacto en Infiltración:</strong></p>
                        <p>Esta zona puede absorber aproximadamente <strong>${Math.round(radius * 0.8)} litros</strong> de agua por evento de lluvia moderada.</p>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <p><strong>💡 Recomendaciones para Mejorar Absorción:</strong></p>
                        <ul style="padding-left: 20px; margin: 5px 0; font-size: 0.9em;">
                            ${park.recommendations.filter(rec => 
                                rec.toLowerCase().includes('reforestación') || 
                                rec.toLowerCase().includes('absorción') ||
                                rec.toLowerCase().includes('agua') ||
                                rec.toLowerCase().includes('infiltración')
                            ).slice(0, 3).map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div style="background: #d4edda; padding: 10px; border-radius: 5px; border-left: 4px solid #28a745;">
                        <p><strong>✅ Beneficios Ambientales:</strong></p>
                        <ul style="padding-left: 20px; margin: 5px 0; font-size: 0.9em;">
                            <li>Reduce escorrentía superficial en ${Math.round(radius * 0.6)}%</li>
                            <li>Recarga mantos acuíferos</li>
                            <li>Mejora calidad del aire</li>
                            <li>Reduce efecto isla de calor</li>
                        </ul>
                    </div>
                </div>
            `);
            
            marker.bindPopup(`Capacidad absorción: ${park.name} - Nivel: ${park.absorption}`);
            layers.absorption.addLayer(circle);
            layers.absorption.addLayer(marker);
        });
        
        return layers.absorption;
        
    } catch (error) {
        console.error('Error cargando capa de absorción:', error);
        return layers.absorption;
    }
}

// Funciones auxiliares básicas
function getPolygonCenter(coords) {
    const lat = coords.reduce((sum, coord) => sum + coord[0], 0) / coords.length;
    const lng = coords.reduce((sum, coord) => sum + coord[1], 0) / coords.length;
    return [lat, lng];
}

function getPolylineCenter(coords) {
    const middleIndex = Math.floor(coords.length / 2);
    return coords[middleIndex];
}

function getAbsorptionRadius(trees) {
    return Math.min(trees * 2, 500); // Radio máximo de 500 metros
}

// Función para estadísticas
function calculateStats() {
    const totalTrees = mapData.parks.reduce((sum, park) => sum + park.trees, 0);
    const totalArea = mapData.parks.reduce((sum, park) => sum + parseInt(park.area), 0);
    
    return {
        parksCount: mapData.parks.length,
        sewersLength: (mapData.sewers.length * 2.5).toFixed(1),
        riskAreas: mapData.floodRiskAreas.length,
        absorptionRate: Math.round((mapData.parks.reduce((sum, park) => {
            const rates = { "Muy Alta": 90, "Alta": 80, "Media": 60, "Baja": 30 };
            return sum + (rates[park.absorption] || 50);
        }, 0) / mapData.parks.length)),
        totalTrees: totalTrees,
        totalArea: totalArea
    };
}

// Actualizar estadísticas
function updateStats() {
    try {
        const stats = calculateStats();
        document.getElementById('parks-count').textContent = stats.parksCount;
        document.getElementById('sewers-length').textContent = stats.sewersLength;
        document.getElementById('risk-areas').textContent = stats.riskAreas;
        document.getElementById('absorption-rate').textContent = stats.absorptionRate;
        document.getElementById('total-trees').textContent = stats.totalTrees;
        document.getElementById('total-area').textContent = stats.totalArea;
    } catch (error) {
        console.error('Error actualizando estadísticas:', error);
    }
}

// Sistema de lluvia visual
function simulateRainEffect(intensity) {
    try {
        // Limpiar lluvia anterior
        resetRainEffect();
        
        if (intensity === 0) return;
        
        // Crear overlay de lluvia
        rainOverlay = L.rectangle(map.getBounds(), {
            color: '#3498db',
            fillColor: '#3498db',
            fillOpacity: intensity / 300,
            weight: 0,
            interactive: false
        }).addTo(map);
        
    } catch (error) {
        console.error('Error simulando lluvia:', error);
    }
}

function resetRainEffect() {
    try {
        if (rainOverlay) {
            map.removeLayer(rainOverlay);
            rainOverlay = null;
        }
    } catch (error) {
        console.error('Error reseteando lluvia:', error);
    }
}

// Clima actual de CDMX (simulado)
function getCurrentWeather() {
    const temperature = Math.round(Math.random() * 8 + 16); // 16-24°C
    const humidity = Math.round(Math.random() * 40 + 40); // 40-80%
    const precipitation = Math.random() > 0.7 ? (Math.random() * 15).toFixed(1) : 0;
    const windSpeed = Math.round(Math.random() * 15 + 5); // 5-20 km/h
    
    return {
        temperature: temperature,
        humidity: humidity,
        precipitation: precipitation,
        windSpeed: windSpeed,
        condition: precipitation > 0 ? 'Lluvioso' : humidity > 70 ? 'Nublado' : 'Soleado'
    };
}

function updateWeatherDisplay() {
    try {
        const weather = getCurrentWeather();
        
        document.getElementById('current-temp').textContent = weather.temperature;
        document.getElementById('current-humidity').textContent = weather.humidity;
        document.getElementById('current-precipitation').textContent = weather.precipitation;
        document.getElementById('current-wind').textContent = weather.windSpeed;
        
        // Aplicar efecto de lluvia si hay precipitación
        const rainIntensity = weather.precipitation * 10;
        simulateRainEffect(rainIntensity);
        
        // Actualizar slider
        document.getElementById('rain-intensity').value = rainIntensity;
        document.getElementById('rain-value').textContent = rainIntensity + '%';
        
        showReportStatus(`🌤️ Clima actual CDMX: ${weather.condition} - ${weather.temperature}°C`, 'info');
        
    } catch (error) {
        console.error('Error actualizando clima:', error);
    }
}

// Sistema de Reportes PDF
function generatePDFReport() {
    try {
        const includeStats = document.getElementById('include-stats').checked;
        const includeRecommendations = document.getElementById('include-recommendations').checked;
        
        const stats = calculateStats();
        const weather = getCurrentWeather();
        
        // Crear contenido HTML para el PDF
        const content = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <title>Reporte Ecológico - CDMX</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        margin: 40px; 
                        line-height: 1.6;
                        color: #333;
                    }
                    .header { 
                        text-align: center; 
                        border-bottom: 3px solid #3498db;
                        padding-bottom: 20px;
                        margin-bottom: 30px;
                    }
                    .section { 
                        margin-bottom: 30px; 
                        padding: 20px;
                        background: #f8f9fa;
                        border-radius: 8px;
                    }
                    table { 
                        width: 100%; 
                        border-collapse: collapse; 
                        margin: 15px 0;
                    }
                    th, td { 
                        border: 1px solid #ddd; 
                        padding: 12px; 
                        text-align: left;
                    }
                    th { 
                        background: #3498db; 
                        color: white;
                    }
                    .footer {
                        margin-top: 30px;
                        text-align: center;
                        color: #666;
                        font-size: 0.9em;
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>🌍 Reporte Ecológico - Ciudad de México</h1>
                    <p><strong>Generado el:</strong> ${new Date().toLocaleDateString()}</p>
                </div>
                
                ${includeStats ? `
                <div class="section">
                    <h2>📊 Estadísticas de la CDMX</h2>
                    <table>
                        <tr>
                            <th>Métrica</th>
                            <th>Valor</th>
                            <th>Unidad</th>
                        </tr>
                        <tr><td>Zonas Verdes</td><td>${stats.parksCount}</td><td>unidades</td></tr>
                        <tr><td>Área Total Verde</td><td>${stats.totalArea}</td><td>hectáreas</td></tr>
                        <tr><td>Total Árboles</td><td>${stats.totalTrees}</td><td>unidades</td></tr>
                        <tr><td>Red de Alcantarillado</td><td>${stats.sewersLength}</td><td>kilómetros</td></tr>
                        <tr><td>Áreas de Riesgo</td><td>${stats.riskAreas}</td><td>unidades</td></tr>
                        <tr><td>Absorción Natural</td><td>${stats.absorptionRate}</td><td>%</td></tr>
                    </table>
                </div>
                ` : ''}
                
                <div class="section">
                    <h2>🌤️ Clima Actual - CDMX</h2>
                    <p><strong>Temperatura:</strong> ${weather.temperature}°C</p>
                    <p><strong>Humedad:</strong> ${weather.humidity}%</p>
                    <p><strong>Precipitación:</strong> ${weather.precipitation} mm/h</p>
                    <p><strong>Viento:</strong> ${weather.windSpeed} km/h</p>
                    <p><strong>Condición:</strong> ${weather.condition}</p>
                </div>
                
                ${includeRecommendations ? `
                <div class="section">
                    <h2>💡 Recomendaciones Generales</h2>
                    <h3>Para Zonas Verdes:</h3>
                    <ul>
                        <li>Mantener programas de reforestación continua</li>
                        <li>Implementar sistemas de captación de agua pluvial</li>
                        <li>Ampliar áreas de infiltración natural</li>
                    </ul>
                    
                    <h3>Para Sistema de Alcantarillado:</h3>
                    <ul>
                        <li>Limpieza programada cada 6 meses</li>
                        <li>Refuerzo en tramos críticos</li>
                        <li>Monitoreo constante de capacidad</li>
                    </ul>
                    
                    <h3>Para Áreas de Riesgo:</h3>
                    <ul>
                        <li>Modernizar sistema de drenaje</li>
                        <li>Crear jardines de lluvia</li>
                        <li>Implementar pavimentos permeables</li>
                    </ul>
                </div>
                ` : ''}
                
                <div class="footer">
                    <p>Reporte generado automáticamente por el Sistema de Monitoreo Ecológico de la Ciudad de México</p>
                    <p>Datos de referencia - Para uso informativo y educativo</p>
                </div>
            </body>
            </html>
        `;
        
        // Abrir ventana para imprimir/guardar como PDF
        const printWindow = window.open('', '_blank');
        printWindow.document.write(content);
        printWindow.document.close();
        
        // Esperar a que cargue el contenido y luego imprimir
        setTimeout(() => {
            printWindow.focus();
            printWindow.print();
        }, 500);
        
        showReportStatus('✅ Reporte PDF generado. Use la opción de imprimir y seleccione "Guardar como PDF".', 'success');
        
    } catch (error) {
        showReportStatus('❌ Error generando reporte: ' + error.message, 'error');
    }
}

function showReportStatus(message, type) {
    try {
        const statusElement = document.getElementById('report-status');
        statusElement.textContent = message;
        statusElement.className = `report-status ${type}`;
        
        setTimeout(() => {
            statusElement.textContent = '';
            statusElement.className = 'report-status';
        }, 5000);
    } catch (error) {
        console.error('Error mostrando estado:', error);
    }
}

// Configurar eventos
function setupEventListeners() {
    try {
        // Control de capas
        document.getElementById('parks-layer').addEventListener('change', function(e) {
            if (e.target.checked) {
                map.addLayer(layers.parks);
            } else {
                map.removeLayer(layers.parks);
            }
        });
        
        document.getElementById('sewers-layer').addEventListener('change', function(e) {
            if (e.target.checked) {
                map.addLayer(layers.sewers);
            } else {
                map.removeLayer(layers.sewers);
            }
        });
        
        document.getElementById('flood-layer').addEventListener('change', function(e) {
            if (e.target.checked) {
                map.addLayer(layers.floodRisk);
            } else {
                map.removeLayer(layers.floodRisk);
            }
        });
        
        // Capa de absorción
        document.getElementById('absorption-layer').addEventListener('change', function(e) {
            if (e.target.checked) {
                loadAbsorptionLayer().addTo(map);
            } else {
                map.removeLayer(layers.absorption);
            }
        });
        
        // Control de lluvia
        document.getElementById('rain-intensity').addEventListener('input', function(e) {
            const intensity = parseInt(e.target.value);
            document.getElementById('rain-value').textContent = intensity + '%';
            simulateRainEffect(intensity);
        });
        
        document.getElementById('simulate-rain').addEventListener('click', function() {
            document.getElementById('rain-intensity').value = 85;
            document.getElementById('rain-value').textContent = '85%';
            simulateRainEffect(85);
            showReportStatus('🌧️ Simulando lluvia intensa del 85%', 'info');
        });
        
        document.getElementById('reset-simulation').addEventListener('click', function() {
            document.getElementById('rain-intensity').value = 0;
            document.getElementById('rain-value').textContent = '0%';
            resetRainEffect();
            showReportStatus('🔄 Simulación reiniciada', 'info');
        });
        
        // Clima actual
        document.getElementById('get-weather').addEventListener('click', updateWeatherDisplay);
        
        // Reportes
        document.getElementById('generate-pdf').addEventListener('click', generatePDFReport);
        
    } catch (error) {
        console.error('Error configurando eventos:', error);
    }
}

// Inicializar cuando cargue la página
document.addEventListener('DOMContentLoaded', function() {
    console.log("📄 Página cargada - Iniciando aplicación CDMX");
    initMap();
});

// Manejar errores globales
window.addEventListener('error', function(e) {
    console.error('❌ Error global:', e.error);
});