const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.db');

// ============================================
// PEGA AQUÍ LAS NUEVAS PREGUNTAS DE CHATGPT
const nuevasPreguntas = [
 
  ["Según UNE-EN ISO 17637, la iluminancia mínima obligatoria sin ayudas ópticas es:", "350 lux", "500 lux", "200 lux", "1000 lux", "A", "ISO 17637 establece 350 lux como valor mínimo obligatorio, recomendando 500 lux.", "Soldadura"],
  ["Un rayo pasa del vidrio (n=1,52) al aire con ángulo de incidencia 42°. ¿Ocurre reflexión total interna?", "Sí", "No", "Solo reflexión", "Solo refracción", "A", "Ángulo crítico vidrio-aire ≈ 41,1°. Como 42° > 41,1° → reflexión total interna.", "Soldadura"],
  ["Una fuente puntual de 80.000 cd está a 8 m. ¿Cuántos lux produce?", "1250 lux", "1000 lux", "1500 lux", "800 lux", "A", "E = 80 000 / 8² = 80 000 / 64 = 1250 lux.", "Soldadura"],
  ["Para pasar de 400 lux a 1600 lux con la misma fuente, la distancia debe reducirse a:", "La mitad", "Un tercio", "Un cuarto", "Dos tercios", "A", "E ∝ 1/d² → si E ×4 → d /2.", "Soldadura"],
  ["El defecto 1041 según ISO 6520-1 es:", "Grieta longitudinal en cordón", "Grieta transversal", "Grieta en cráter", "Grieta en ZAT", "A", "1041: Grieta longitudinal en el cordón de soldadura.", "Soldadura"],
  ["En nivel B de ISO 5817, la concavidad máxima de raíz permitida es:", "0,1 t + 1 mm (máx 3 mm)", "0,2 t", "No permitida", "0,05 t", "A", "Criterio específico para concavidad de raíz (505) en nivel B.", "Soldadura"],
  ["¿Qué defecto está siempre prohibido en ASME Section VIII?", "Grietas y falta de fusión completa", "Poros < 3 mm", "Mordedura < 1 mm", "Exceso de penetración", "A", "Criterios de aceptación UW-51/UW-52: cero tolerancia a defectos planares.", "Soldadura"],
  ["La distancia máxima de visión directa según UNE-EN ISO 17637 es:", "600 mm", "1000 mm", "400 mm", "200 mm", "A", "Máximo 600 mm con ángulo mínimo 30°.", "Soldadura"],
  ["¿Qué videoscopio permite medición automática de longitud, área y profundidad?", "Modelos con software 3D (Olympus IPLEX NX, GE Mentor Visual iQ)", "Fibroscopio estándar", "Endoscopio rígido", "Cámara USB", "A", "Sistemas avanzados con medición por fase o estéreo 3D.", "Soldadura"],
  ["La ley de la reflexión establece que el ángulo de incidencia es igual al ángulo de:", "Reflexión", "Refracción", "Transmisión", "Dispersión", "A", "Principio fundamental: i = r.", "Soldadura"],
  ["Un inspector de 48 años necesita +2,25 D para ver a 40 cm. ¿Qué potencia tiene su corrección actual para lejos?", "Probablemente -1,00 D a -2,00 D", "+2,25 D total", "+4,50 D", "0,00 D", "A", "Presbicia +2,25 D → corrección de lejos suele ser miopía leve a moderada.", "Soldadura"],
  ["Según AWS D1.1, la mordedura máxima permitida en estructuras es:", "1/16 in (1,6 mm) o 0,1 t", "3 mm", "0,5 mm", "Sin límite", "A", "AWS D1.1 Table 6.1: undercut ≤ 1 mm o 0,1 t (máx 2 mm en algunos casos).", "Soldadura"],
  ["El defecto 2015 según ISO 6520-1 es:", "Poros en cadena alineada", "Poros en racimo", "Poros superficiales", "Worm-hole", "A", "2015: Poros alineados o en cadena.", "Soldadura"],
  ["En soldadura TIG de níquel, el color verde indica:", "Contaminación por cobre o oxidación severa", "Buena protección", "Temperatura baja", "Protección perfecta", "A", "Color verde = contaminación grave (generalmente cobre).", "Soldadura"],
  ["El deslumbramiento por discapacidad se elimina principalmente con:", "Pantallas antirreflejos y luz difusa", "Luz más intensa", "Luz rasante", "Luz UV", "A", "Reducción del contraste entre fuente y fondo.", "Soldadura"],
  ["El defecto 502 según ISO 6520-1 es:", "Exceso de penetración", "Falta de penetración", "Concavidad de raíz", "Succión", "A", "502: Exceso de penetración (excessive penetration).", "Soldadura"],
  ["¿Qué tipo de articulación permite girar la punta del videoscopio 360° sin rotar el cuerpo?", "Articulación 4-way + rotación de inserción", "Solo 2-way", "Solo joystick", "No es posible", "A", "Combinación 4-way + rotación axial.", "Soldadura"],
  ["El índice de refracción del plástico PMMA usado en fibras ópticas es:", "≈ 1,49", "1,33", "1,52", "1,76", "A", "PMMA estándar: n ≈ 1,49.", "Soldadura"],
  ["¿Qué proceso permite soldar espesores muy finos con mínima distorsión visual?", "GTAW pulsado de baja energía", "SMAW", "FCAW", "SAW", "A", "TIG pulsado es ideal para chapas delgadas.", "Soldadura"],
  ["La distancia mínima recomendada ojo-monitor en inspección remota prolongada es:", "50 cm", "20 cm", "1 m", "10 cm", "A", "Recomendación ergonómica ISO 9241.", "Soldadura"],
  ["El defecto 616 según ISO 6520-1 es:", "Irregularidad de la superficie del cordón", "Rugoso", "Mordedura", "Salpicadura", "A", "616: Ondulaciones o ripple excesivo.", "Soldadura"],
  ["En nivel C de ISO 5817, la desalineación máxima es:", "0,2 t + 1 mm", "0,1 t", "0,15 t", "0,25 t", "A", "Nivel C permite mayor desalineación que B.", "Soldadura"],
  ["¿Qué iluminación maximiza la percepción del relieve en cordones multicapa?", "Luz rasante lateral desde dos direcciones opuestas", "Luz cenital", "Luz difusa", "UV", "A", "Iluminación cruzada rasante resalta capas.", "Soldadura"],
  ["El ángulo crítico del diamante (n=2,42) al aire es:", "24,4°", "41,8°", "48,6°", "30°", "A", "c = arcsin(1/2,42) ≈ 24,4°.", "Soldadura"],
  ["En acero inoxidable 321, el color violeta indica temperatura de:", "≈ 800-850 °C", "400 °C", "600 °C", ">1000 °C", "A", "Violeta oscuro = riesgo de sensibilización.", "Soldadura"],
  ["La galga más usada para medir ángulo de bisel y separación de raíz es:", "Galga de preparación de juntas o Hi-Lo gauge", "Regla", "Calibrador", "Lupa", "A", "Herramienta específica con escala de ángulos y separación.", "Soldadura"],
  ["¿Qué norma europea fue sustituida por ISO 5817?", "EN 25817", "EN 970", "EN 1318", "EN 287", "A", "EN 25817 → ISO 5817 (niveles de calidad B, C, D).", "Soldadura"],
  ["El defecto 513 según ISO 6520-1 es:", "Hundimiento superficial (shrinkage groove)", "Mordedura", "Concavidad", "Crater pipe", "A", "513: Canal de contracción lateral.", "Soldadura"],
  ["¿Qué tipo de visión se usa al inspeccionar con linterna de 50.000 lux?", "Visión fotópica", "Mesópica", "Escotópica", "Periférica", "A", "Alta luminancia = conos dominan completamente.", "Soldadura"],
  ["Una lámpara LED de 100 W y 140 lm/W emite aproximadamente:", "14.000 lúmenes", "10.000 lúmenes", "20.000 lúmenes", "8.000 lúmenes", "A", "Φ = 100 × 140 = 14.000 lm.", "Soldadura"],
  ["¿Qué defecto es típico en soldadura horizontal sobre vertical (2F) con SMAW?", "Exceso de convexidad y goteo", "Falta de penetración", "Porosidad", "Mordedura", "A", "Gravedad provoca abombamiento del cordón.", "Soldadura"],
  ["En ISO 5817 nivel B para t = 15 mm, el refuerzo máximo es:", "≈ 3,5 mm", "5 mm", "2 mm", "4 mm", "A", "1 mm + 0,1 t = 1 + 1,5 = 2,5 mm → límite práctico 3-3,5 mm.", "Soldadura"],
  ["¿Qué equipo permite inspeccionar soldaduras en el interior de un tubo de 1” y 15 m de largo?", "Videoscopio de 3,9 mm con 15 m de longitud", "Endoscopio rígido", "Fibroscopio 6 mm", "Lupa", "A", "Solo videoscopios flexibles largos y delgados.", "Soldadura"],
  ["La aberración de curvatura de campo en lupas produce:", "Zona central nítida y periferia desenfocada en el mismo plano", "Colores", "Distorsión", "Coma", "A", "El plano focal es curvo, no plano.", "Soldadura"],
  ["En GMAW de acero inoxidable, el cordón negro y mate indica:", "Falta total de gas de protección", "Buena protección", "Corriente baja", "Gas correcto", "A", "Sin gas → oxidación severa y cordón negro.", "Soldadura"],
  ["El rango de visión escotópica es:", "< 0,001 cd/m²", "0,001-3 cd/m²", "> 3 cd/m²", "3-1000 cd/m²", "A", "Visión de bastones pura.", "Soldadura"],
  ["¿Qué defecto aparece como puntos brillantes en TIG de aluminio?", "Inclusiones de tungsteno", "Porosidad", "Oxidación", "Falta de fusión", "A", "Partículas de W fundido brillan al pulir.", "Soldadura"],
  ["La profundidad de campo típica de un videoscopio de 4 mm es:", "2-80 mm", "1-5 mm", "100-500 mm", "0,5-2 mm", "A", "DOF estándar en modelos pequeños.", "Soldadura"],
  ["Según EN 1090-2 EXC3, el nivel de calidad mínimo exigido es:", "Nivel B (o B+ en algunos casos)", "Nivel C", "Nivel D", "Sin requisito", "A", "EXC3 y EXC4 suelen exigir nivel B de ISO 5817.", "Soldadura"],
  ["El defecto 522 según ISO 6520-1 es:", "Refuerzo insuficiente o concavidad de cara", "Exceso de convexidad", "Mordedura", "Irregularidad", "A", "522: Cara del cordón cóncava.", "Soldadura"],
  ["¿Qué luz resalta mejor las transiciones entre pasadas multicapa?", "Luz rasante lateral", "Luz cenital", "Luz difusa", "UV", "A", "Las sombras marcan escalones entre pasadas.", "Soldadura"],
  ["Una lupa de 12 dioptrías tiene distancia focal de:", "8,33 cm", "10 cm", "6,25 cm", "12 cm", "A", "f = 100 / 12 ≈ 8,33 cm.", "Soldadura"],
  ["En ISO 5817 nivel D, el tamaño máximo de poro individual es:", "0,4 s o 4 mm", "0,3 s o 3 mm", "0,2 s o 2 mm", "0,5 s", "A", "Nivel D es el más permisivo.", "Soldadura"],
  ["¿Qué causa el patrón 'en espiga de pescado' en el cordón?", "Oscilación en zigzag muy rápida", "Avance lento", "Corriente baja", "Gas insuficiente", "A", "Típico de oscilación tipo Christmas tree.", "Soldadura"],
  ["El campo de visión típico de un endoscopio frontal es:", "0° (directo)", "90°", "45°", "120°", "A", "0° = visión frontal directa.", "Soldadura"],
  ["¿Qué norma europea regula soldaduras en estructuras de aluminio?", "UNE-EN 1090-3", "UNE-EN 1090-2", "UNE-EN 15085", "UNE-EN ISO 5817", "A", "EN 1090-3 específica para aluminio.", "Soldadura"],
  ["En ISO 5817, una indicación lineal > 25 mm se considera:", "Defecto largo (criterios más estrictos)", "Aceptable", "Porosidad", "No evaluable", "A", "Indicaciones > 25 mm tienen criterios especiales.", "Soldadura"],
  ["¿Qué célula retinal es responsable de la visión de alta resolución?", "Conos en la fóvea", "Bastones", "Células ganglionares", "Células bipolares", "A", "Máxima densidad de conos en fóvea.", "Soldadura"],
  ["El defecto 402 según ISO 6520-1 es:", "Penetración incompleta", "Falta de fusión", "Inclusión", "Grieta", "A", "402: Incomplete root penetration.", "Soldadura"],
  ["¿Qué proceso requiere más control visual durante la soldadura de raíz?", "Soldadura de un solo lado sin respaldo", "Con respaldo permanente", "Doble lado", "Con respaldo consumible", "A", "La calidad depende 100 % del operario.", "Soldadura"],
  ["Una superficie a 30° de la normal recibe luz. Su iluminancia es el __ % de la máxima:", "86,6 %", "50 %", "70,7 %", "100 %", "A", "cos 30° = 0,866.", "Soldadura"],
  ["El defecto 501 según ISO 6520-1 es:", "Mordedura (undercut)", "Exceso de penetración", "Falta de penetración", "Concavidad", "A", "501: Undercut o mordedura.", "Soldadura"],
  ["El videoscopio más delgado con articulación comercial es de:", "2,4 mm", "4,0 mm", "6,0 mm", "1,0 mm", "A", "Modelos industriales con 4-way: 2,4-2,8 mm.", "Soldadura"],
  ["¿Qué norma sustituyó a EN 1011-1/2/3/4?", "Siguen vigentes, pero complementadas por ISO 5817", "ISO 17637", "ISO 6520-1", "ISO 9712", "A", "EN 1011 siguen siendo referencia para procedimientos.", "Soldadura"],
  ["¿Qué causa el típico 'cráter con tubería'?", "Corte brusco del arco sin relleno", "Corriente baja", "Velocidad alta", "Gas insuficiente", "A", "Contracción genera cavidad central.", "Soldadura"],
  ["La distancia mínima de UV-A a la pieza en penetrantes fluorescentes es:", "No hay mínimo, pero típica 200-400 mm", "50 mm", "1 m", "10 cm", "A", "Distancia de trabajo habitual 20-40 cm.", "Soldadura"],
  ["El defecto 'cold shut' se clasifica como:", "401 o 304", "201", "502", "617", "A", "Falta de fusión o solape frío.", "Soldadura"],
  ["La distancia de trabajo típica de un microscopio portátil de 50x es:", "5-15 mm", "50-100 mm", "200-300 mm", "1 m", "A", "Microscopios de alta magnificación tienen DOF muy corta.", "Soldadura"],
  ["La reflectancia típica del acero inoxidable 316 pulido espejo es:", "< 10 %", "30-50 %", "70-90 %", "50-60 %", "A", "Superficie altamente especular, baja reflectancia difusa.", "Soldadura"],
  ["¿Qué proceso genera más oxidación visible en la cara opuesta sin purga?", "GMAW", "TIG", "SMAW", "SAW", "A", "MIG sin gas de respaldo oxida fuertemente.", "Soldadura"],
  ["El ángulo de Brewster para vidrio-aire (n=1,5) es aproximadamente:", "56,7°", "41,8°", "45°", "33,7°", "A", "tan p = n → p = arctan(1,5) ≈ 56,7°.", "Soldadura"],
  ["¿Qué código americano tiene criterios visuales más estrictos que AWS D1.1?", "ASME Section VIII Div. 2", "AWS D1.1", "API 650", "B31.3", "A", "Div. 2 es más exigente en VT y NDT.", "Soldadura"],
  ["La separación mínima entre dos mordeduras para evaluarlas por separado es:", "3 veces la longitud de la mayor", "1 mm", "10 mm", "No hay", "A", "Criterio de separación en la mayoría de normas.", "Soldadura"],
  ["¿Qué luz produce sombras más definidas y duras?", "Fuente puntual pequeña", "Fuente extensa", "Luz difusa", "Luz natural nublada", "A", "Fuente puntual = sombras netas.", "Soldadura"],
  ["El defecto 520 según ISO 6520-1 es:", "Transición angular insuficiente en cara", "Asimetría", "Garganta baja", "Ángulo bajo", "A", "520: Falta de transición suave en los bordes.", "Soldadura"],
  ["¿Qué proceso es más propenso a hundimiento en placas gruesas?", "SAW de una sola pasada", "TIG", "SMAW", "GMAW", "A", "Alta aportación + contracción genera hundimiento.", "Soldadura"],
  ["Una lupa de 5 dioptrías tiene distancia focal de:", "20 cm", "10 cm", "25 cm", "40 cm", "A", "f = 100 / 5 = 20 cm.", "Soldadura"],
  ["¿Qué indica un cordón TIG de titanio plateado brillante?", "Protección perfecta con argón", "Oxidación leve", "Contaminación", "Sobrecalentamiento", "A", "Color ideal = protección excelente.", "Soldadura"],
  ["En nivel B, la longitud máxima permitida de mordedura continua es:", "100 mm", "50 mm", "200 mm", "Ilimitada", "A", "> 100 mm o 10 % de longitud = inaceptable en nivel B.", "Soldadura"],
  ["¿Qué videoscopio permite grabación en 4K y medición 3D simultánea?", "Olympus IPLEX NX o GX", "Fibroscopio", "Endoscopio rígido", "Lupa digital", "A", "Modelos tope de gama con medición 3D integrada.", "Soldadura"],
  ["La inspección visual de soldaduras en servicio incluye obligatoriamente:", "Búsqueda de grietas, corrosión y deformación", "Solo limpieza", "Solo pintura", "Nada", "A", "Objetivo: detectar degradación en servicio.", "Soldadura"],
  ["¿Qué defecto tiene tolerancia cero en API 570 (tuberías en servicio)?", "Grietas activas", "Poros", "Mordedura", "Exceso de penetración", "A", "Criterio de integridad: grietas = reparación inmediata.", "Soldadura"],
  ["El aumento de una lupa con el ojo acomodado al máximo es:", "1 + 25/f(cm)", "25/f(cm)", "100/f(cm)", "f(cm)/25", "A", "Aumento máximo = 1 + D/4.", "Soldadura"],
  ["¿Qué luz ayuda más a inspectores con protanopia?", "Luz con IRC extremadamente alto (> 98)", "Luz cálida", "Luz azul", "No hay ayuda", "A", "Alto IRC mejora la distinción rojo-verde.", "Soldadura"],
  ["¿Qué proceso tiene mayor riesgo de falta de fusión lateral en placas gruesas?", "GMAW spray de alta velocidad", "TIG", "SMAW", "SAW", "A", "Alta velocidad y bajo calor lateral.", "Soldadura"],
  ["¿Qué código exige inspección visual 100 % + PT/MT en soldaduras de presión?", "ASME Section VIII Div. 1 UW-11(a)", "AWS D1.1", "API 650", "EN 13445", "A", "Requisito clásico de radiografía total + VT + líquidos penetrantes.", "Soldadura"],
  ["El defecto 603 según ISO 6520-1 es:", "Fin de cordón defectuoso", "Inicio defectuoso", "Crater pipe", "Salpicadura", "A", "603: Terminación irregular del cordón.", "Soldadura"],
  ["¿Qué longitud máxima útil tienen los videoscopios industriales más avanzados?", "35-40 m", "10 m", "50 m", "100 m", "A", "Modelos tope: Olympus IPLEX 40 m.", "Soldadura"],
  ["La iluminancia mínima para inspeccionar cordones en acero corten oxidado es:", "800-1500 lux", "350 lux", "200 lux", "2000 lux", "A", "Superficie oscura requiere más luz.", "Soldadura"],
  ["¿Qué proceso produce el cordón más liso y sin ripple?", "GTAW con oscilación controlada", "SMAW", "FCAW", "GMAW", "A", "TIG permite acabado espejo.", "Soldadura"],
  ["El defecto 517 según ISO 6520-1 es:", "Superficie excesivamente rugosa", "Irregularidad de ancho", "Ondulaciones", "Mordedura", "A", "517: Rugosidad excesiva del cordón.", "Soldadura"],
  ["¿Qué causa más inclusiones de óxido en TIG de aluminio?", "Limpieza insuficiente de la pieza", "Corriente alta", "Arco largo", "Gas húmedo", "A", "Óxidos refractarios de la capa natural del aluminio.", "Soldadura"],
  ["La distancia de trabajo ideal para inspectores con gafas progresivas es:", "40-50 cm", "20 cm", "60-70 cm", "1 m", "A", "Zona intermedia de las progresivas.", "Soldadura"],
  ["¿Qué luz hace visible la fluorescencia natural de algunos óxidos?", "UV-A", "Luz blanca", "Luz verde", "Infrarrojo", "A", "Fluorescencia bajo luz negra.", "Soldadura"],
  ["En nivel B, el número máximo de indicaciones alineadas es:", "3", "6", "10", "Ilimitado", "A", "Máximo 3 indicaciones alineadas en cualquier dirección.", "Soldadura"],
  ["¿Qué norma española antigua regulaba niveles de calidad?", "UNE 14640", "UNE-EN 25817", "UNE 14700", "UNE 27400", "A", "UNE-EN 25817 fue la versión española de EN 25817.", "Soldadura"],
  ["¿Qué defecto se conoce como 'wagon tracks' en radiografía pero visible en superficie?", "Inclusiones de escoria alineadas", "Poros", "Falta de fusión", "Grietas", "A", "Escoria atrapada entre pasadas.", "Soldadura"],
  ["¿Qué accesorio es imprescindible para inspeccionar soldaduras de raíz en tuberías de 3”?", "Centrador rígido o flexible para videoscopio", "Lupa", "Espejo", "Linterna", "A", "Mantiene la punta centrada para visión circunferencial.", "Soldadura"],
  ["El defecto 4013 según ISO 6520-1 es:", "Falta de fusión en raíz", "Falta de penetración", "Falta de fusión lateral", "Falta de fusión entre pasadas", "A", "4013: Falta de fusión en la raíz.", "Soldadura"],
  ["La distancia de trabajo típica de una lupa de 15x es:", "≈ 2-3 cm", "10 cm", "25 cm", "5 cm", "A", "Lupas de alta potencia tienen distancias muy cortas.", "Soldadura"],
  ["En todos los códigos modernos, la inspección visual es:", "Obligatoria antes, durante y después de soldar", "Opcional", "Solo después", "Solo en pruebas", "A", "Requisito universal en ASME, EN, AWS, API.", "Soldadura"],
  ["¿Qué luz combinada detecta mejor microgrietas en acero inoxidable?", "Luz blanca rasante + UV-A", "Solo blanca", "Solo UV", "Infrarrojo", "A", "Sombras + fluorescencia natural.", "Soldadura"],
  ["¿Qué defecto produce el mayor factor de concentración de tensiones?", "Mordedura aguda no rectificada", "Porosidad", "Inclusiones", "Exceso de penetración", "A", "Kt puede superar 3-4 en mordeduras profundas.", "Soldadura"],
  ["¿Qué norma regula soldaduras en depósitos atmosféricos?", "API 650", "API 620", "ASME VIII", "EN 14015", "A", "API 650 es el estándar mundial para tanques atmosféricos.", "Soldadura"],
  ["La distancia mínima entre dos defectos para considerarlos independientes es:", "Mayor que el tamaño del mayor", "1 mm", "10 mm", "No aplica", "A", "Criterio general de separación.", "Soldadura"],
  ["¿Qué proceso genera el cordón más ancho con menor número de pasadas?", "SAW tandem o multiarco", "TIG", "MIG", "Electrodo", "A", "SAW permite > 50 mm por pasada.", "Soldadura"]
  ["Según UNE-EN ISO 17637, el ángulo mínimo de observación respecto a la superficie es:", "30°", "45°", "60°", "90°", "A", "Mínimo 30° para evitar distorsión visual excesiva.", "Soldadura"],
  ["Un rayo incide a 35° del agua (n=1,333) al aire. ¿Cuál es el ángulo de refracción?", "Reflexión total interna", "49,8°", "25,5°", "41,3°", "A", "Ángulo crítico agua-aire ≈ 48,8°. Como 35° < 48,8° sale, pero la pregunta inversa es común: si viniera del agua a 50° → RTI.", "Soldadura"],
  ["Una fuente de 200.000 cd está a 10 m. ¿Cuántos lux produce?", "2000 lux", "200 lux", "20.000 lux", "500 lux", "A", "E = 200000 / 10² = 2000 lux.", "Soldadura"],
  ["Para obtener 5000 lux con una lámpara de 100.000 cd, la distancia máxima es:", "≈ 4,47 m", "5 m", "3 m", "10 m", "A", "d = √(100000/5000) = √20 ≈ 4,47 m.", "Soldadura"],
  ["El defecto 1042 según ISO 6520-1 es:", "Grieta transversal en cordón", "Grieta longitudinal", "Grieta en cráter", "Grieta en raíz", "A", "1042: Grieta transversal al eje del cordón.", "Soldadura"],
  ["En nivel B de ISO 5817, la suma proyectada de poros en 100 mm de longitud no debe exceder:", "6 % del ancho del cordón", "10 %", "15 %", "3 %", "A", "Regla de acumulación proyectada: ≤ 6 % en nivel B.", "Soldadura"],
  ["Según ASME Section V Art. 9, la resolución mínima exigida para visión remota es:", "Resolver 1 mm (0,040 in) a la distancia de trabajo", "0,1 mm", "3 mm", "0,5 mm", "A", "Requisito clásico ASME: alambre de 0,040 in.", "Soldadura"],
  ["¿Qué tipo de videoscopio permite inspección 360° continua sin girar el cable?", "Con cabeza rotatoria motorizada (pan & tilt)", "Articulación 4-way", "Endoscopio rígido", "Fibroscopio", "A", "Modelos tipo Everest Mentor o Waygate RX con rotación continua.", "Soldadura"],
  ["La transmitancia de una lente óptica ideal es:", "≈ 100 %", "50 %", "90-95 %", "70 %", "A", "Con recubrimientos antirreflejantes se acerca al 99 %.", "Soldadura"],
  ["Un inspector de 52 años tiene ametropía corregida y necesita leer a 30 cm. ¿Cuántas dioptrías adicionales requiere?", "+3,33 D - su corrección actual", "+2,00 D", "+4,00 D", "+1,00 D", "A", "Vergencia a 30 cm = +3,33 D. Necesita esa potencia total menos su corrección de lejos.", "Soldadura"],
  ["Según AWS D1.1, la profundidad máxima de undercut en tensión es:", "0,01 in (0,25 mm) continuo o 1/32 in (0,8 mm) intermitente", "2 mm", "3 mm", "1 mm", "A", "Tabla 6.1: límites muy estrictos en zonas tensadas.", "Soldadura"],
  ["El defecto 202 según ISO 6520-1 es:", "Poros en racimo (clustered porosity)", "Poros uniformes", "Poros superficiales", "Worm-hole", "A", "202: Poros agrupados localmente.", "Soldadura"],
  ["En soldadura TIG de cobre, el color negro indica:", "Oxidación severa (Cu₂O)", "Buena protección", "Temperatura baja", "Contaminación", "A", "Cobre oxidado = negro o marrón oscuro.", "Soldadura"],
  ["El índice de deslumbramiento unificado (UGR) máximo recomendado en puestos de inspección visual es:", "≤ 19", "≤ 10", "≤ 28", "≤ 25", "A", "UGR ≤ 19 para trabajos de precisión visual.", "Soldadura"],
  ["El defecto 503 según ISO 6520-1 es:", "Exceso de penetración irregular", "Exceso uniforme", "Concavidad", "Falta de penetración", "A", "503: Excessive penetration irregular o gotas.", "Soldadura"],
  ["Un videoscopio con diámetro 8,4 mm y articulación 4-way puede inspeccionar:", "Tuberías desde ≈ 10 mm de diámetro interior", "Solo superficies planas", "Solo 6 mm", "Solo exteriores", "A", "8,4 mm + centrador permite desde ≈ 10-12 mm DI.", "Soldadura"],
  ["El índice de refracción del cuarzo fundido usado en fibras ópticas es:", "≈ 1,46", "1,33", "1,52", "1,76", "A", "Sílice pura: n ≈ 1,458 a 589 nm.", "Soldadura"],
  ["La frecuencia mínima de refresco de pantalla para evitar fatiga visual prolongada es:", "≥ 75 Hz", "60 Hz", "50 Hz", "30 Hz", "A", "≥ 75-85 Hz recomendado para trabajo continuo.", "Soldadura"],
  ["El defecto 618 según ISO 6520-1 es:", "Superficie excesivamente rugosa", "Ondulaciones", "Mordedura", "Salpicadura", "A", "517: Excessive roughness.", "Soldadura"],
  ["En nivel D de ISO 5817, la altura máxima de refuerzo para t > 30 mm es:", "5 mm", "3 mm", "7 mm", "10 mm", "A", "Nivel D permite hasta 5 mm en espesores altos.", "Soldadura"],
  ["¿Qué iluminación es ideal para detectar inclusiones de escoria superficial?", "Luz rasante + luz transmitida", "Solo rasante", "Solo difusa", "UV", "A", "La escoria opaca crea sombras nítidas.", "Soldadura"],
  ["El ángulo crítico del germanio (n=4,0) al aire es:", "14,5°", "24,5°", "41,8°", "48,6°", "A", "c = arcsin(1/4) ≈ 14,5°.", "Soldadura"],
  ["En titanio grado 2, el color azul indica temperatura aproximada de:", "500-600 °C", "300 °C", "800 °C", ">1000 °C", "A", "Escala de colores: azul = 500-600 °C (límite aceptable en muchos casos).", "Soldadura"],
  ["La herramienta más precisa para medir la pierna de filete es:", "Galga de filete tipo Cambridge o G.A.L.", "Pie de rey", "Regla", "Lupa", "A", "Galgas específicas miden pierna 'z' directamente.", "Soldadura"],
  ["¿Qué norma fue sustituida por ISO 6520-1?", "EN 26520", "EN 970", "EN 25817", "EN 287", "A", "EN 26520 → ISO 6520-1 (clasificación de imperfecciones).", "Soldadura"],
  ["El defecto 516 según ISO 6520-1 es:", "Transición angular insuficiente en raíz", "Exceso de penetración", "Falta de penetración", "Concavidad", "A", "516: Poor root transition.", "Soldadura"],
  ["¿Qué tipo de visión predomina con iluminancia de 1000-10000 lux?", "Visión fotópica completa", "Mesópica", "Escotópica", "Mixta", "A", "Conos dominan totalmente.", "Soldadura"],
  ["Una lámpara de 50 W LED con 160 lm/W emite:", "8000 lúmenes", "5000 lúmenes", "10000 lúmenes", "4000 lúmenes", "A", "Φ = 50 × 160 = 8000 lm.", "Soldadura"],
  ["¿Qué defecto típico aparece en posición 5G con electrodo celulósico?", "Falta de penetración en las 6 en punto", "Mordedura", "Porosidad", "Exceso de penetración", "A", "Gravedad acumula metal en la parte superior.", "Soldadura"],
  ["En ISO 5817 nivel B para t = 5 mm, el refuerzo máximo es:", "2 mm", "3 mm", "4 mm", "5 mm", "A", "1 mm + 0,1×5 = 1,5 mm → límite práctico 2 mm.", "Soldadura"],
  ["¿Qué equipo permite inspeccionar soldaduras internas en un tubo de 4” y 20 m de largo?", "Videoscopio flexible de 6-8 mm con 20 m de longitud", "Endoscopio rígido", "Espejo", "Lupa", "A", "Solo videoscopios largos industriales.", "Soldadura"],
  ["La aberración cromática en lupas produce:", "Franjas de color en los bordes", "Zonas borrosas", "Distorsión", "Coma", "A", "Dispersión según longitud de onda.", "Soldadura"],
  ["En GMAW de magnesio, el cordón blanco brillante indica:", "Buena protección", "Oxidación", "Contaminación", "Corriente baja", "A", "Magnesio limpio brilla plateado.", "Soldadura"],
  ["El umbral de deslumbramiento por incomodidad comienza aproximadamente a:", "10.000-20.000 cd/m²", "1000 cd/m²", "100 cd/m²", "100.000 cd/m²", "A", "Fuentes muy brillantes causan incomodidad.", "Soldadura"],
  ["¿Qué defecto es más común cuando se suelda aluminio con electrodo contaminado de humedad?", "Porosidad por hidrógeno", "Inclusiones de tungsteno", "Falta de fusión", "Oxidación", "A", "Humedad → H₂ → poros.", "Soldadura"],
  ["La resolución típica de un videoscopio industrial HD es:", "1 megapíxel o superior", "VGA (0,3 MP)", "4K", "100 líneas", "A", "Estándar actual: 1-2 MP.", "Soldadura"],
  ["Según API 1104, la longitud máxima de undercut continuo permitido es:", "50 mm o 1/4 de la longitud de soldadura", "100 mm", "25 mm", "Ilimitado", "A", "Límite estricto en tuberías.", "Soldadura"],
  ["El defecto 523 según ISO 6520-1 es:", "Garganta de filete insuficiente", "Pierna corta", "Asimetría", "Ángulo bajo", "A", "523: Throat thickness insufficient.", "Soldadura"],
  ["¿Qué luz mejora la detección de salpicadura no adherida?", "Luz rasante + aire comprimido", "Luz difusa", "UV", "Luz directa", "A", "La luz lateral hace brillar las gotas sueltas.", "Soldadura"],
  ["Una lupa de 8 dioptrías tiene distancia focal de:", "12,5 cm", "8 cm", "10 cm", "20 cm", "A", "f = 100 / 8 = 12,5 cm.", "Soldadura"],
  ["¿Qué causa las típicas 'marcas de serpiente' en el cordón?", "Oscilación en forma de media luna muy marcada", "Avance rápido", "Corriente baja", "Gas insuficiente", "A", "Patrón de oscilación tipo serpentina.", "Soldadura"],
  ["El campo de visión típico de un endoscopio lateral 90° con lente gran angular es:", "90°-120°", "30°", "0°", "360°", "A", "Lentes laterales suelen tener FOV amplio.", "Soldadura"],
  ["¿Qué norma regula soldaduras en recipientes a presión de acero al carbono en Europa?", "UNE-EN 13445", "UNE-EN 12952", "UNE-EN 14015", "UNE-EN 15085", "A", "EN 13445 es el código europeo PED.", "Soldadura"],
  ["En ISO 5817, una indicación lineal de 15 mm se considera:", "Defecto corto (criterios más estrictos)", "Porosidad", "Aceptable siempre", "No evaluable", "A", "≤ 25 mm = corto, criterios más duros.", "Soldadura"],
  ["¿Qué célula retinal tiene la mayor sensibilidad espectral en visión fotópica?", "Cono L (rojo)", "Cono M", "Cono S", "Bastón", "A", "Cono de onda larga domina la visión diurna.", "Soldadura"],
  ["El defecto 304 según ISO 6520-1 es:", "Solape (overlap)", "Falta de fusión", "Inclusión", "Grieta", "A", "304: Cold lap / overlap.", "Soldadura"],
  ["¿Qué proceso requiere mayor control visual en posición sobre cabeza?", "SMAW 4G", "TIG", "GMAW", "SAW", "A", "Gravedad + visibilidad limitada.", "Soldadura"],
  ["Una superficie a 75° de la normal recibe luz. Su iluminancia es el __ % de la máxima:", "25,9 %", "50 %", "10 %", "86,6 %", "A", "cos 75° ≈ 0,259.", "Soldadura"],
  ["El defecto 5011 según ISO 6520-1 es:", "Mordedura superficial continua", "Mordedura profunda", "Mordedura intermitente", "Mordedura en raíz", "A", "5011: Undercut superficial continuo.", "Soldadura"],
  ["El videoscopio más avanzado comercial actual permite medición con precisión de:", "± 0,01-0,02 mm (modelos 3D)", "± 0,1 mm", "± 1 mm", "± 0,001 mm", "A", "Sistemas estéreo o fase alcanzan 10-20 µm.", "Soldadura"],
  ["¿Qué norma regula soldaduras en calderas de agua y vapor?", "UNE-EN 12952", "UNE-EN 13445", "UNE-EN 14015", "UNE-EN 15085", "A", "EN 12952 para calderas.", "Soldadura"],
  ["¿Qué causa el típico 'fish eye' o ojo de pez en el cráter?", "Contaminación por hidrógeno + contracción", "Corriente alta", "Velocidad baja", "Gas insuficiente", "A", "Porosidad + contracción radial.", "Soldadura"],
  ["La intensidad máxima recomendada de UV-A en puesto de trabajo es:", "≤ 10 µW/cm² en 8 h", "1000 µW/cm²", "100 µW/cm²", "1 µW/cm²", "A", "Límite seguridad ocular UV-A occupational.", "Soldadura"],
  ["El defecto 'excessive dressing' se clasifica como:", "621 (daño mecánico)", "501", "304", "517", "A", "621: Mechanical damage.", "Soldadura"],
  ["La distancia de trabajo típica de un boroscopio rígido de 6 mm es:", "5-100 mm", "1-5 mm", "100-500 mm", "0,5-2 mm", "A", "Rigidos tienen DOF mayor que flexibles.", "Soldadura"],
  ["La reflectancia típica del acero inoxidable granallado es:", "20-40 %", "5-10 %", "70-80 %", "90 %", "A", "Superficie rugosa difusa.", "Soldadura"],
  ["¿Qué proceso genera el cordón más mate y oxidado en acero inoxidable?", "SMAW con electrodo básico húmedo", "TIG", "MIG", "Plasma", "A", "Mayor oxidación superficial.", "Soldadura"],
  ["El ángulo de incidencia que produce máxima polarización de la luz reflejada es el ángulo de:", "Brewster (≈ 56,7° para vidrio)", "90°", "0°", "45°", "A", "Ángulo de Brewster.", "Soldadura"],
  ["¿Qué código tiene los criterios visuales más estrictos para tuberías de proceso?", "ASME B31.3 Category M", "B31.3 Normal", "B31.1", "API 570", "A", "Fluid service Category M = tolerancia casi cero.", "Soldadura"],
  ["La separación mínima entre dos inclusiones para evaluarlas por separado es:", "6 veces el diámetro mayor", "1 mm", "10 mm", "No hay", "A", "Criterio clásico de separación.", "Soldadura"],
  ["¿Qué luz produce el mayor contraste en superficies granalladas SA 2½?", "Luz rasante lateral", "Luz difusa", "Luz cenital", "UV", "A", "Sombras resaltan la textura.", "Soldadura"],
  ["El defecto 519 según ISO 6520-1 es:", "Ángulo de filete insuficiente", "Garganta baja", "Asimetría", "Pierna corta", "A", "519: Insufficient fillet angle.", "Soldadura"],
  ["¿Qué proceso requiere más pasadas para espesores > 50 mm?", "SMAW", "SAW", "GMAW", "TIG", "A", "Baja tasa de deposición del electrodo.", "Soldadura"],
  ["Una lupa de 3 dioptrías tiene distancia focal de:", "33,3 cm", "25 cm", "20 cm", "50 cm", "A", "f = 100 / 3 ≈ 33,3 cm.", "Soldadura"],
  ["¿Qué indica un cordón TIG de titanio con color paja?", "Temperatura 300-400 °C, aceptable", "Protección perfecta", "Oxidación severa", "Contaminación", "A", "Paja = límite aceptable en muchos casos.", "Soldadura"],
  ["En nivel B, la profundidad máxima de undercut intermitente es:", "0,5 mm", "1 mm", "1,5 mm", "2 mm", "A", "Máximo 0,5 mm o 0,1 t en nivel B intermitente.", "Soldadura"],
  ["¿Qué videoscopio permite inspección + medición + grabación 4K + informe automático?", "Olympus IPLEX NX / GE Mentor Visual iQ", "Fibroscopio", "Lupa digital", "Cámara teléfono", "A", "Únicos con software completo integrado.", "Soldadura"],
  ["La inspección visual directa es obligatoria:", "En el 100 % de uniones soldadas de categoría especial", "Solo 10 %", "Opcional", "Solo en pruebas", "A", "Requisito universal en códigos críticos.", "Soldadura"],
  ["¿Qué defecto es siempre inaceptable en soldaduras de raíz sin respaldo?", "Falta de fusión en raíz", "Poros < 2 mm", "Mordedura < 0,5 mm", "Exceso de penetración", "A", "Defecto planar crítico.", "Soldadura"],
  ["El aumento de una lupa con imagen al infinito es:", "25 / f(cm)", "1 + 25/f(cm)", "100 / f(cm)", "f(cm)/25", "A", "Aumento angular estándar.", "Soldadura"],
  ["¿Qué luz reduce más el deslumbramiento en inspectores con astigmatismo?", "Luz difusa + filtro polarizado", "Luz directa", "Luz rasante", "UV", "A", "Controla reflejos especulares.", "Soldadura"],
  ["¿Qué proceso tiene mayor riesgo de falta de fusión entre pasadas en vertical?", "FCAW-G", "TIG", "SMAW", "GMAW corto circuito", "A", "Alta deposición + gravedad.", "Soldadura"],
  ["¿Qué código exige VT + PT en todas las soldaduras de presión críticas?", "ASME Section VIII Div. 1 UW-11(a)(5)", "AWS D1.1", "API 650", "EN 13445", "A", "Requisito RT + VT + PT clásico.", "Soldadura"],
  ["El defecto 602 según ISO 6520-1 es:", "Inicio o fin defectuoso del cordón", "Salpicadura", "Crater pipe", "Arco strike", "A", "602: Poor restart o stop.", "Soldadura"],
  ["¿Qué longitud máxima útil tienen los videoscopios de inspección de turbinas?", "Hasta 30 m", "10 m", "50 m", "100 m", "A", "30 m es el límite práctico actual.", "Soldadura"],
  ["La iluminancia mínima para inspeccionar soldaduras en fundición nodular es:", "800-1500 lux", "350 lux", "200 lux", "2000 lux", "A", "Superficie oscura y rugosa.", "Soldadura"],
  ["¿Qué proceso produce el cordón más uniforme en posición 6G?", "GTAW pulsado con alimentación fría", "SMAW", "FCAW", "GMAW", "A", "Máximo control en todas las posiciones.", "Soldadura"],
  ["El defecto 515 según ISO 6520-1 es:", "Superficie de raíz irregular", "Exceso de penetración", "Falta de penetración", "Concavidad", "A", "515: Irregular root surface.", "Soldadura"],
  ["¿Qué causa más 'spatter' en GMAW de acero al carbono?", "Tensión muy alta + transferencia globular", "Corriente baja", "Gas insuficiente", "Arco corto", "A", "Globular inestable genera mucha salpicadura.", "Soldadura"],
  ["La distancia mínima ojo-pieza para inspectores con hipermetropía corregida es:", "40-50 cm", "20 cm", "60 cm", "1 m", "A", "Zona cómoda con corrección.", "Soldadura"],
  ["¿Qué luz resalta mejor las grietas de contracción en cráter?", "Luz rasante + lupa", "UV", "Luz blanca directa", "Infrarrojo", "A", "Sombras alargadas.", "Soldadura"],
  ["En nivel B, la longitud máxima de una indicación lineal corta es:", "6 mm", "10 mm", "15 mm", "25 mm", "A", "Máximo 6 mm para indicaciones lineales en nivel B.", "Soldadura"],
  ["¿Qué norma española antigua regulaba la cualificación de soldadores?", "UNE-EN 287-1 (ahora ISO 9606-1)", "UNE 14640", "UNE 27400", "UNE 14700", "A", "UNE-EN 287-1 → ISO 9606-1.", "Soldadura"],
  ["¿Qué defecto se conoce como 'toe crack'?", "Grieta en el pie del cordón", "Grieta en raíz", "Grieta en cráter", "Grieta transversal", "A", "Grieta típica por tensiones residuales.", "Soldadura"],
  ["¿Qué accesorio permite inspeccionar soldaduras circunferenciales en tuberías de 2”?", "Centrador de puntas o spider", "Lupa", "Espejo", "Linternas", "A", "Mantiene la óptica centrada.", "Soldadura"],
  ["El defecto 4012 según ISO 6520-1 es:", "Falta de fusión lateral", "Falta de fusión en raíz", "Falta de fusión entre pasadas", "Falta de fusión superficial", "A", "4012: Side wall lack of fusion.", "Soldadura"],
  ["La distancia de trabajo típica de una lupa binocular de 10x es:", "20-30 cm", "5 cm", "50 cm", "1 m", "A", "Estereomicroscopios trabajan a 200-300 mm.", "Soldadura"]

  // Ejemplo (borra esto y pega tus preguntas):
  // ["¿Pregunta?", "Opción A", "Opción B", "Opción C", "Opción D", "B", "Explicación", "Soldadura"]
];
// ============================================

if (nuevasPreguntas.length === 0) {
  console.log('❌ No hay preguntas para añadir.');
  console.log('📝 Pega las preguntas de ChatGPT en el array nuevasPreguntas');
  process.exit(1);
}

console.log(`📥 Añadiendo ${nuevasPreguntas.length} preguntas...`);

const stmt = db.prepare(`INSERT INTO preguntas 
  (pregunta, opcion_a, opcion_b, opcion_c, opcion_d, respuesta_correcta, explicacion, tema) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);

let importadas = 0;
let errores = 0;

nuevasPreguntas.forEach((p, index) => {
  try {
    if (!Array.isArray(p) || p.length !== 8) {
      console.log(`⚠️  Pregunta ${index + 1} tiene formato incorrecto`);
      errores++;
      return;
    }
    stmt.run(...p);
    importadas++;
  } catch (error) {
    console.log(`❌ Error en pregunta ${index + 1}:`, error.message);
    errores++;
  }
});

stmt.finalize(() => {
  console.log(`\n✅ Añadidas: ${importadas} preguntas`);
  if (errores > 0) {
    console.log(`⚠️  Errores: ${errores}`);
  }
  console.log(`📊 Total de preguntas en la base de datos: ${importadas + errores}`);
  console.log('🚀 Reinicia el servidor para ver las nuevas preguntas');
  db.close();
});
