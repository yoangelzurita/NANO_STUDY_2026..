// ======================== TRADUCCIONES ========================
const translations = {
    es: {
        'header.tag': 'SISTEMA ACTIVO',
        'fase1': 'Fase I · Fundamentos',
        'fase2': 'Fase II · Caracterización',
        'fase3': 'Exámenes',
        'fase4': 'Herramientas',
        'footer.text': 'Nano Study · Investigador Nano · NANOLAB 2026',
        'progreso': 'Progreso global',
        'exam.respondidas': 'Respondidas',
        'exam.correctas': 'correctas'
    },
    en: {
        'header.tag': 'SYSTEM ACTIVE',
        'fase1': 'Phase I · Fundamentals',
        'fase2': 'Phase II · Characterization',
        'fase3': 'Exams',
        'fase4': 'Tools',
        'footer.text': 'Nano Study · Nano Researcher · NANOLAB 2026',
        'progreso': 'Global progress',
        'exam.respondidas': 'Answered',
        'exam.correctas': 'correct'
    }
};

// ======================== ESTRUCTURA DE FASES ========================
const fasesData = {
    1: {
        nombre: 'Fase I · Fundamentos',
        niveles: [
            { id: '1.1', titulo: 'Unidades y medidas en la nanoescala', contenido: `<p>La nanotecnología estudia estructuras cuyas dimensiones son extremadamente pequeñas. Estas magnitudes se encuentran muy por debajo de la escala perceptible por los sentidos humanos, acostumbrados a trabajar con metros, centímetros o milímetros. Por ello, es necesario emplear un sistema de unidades adecuado que permita describir con precisión dichas dimensiones.</p>
            <ul>
                <li><strong>Nanómetro (nm):</strong> 1 nm = 10⁻⁹ m. Es la unidad fundamental en nanotecnología. Un cabello humano mide aproximadamente 60,000 nm de diámetro.</li>
                <li><strong>Micrómetro (μm):</strong> 1 μm = 10⁻⁶ m. También llamado "mica". Una bacteria típica mide entre 1 y 10 micrómetros.</li>
                <li><strong>Notación científica:</strong> Herramienta esencial para expresar números extremadamente pequeños. Ejemplo: el radio de un átomo de hidrógeno es 5.3×10⁻¹¹ m.</li>
                <li><strong>Escala nano:</strong> 1-100 nm. En esta región, los materiales exhiben propiedades únicas. Virus (10-100 nm), ADN (2 nm de ancho).</li>
            </ul>` },
            { id: '1.2', titulo: 'Clasificación de materiales', contenido: `<p>Los materiales se clasifican en cuatro grandes grupos: metales, cerámicos, polímeros y materiales compuestos (composites). Cada grupo presenta una organización estructural característica que determina su comportamiento tanto a escala macroscópica como, posteriormente, en la nanoescala.</p>
            <ul>
                <li><strong>Metales:</strong> Materiales inorgánicos con enlace metálico. Los electrones de valencia están deslocalizados formando una "nube electrónica". Ejemplos: Cobre (Cu), Aluminio (Al), Hierro (Fe).</li>
                <li><strong>Cerámicos:</strong> Materiales inorgánicos con enlaces iónicos y covalentes. Son duros, frágiles, aislantes y tienen altos puntos de fusión. Ejemplos: Óxido de aluminio (Al₂O₃), vidrio (silicatos).</li>
                <li><strong>Polímeros:</strong> Materiales orgánicos compuestos por largas cadenas moleculares (monómeros repetidos). Son ligeros, flexibles y generalmente aislantes. Ejemplos: Polietileno, ADN, proteínas, celulosa.</li>
                <li><strong>Materiales compuestos (composites):</strong> Combinación de dos o más materiales distintos que mantienen su identidad. Matriz (fase continua) + refuerzo (fase dispersa). Ejemplos: Hormigón armado, fibra de vidrio.</li>
            </ul>
            <p><strong>Nota importante:</strong> Cuando un metal se reduce a escala nanométrica, su comportamiento electrónico puede modificarse significativamente, alterando propiedades ópticas y eléctricas.</p>` },
            { id: '1.3', titulo: 'Átomos, moléculas y compuestos', contenido: `<p>Para comprender y manipular la materia en la nanoescala, es imprescindible conocer sus unidades estructurales básicas.</p>
            <ul>
                <li><strong>Átomo:</strong> Unidad más pequeña que conserva las propiedades de un elemento. Núcleo (protones + neutrones) + nube electrónica. El diámetro del átomo es ~1 Å (10⁻¹⁰ m), mientras que el núcleo es 100,000 veces más pequeño.</li>
                <li><strong>Enlace iónico:</strong> Transferencia de electrones de un metal a un no metal. Formación de iones (catión y anión) que se atraen electrostáticamente. Ejemplo: NaCl (sal común).</li>
                <li><strong>Enlace covalente:</strong> Compartición de pares de electrones entre átomos no metálicos. Fuerte y direccional. Ejemplos: H₂O, CO₂, y materiales como el diamante y el grafeno.</li>
                <li><strong>Enlace metálico:</strong> Atracción entre iones metálicos positivos y una nube de electrones deslocalizados. Explica la conductividad y maleabilidad de los metales.</li>
                <li><strong>Geometría molecular:</strong> Lineal (CO₂, 180°), Angular (H₂O, 104.5°), Tetraédrica (CH₄, 109.5°).</li>
            </ul>` },
            { id: '1.4', titulo: 'Interacciones moleculares', contenido: `<p>Además de los enlaces químicos fuertes que mantienen unidos a los átomos dentro de una molécula, existen interacciones más débiles que actúan entre moléculas distintas.</p>
            <ul>
                <li><strong>Enlaces de hidrógeno:</strong> Interacción específica entre un átomo de H unido a O, N o F, y un par de electrones libres de otro átomo electronegativo. Explican las propiedades del agua (alta tensión superficial, punto de ebullición) y la estabilidad del ADN.</li>
                <li><strong>Fuerzas de Van der Waals:</strong> Interacciones débiles presentes entre todas las moléculas. Originadas por fluctuaciones temporales de la nube electrónica (dipolos instantáneos). Importantes en la adhesión de geckos y en el apilamiento de grafeno.</li>
                <li><strong>Interacciones hidrofóbicas:</strong> No son fuerzas de atracción directa, sino un efecto termodinámico. Las moléculas apolares tienden a agruparse para minimizar el contacto con el agua. Esencial para la formación de membranas celulares y el plegamiento de proteínas.</li>
            </ul>` },
            { id: '2.1', titulo: 'Propiedades eléctricas y magnéticas', contenido: `<p>La nanotecnología no solo estudia la estructura y la composición química de los materiales, sino también la forma en que estos responden a estímulos externos.</p>
            <ul>
                <li><strong>Conductores (metales):</strong> Bandas de valencia y conducción superpuestas. Electrones libres para conducir.</li>
                <li><strong>Aislantes (cerámicos, polímeros):</strong> Band gap grande (> 3 eV). No conducen electricidad.</li>
                <li><strong>Semiconductores (Si, Ge):</strong> Band gap pequeño (~1 eV). Su conductividad puede ser modulada por temperatura, luz o dopaje. En nanoescala, el confinamiento cuántico aumenta el band gap.</li>
                <li><strong>Magnetismo:</strong> Diamagnetismo (repulsión débil, presente en todos los materiales). Paramagnetismo (atracción débil, electrones desapareados). Ferromagnetismo (atracción intensa, Fe, Ni, Co). Superparamagnetismo (nanoescala, NPs < 20 nm que no retienen magnetización sin campo externo).</li>
            </ul>` },
            { id: '2.2', titulo: 'Introducción a la nanotecnología', contenido: `<p>La nanotecnología es el campo de la ciencia y la ingeniería dedicado al estudio, diseño y manipulación de la materia a escala atómica y molecular.</p>
            <ul>
                <li><strong>Richard Feynman (1959):</strong> En su conferencia "There's Plenty of Room at the Bottom" (Hay mucho espacio al fondo), planteó la idea de manipular la materia átomo por átomo, anticipando la posibilidad de construir dispositivos extremadamente pequeños.</li>
                <li><strong>Humberto Fernández-Morán (1924-1999):</strong> Científico venezolano, pionero en nanociencia. Inventó el bisturí de diamante, que permite realizar cortes a nivel molecular. También introdujo la criomicroscopía electrónica, enfriando muestras con helio líquido para preservar estructuras biológicas al observarlas con el microscopio electrónico. Su trabajo sentó las bases para la nanomedicina moderna.</li>
            </ul>
            <p><strong>Clasificación dimensional:</strong> 0D (nanopartículas), 1D (nanotubos, nanovarillas), 2D (grafeno, nanorecubrimientos), 3D (nanocompuestos, materiales porosos).</p>` },
            { id: '2.3', titulo: 'Clasificación de nanomateriales (0D, 1D, 2D, 3D)', contenido: `<p>Los nanomateriales se distinguen principalmente por el número de dimensiones que se encuentran en la escala nanométrica (1-100 nm).</p>
            <ul>
                <li><strong>0D (Cero-dimensional):</strong> Las tres dimensiones están confinadas en la nanoescala. Ejemplos: nanopartículas, puntos cuánticos (quantum dots).</li>
                <li><strong>1D (Uni-dimensional):</strong> Dos dimensiones en la nanoescala, una libre. Ejemplos: nanotubos de carbono, nanovarillas, nanofibras.</li>
                <li><strong>2D (Bi-dimensional):</strong> Una dimensión en la nanoescala, dos extendidas. Ejemplos: grafeno, nanorecubrimientos.</li>
                <li><strong>3D (Tri-dimensional):</strong> Al menos una de sus unidades constituyentes es < 100 nm, pero la estructura global es macroscópica. Ejemplos: nanocompuestos, materiales porosos.</li>
            </ul>` },
            { id: '2.4', titulo: 'Propiedades únicas de los nanomateriales', contenido: `<p>Las propiedades de los materiales cambian de forma significativa al reducirse a la escala nanométrica. Los dos motivos principales son el efecto de superficie y la transición al mundo de la física cuántica.</p>
            <ul>
                <li><strong>Efectos de superficie:</strong> Incremento drástico de la relación área superficial–volumen. Un cubo de 1 cm de lado fragmentado en nanopartículas de 1.2 nm alcanza un área superficial total de aproximadamente 5033 m².</li>
                <li><strong>Confinamiento cuántico:</strong> En semiconductores nanométricos, los niveles de energía se vuelven discretos y el band gap aumenta al reducir el tamaño. Ejemplo: puntos cuánticos de CdSe de 2 nm emiten luz azul, de 5 nm emiten luz roja.</li>
                <li><strong>Propiedades ópticas:</strong> SPR (Resonancia de Plasmón Superficial) en nanopartículas metálicas (Au, Ag).</li>
                <li><strong>Propiedades magnéticas:</strong> Superparamagnetismo en NPs ferromagnéticas < 20 nm.</li>
                <li><strong>Propiedades mecánicas:</strong> Relación Hall-Petch (dureza aumenta al disminuir tamaño de grano).</li>
            </ul>` }
        ]
    },
    2: {
        nombre: 'Fase II · Caracterización',
        niveles: [
            { id: '3.1', titulo: 'Enfoque Top-Down', contenido: `<p>El enfoque Top-Down se basa en la reducción progresiva de materiales de tamaño macroscópico o microscópico hasta alcanzar dimensiones nanométricas. Analogía: un escultor tallando un bloque de mármol.</p>
            <ul>
                <li><strong>Molienda mecánica:</strong> Se introducen bolas de alta dureza en un recipiente junto con el material. Cuando el sistema gira o vibra, las bolas impactan repetidamente el material, fragmentándolo.</li>
                <li><strong>Control:</strong> Velocidad de rotación y tiempo de molienda determinan el tamaño final.</li>
                <li><strong>Problemas:</strong> Soldadura fría (calor por fricción suelda partículas), contaminación por desgaste de bolas, distribución no uniforme.</li>
                <li><strong>Ventajas:</strong> Escalable, compatible con procesos industriales, económico.</li>
                <li><strong>Limitaciones:</strong> Defectos estructurales, tensiones internas, impurezas.</li>
            </ul>` },
            { id: '3.2', titulo: 'Enfoque Bottom-Up', contenido: `<p>El enfoque Bottom-Up consiste en la construcción de nanomateriales a partir de sus componentes más básicos, como átomos, iones o moléculas individuales. Analogía: construir una pared ladrillo por ladrillo.</p>
            <h4>Etapas de la síntesis Bottom-Up en fase líquida:</h4>
            <ol>
                <li><strong>Sobresaturación:</strong> La concentración del precursor supera su límite de solubilidad.</li>
                <li><strong>Nucleación:</strong> Formación de los primeros núcleos sólidos (semillas). Homogénea (en toda la solución) o heterogénea (sobre superficies preexistentes).</li>
                <li><strong>Crecimiento:</strong> Los átomos se depositan sobre los núcleos, aumentando su tamaño.</li>
                <li><strong>Maduración de Ostwald:</strong> Partículas pequeñas se disuelven y las grandes crecen (problema de monodispersidad).</li>
            </ol>` },
            { id: '3.3', titulo: 'Síntesis química específica', contenido: `<ul>
                <li><strong>Precipitación química:</strong> Conversión de una solución precursora en un sólido mediante sobresaturación.</li>
                <li><strong>Método Sol-Gel:</strong> Sol (coloide) → Gel (red tridimensional). Xerogel (secado convencional), aerogel (secado supercrítico).</li>
                <li><strong>Síntesis por reducción química:</strong> Reducción de cationes metálicos (Au³⁺, Ag⁺) a átomos neutros. Precursor + agente reductor + estabilizador.</li>
                <li><strong>Síntesis verde:</strong> Usa extractos de plantas (flavonoides, terpenoides) como agentes reductores. Sostenible, bajo costo.</li>
                <li><strong>Síntesis hidrotermal:</strong> Reacciones en autoclave a alta presión/temperatura. Produce nanovarillas, nanotubos.</li>
            </ul>` },
            { id: '3.4', titulo: 'Caracterización: SEM y TEM', contenido: `<ul>
                <li><strong>SEM (Microscopía Electrónica de Barrido):</strong> Analiza superficie y morfología. Electrones secundarios (SE, topografía) y retrodispersados (BSE, contraste por número atómico). Muestras no conductoras requieren recubrimiento (sputtering).</li>
                <li><strong>TEM (Microscopía Electrónica de Transmisión):</strong> Visualiza estructura interna, planos atómicos y defectos. Muestra ultrafina (< 100 nm). Modos: campo claro, campo oscuro, SAED (difracción de electrones).</li>
                <li><strong>Preparación:</strong> Para TEM, nanopartículas se depositan sobre rejilla de cobre con carbono amorfo.</li>
            </ul>` },
            { id: '4.1', titulo: 'XRD, DLS y Potencial Zeta', contenido: `<ul>
                <li><strong>XRD (Difracción de Rayos X):</strong> Ley de Bragg: nλ = 2d·sinθ. Identifica fases cristalinas y tamaño de cristalita (ecuación de Scherrer: D = Kλ/(β·cosθ)). Picos más anchos → cristales más pequeños.</li>
                <li><strong>DLS (Dispersión Dinámica de Luz):</strong> Mide tamaño hidrodinámico en suspensión por movimiento browniano. Proporciona Z-average y PdI (índice de polidispersidad). PdI < 0.1 → monodisperso.</li>
                <li><strong>Potencial Zeta:</strong> Mide carga superficial. |ζ| > 30 mV → suspensión estable (repulsión electrostática). |ζ| < 15 mV → inestable (agregación). Punto isoeléctrico: ζ = 0.</li>
            </ul>` },
            { id: '4.2', titulo: 'Área superficial BET y AFM', contenido: `<ul>
                <li><strong>BET (Brunauer-Emmett-Teller):</strong> Mide área superficial específica por fisisorción de N₂ a 77 K. Esencial para catalizadores y adsorbentes. Área en m²/g.</li>
                <li><strong>AFM (Microscopía de Fuerza Atómica):</strong> "Palpa" la superficie con una punta ultrafina. Modos: contacto, tapping (contacto intermitente), no contacto. Obtiene mapa topográfico 3D con resolución atómica.</li>
            </ul>` },
            { id: '4.3', titulo: 'Espectroscopías (UV-Vis, FTIR, Raman)', contenido: `<ul>
                <li><strong>UV-Vis:</strong> Detecta SPR (Resonancia de Plasmón Superficial) en nanopartículas metálicas (Au, Ag). Estima tamaño y band gap en puntos cuánticos.</li>
                <li><strong>FTIR:</strong> Identifica grupos funcionales en la superficie (O-H, C=O, N-H). Esencial para confirmar funcionalización.</li>
                <li><strong>Raman:</strong> Caracteriza materiales carbonáceos. Banda G (~1580 cm⁻¹): carbono sp² (grafeno). Banda D (~1350 cm⁻¹): defectos, sp³. Relación D/G indica calidad estructural.</li>
            </ul>` },
            { id: '4.4', titulo: 'Técnicas electroquímicas (CV, EIS)', contenido: `<ul>
                <li><strong>CV (Voltamperometría Cíclica):</strong> Estudia procesos redox, reversibilidad y área electroactiva. Los nanomateriales amplifican la corriente.</li>
                <li><strong>Técnicas de pulso (DPV, SWV):</strong> Alta sensibilidad para detección de analitos (partes por billón). Nanosensores.</li>
                <li><strong>EIS (Espectroscopía de Impedancia Electroquímica):</strong> Mide Rct (resistencia de transferencia de carga). Rct baja → buena actividad electroquímica.</li>
            </ul>` }
        ]
    }
};

// ======================== GLOSARIO ========================
const glosarioData = {
    es: {
        'Nanómetro': 'Unidad de longitud equivalente a 10⁻⁹ metros. Es la escala donde operan los nanomateriales (1-100 nm).',
        'Top-Down': 'Enfoque de fabricación que reduce materiales macroscópicos hasta la nanoescala. Ejemplo: molienda mecánica.',
        'Bottom-Up': 'Enfoque que construye nanomateriales a partir de átomos o moléculas. Ejemplo: Sol-Gel, reducción química.',
        'Nucleación': 'Etapa de la síntesis Bottom-Up donde se forman los primeros núcleos sólidos (semillas) a partir de átomos en solución.',
        'Maduración de Ostwald': 'Proceso donde partículas pequeñas se disuelven y las grandes crecen, afectando la monodispersidad.',
        'Sol-Gel': 'Método Bottom-Up que transforma un sol (coloide) en un gel tridimensional mediante hidrólisis y condensación.',
        'Aerogel': 'Gel seco obtenido por secado supercrítico. Altamente poroso, ultraligero, de baja densidad.',
        'Xerogel': 'Gel seco obtenido por secado convencional (evaporación). Es denso y contraído.',
        'SEM': 'Microscopía Electrónica de Barrido. Analiza superficie y morfología. Requiere muestras conductoras o recubrimiento.',
        'TEM': 'Microscopía Electrónica de Transmisión. Visualiza estructura interna y planos atómicos. Resolución atómica.',
        'XRD': 'Difracción de Rayos X. Identifica fases cristalinas y tamaño de cristalita mediante la ley de Bragg y ecuación de Scherrer.',
        'DLS': 'Dispersión Dinámica de Luz. Mide tamaño hidrodinámico en suspensión por movimiento browniano.',
        'Potencial Zeta': 'Mide carga superficial. |ζ| > 30 mV → estable. |ζ| < 15 mV → inestable.',
        'SPR': 'Resonancia de Plasmón Superficial. Fenómeno óptico en nanopartículas metálicas (Au, Ag).',
        'Raman': 'Espectroscopía por dispersión inelástica. Bandas G (sp²) y D (defectos) en carbonosos.',
        'FTIR': 'Espectroscopía Infrarroja por Transformada de Fourier. Identifica grupos funcionales.',
        'CV': 'Voltamperometría Cíclica. Estudia procesos redox, reversibilidad y área electroactiva.',
        'EIS': 'Espectroscopía de Impedancia Electroquímica. Mide resistencia de transferencia de carga (Rct).',
        'Grafeno': 'Lámina 2D de carbono sp². Resistente, conductor, transparente.',
        'Nanotubo de carbono': 'Estructura cilíndrica de carbono sp². SWCNT (una pared) o MWCNT (múltiples).',
        'Superparamagnetismo': 'Comportamiento de NPs ferromagnéticas < 20 nm. No retienen magnetización sin campo externo.',
        'Síntesis verde': 'Usa extractos de plantas como agentes reductores. Sostenible y económico.',
        'Confinamiento cuántico': 'Band gap aumenta al reducir tamaño en semiconductores nanométricos.',
        'BET': 'Método de Brunauer-Emmett-Teller para área superficial por adsorción de N₂.',
        'AFM': 'Microscopía de Fuerza Atómica. "Palpa" la superficie con una punta. Modos: contacto, tapping.',
        'Molienda mecánica': 'Método Top-Down que fragmenta materiales por impacto de bolas. Puede producir soldadura fría.',
        'Hidrotermal': 'Síntesis Bottom-Up a alta presión y temperatura en autoclave.',
        'Precipitación química': 'Método Bottom-Up donde una solución precursora se convierte en sólido por sobresaturación.',
        'EDS': 'Espectroscopía de Energía Dispersiva de Rayos X. Análisis elemental acoplado a SEM.',
        'SAED': 'Difracción de Electrones de Área Seleccionada. Modo TEM para determinar estructura cristalina.'
    },
    en: {
        'Nanometer': 'Unit of length equal to 10⁻⁹ meters. Scale where nanomaterials operate (1-100 nm).',
        'Top-Down': 'Manufacturing approach reducing macroscopic materials to nanoscale. Example: mechanical milling.',
        'Bottom-Up': 'Approach building nanomaterials from atoms or molecules. Example: Sol-Gel, chemical reduction.',
        'Nucleation': 'Stage of Bottom-Up synthesis where the first solid nuclei (seeds) are formed.',
        'Ostwald Ripening': 'Process where small particles dissolve and large ones grow, affecting monodispersity.',
        'Sol-Gel': 'Bottom-Up method transforming a sol (colloid) into a gel through hydrolysis and condensation.',
        'Aerogel': 'Dry gel obtained by supercritical drying. Highly porous, ultra-light, low density.',
        'Xerogel': 'Dry gel obtained by conventional drying (evaporation). Dense and collapsed.',
        'SEM': 'Scanning Electron Microscopy. Analyzes surface and morphology. Requires conductive samples or coating.',
        'TEM': 'Transmission Electron Microscopy. Visualizes internal structure and atomic planes. Atomic resolution.',
        'XRD': 'X-Ray Diffraction. Identifies crystalline phases and crystallite size via Bragg\'s law and Scherrer equation.',
        'DLS': 'Dynamic Light Scattering. Measures hydrodynamic size in suspension by Brownian motion.',
        'Zeta Potential': 'Measures surface charge. |ζ| > 30 mV → stable. |ζ| < 15 mV → unstable.',
        'SPR': 'Surface Plasmon Resonance. Optical phenomenon in metallic nanoparticles (Au, Ag).',
        'Raman': 'Spectroscopy by inelastic scattering. G (sp²) and D (defects) bands in carbonaceous materials.',
        'FTIR': 'Fourier Transform Infrared Spectroscopy. Identifies functional groups.',
        'CV': 'Cyclic Voltammetry. Studies redox processes, reversibility and electroactive area.',
        'EIS': 'Electrochemical Impedance Spectroscopy. Measures charge transfer resistance (Rct).',
        'Graphene': '2D sheet of sp² carbon. Strong, conductive, transparent.',
        'Carbon nanotube': 'Cylindrical structure of sp² carbon. SWCNT (single-wall) or MWCNT (multi-wall).',
        'Superparamagnetism': 'Behavior of ferromagnetic NPs < 20 nm. Do not retain magnetization without external field.',
        'Green synthesis': 'Uses plant extracts as reducing agents. Sustainable and economical.',
        'Quantum confinement': 'Band gap increases when reducing size in nanoscale semiconductors.',
        'BET': 'Brunauer-Emmett-Teller method for surface area by N₂ adsorption.',
        'AFM': 'Atomic Force Microscopy. "Touches" surface with a tip. Modes: contact, tapping.',
        'Mechanical milling': 'Top-Down method fragmenting materials by ball impact. Can cause cold welding.',
        'Hydrothermal': 'Bottom-Up synthesis at high pressure and temperature in autoclave.',
        'Chemical precipitation': 'Bottom-Up method where precursor solution becomes solid by supersaturation.',
        'EDS': 'Energy Dispersive X-ray Spectroscopy. Elemental analysis coupled to SEM.',
        'SAED': 'Selected Area Electron Diffraction. TEM mode for crystal structure determination.'
    }
};

// ======================== EXÁMENES (60 preguntas) ========================
const examData = {
    es: [
        // --- 25 de selección simple (originales) ---
        { tipo: 'simple', pregunta: 'El enfoque Top-Down en la fabricación de nanomateriales se basa en…', opciones: ['Construir estructuras átomo por átomo.', 'Reducir progresivamente materiales macroscópicos.', 'Ensamblar nanopartículas a partir de iones.', 'Depositar capas atómicas sobre una superficie.'], correcta: 1 },
        { tipo: 'simple', pregunta: '¿Cuál es un problema característico de la molienda mecánica?', opciones: ['Nucleación heterogénea.', 'Maduración de Ostwald.', 'Soldadura fría.', 'Hidrólisis prematura.'], correcta: 2 },
        { tipo: 'simple', pregunta: 'En la síntesis Bottom-Up, la etapa donde se forman los primeros núcleos sólidos se llama…', opciones: ['Maduración de Ostwald.', 'Sobresaturación.', 'Nucleación.', 'Crecimiento cristalino.'], correcta: 2 },
        { tipo: 'simple', pregunta: 'La maduración de Ostwald consiste en…', opciones: ['Formación de múltiples núcleos simultáneos.', 'Partículas pequeñas se disuelven, grandes crecen.', 'Aumento brusco de temperatura.', 'Precipitación del precursor.'], correcta: 1 },
        { tipo: 'simple', pregunta: '¿Qué diferencia fundamental existe entre un xerogel y un aerogel?', opciones: ['El xerogel es poroso y ultraligero.', 'El xerogel se obtiene por secado convencional; el aerogel por secado supercrítico.', 'El xerogel tiene mayor área BET.', 'El aerogel se obtiene a temperatura ambiente.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'Un potencial zeta de ~45 mV en una suspensión de nanopartículas indica…', opciones: ['Suspensión inestable.', 'Suspensión estable.', 'Punto isoeléctrico.', 'Alta agregación.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'La técnica DLS se basa en…', opciones: ['Difracción de rayos X.', 'Movimiento browniano y fluctuaciones de luz.', 'Corriente eléctrica generada por absorción de luz.', 'Adsorción de nitrógeno.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'En espectroscopía Raman, la banda D indica…', opciones: ['Carbono sp² perfecto.', 'Defectos estructurales.', 'Alta conductividad.', 'Alta cristalinidad.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'En CV, un pico de corriente positiva indica…', opciones: ['Reducción (ganancia de electrones).', 'Oxidación (pérdida de electrones).', 'Alta impedancia.', 'Reacción irreversible.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'En la síntesis verde, los flavonoides y terpenoides funcionan como…', opciones: ['Precursores metálicos.', 'Agentes reductores.', 'Catalizadores.', 'Capas conductoras.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El grafeno es un material…', opciones: ['0D.', '1D.', '2D.', '3D.'], correcta: 2 },
        { tipo: 'simple', pregunta: 'Los nanotubos de carbono pueden ser…', opciones: ['Conductores o semiconductores.', 'Solo conductores.', 'Solo aislantes.', 'Solo magnéticos.'], correcta: 0 },
        { tipo: 'simple', pregunta: 'El SEM requiere que la muestra sea…', opciones: ['Gruesa y transparente.', 'Conductora o recubierta con metal.', 'Líquida.', 'Biológica fresca.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El TEM requiere una muestra…', opciones: ['Gruesa (> 1 μm).', 'Ultrafina (< 100 nm).', 'Recubierta con oro.', 'Líquida.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'La ley de Bragg relaciona…', opciones: ['d, λ y θ.', 'Tamaño y forma.', 'Carga y potencial.', 'Corriente y voltaje.'], correcta: 0 },
        { tipo: 'simple', pregunta: 'La ecuación de Scherrer calcula…', opciones: ['Tamaño hidrodinámico.', 'Tamaño de cristalita.', 'Potencial zeta.', 'Área BET.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El área superficial BET se mide con…', opciones: ['Luz visible.', 'Adsorción de N₂ a 77 K.', 'Difracción de electrones.', 'Espectroscopía Raman.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El superparamagnetismo ocurre en NPs de…', opciones: ['Oro.', 'Hierro < 20 nm.', 'Plata.', 'Silicio.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'La síntesis hidrotermal usa…', opciones: ['Alta presión y temperatura.', 'Extractos de plantas.', 'Molienda mecánica.', 'Vaporización.'], correcta: 0 },
        { tipo: 'simple', pregunta: 'Los nanocompuestos exfoliados tienen…', opciones: ['Láminas de arcilla separadas.', 'Agregados de arcilla.', 'Polímeros sin arcilla.', 'Solo nanopartículas metálicas.'], correcta: 0 },
        { tipo: 'simple', pregunta: 'La espectroscopía FTIR identifica…', opciones: ['Tamaño de partícula.', 'Grupos funcionales.', 'Estructura cristalina.', 'Carga superficial.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'La EIS mide…', opciones: ['Potenciales redox.', 'Resistencia de transferencia de carga.', 'Tamaño de partícula.', 'Área superficial.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El confinamiento cuántico ocurre en…', opciones: ['Metales.', 'Semiconductores nanométricos.', 'Polímeros.', 'Cerámicos.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El SPR se observa en…', opciones: ['Grafeno.', 'Nanopartículas metálicas.', 'Nanotubos.', 'Polímeros.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'Humberto Fernández-Morán fue pionero en…', opciones: ['Síntesis verde.', 'Bisturí de diamante y criomicroscopía.', 'Nanotubos de carbono.', 'Puntos cuánticos.'], correcta: 1 },
        // --- 12 de Verdadero/Falso (originales) ---
        { tipo: 'vf', pregunta: 'La nucleación heterogénea requiere menor energía de activación que la homogénea.', correcta: true },
        { tipo: 'vf', pregunta: 'El grafeno es un material aislante.', correcta: false },
        { tipo: 'vf', pregunta: 'El área BET se mide con adsorción de nitrógeno a 77 K.', correcta: true },
        { tipo: 'vf', pregunta: 'Los nanotubos de carbono son más resistentes que el acero.', correcta: true },
        { tipo: 'vf', pregunta: 'El potencial zeta mide el tamaño de las nanopartículas.', correcta: false },
        { tipo: 'vf', pregunta: 'La banda D en Raman indica alta cristalinidad.', correcta: false },
        { tipo: 'vf', pregunta: 'El superparamagnetismo es exclusivo de la nanoescala.', correcta: true },
        { tipo: 'vf', pregunta: 'La síntesis verde es más costosa que la química convencional.', correcta: false },
        { tipo: 'vf', pregunta: 'El TEM puede visualizar átomos individuales.', correcta: true },
        { tipo: 'vf', pregunta: 'La soldadura fría es un problema de la molienda mecánica.', correcta: true },
        { tipo: 'vf', pregunta: 'El xerogel se obtiene por secado supercrítico.', correcta: false },
        { tipo: 'vf', pregunta: 'El confinamiento cuántico aumenta el band gap al reducir el tamaño.', correcta: true },
        // --- 13 de Completación (originales) ---
        { tipo: 'completar', pregunta: 'La ecuación de ________ se usa para calcular el tamaño de cristalita por XRD.', correcta: ['Scherrer', 'scherrer'] },
        { tipo: 'completar', pregunta: 'El fenómeno donde partículas pequeñas se disuelven y grandes crecen es la ________ de Ostwald.', correcta: ['maduración', 'maduracion'] },
        { tipo: 'completar', pregunta: 'La técnica que mide carga superficial es el potencial ________.', correcta: ['zeta', 'Zeta'] },
        { tipo: 'completar', pregunta: 'El ________ es un gel seco por secado convencional, denso y contraído.', correcta: ['xerogel', 'Xerogel'] },
        { tipo: 'completar', pregunta: 'El ________ es un gel seco por secado supercrítico, ultraligero y poroso.', correcta: ['aerogel', 'Aerogel'] },
        { tipo: 'completar', pregunta: 'La ________ de superficie es la oscilación colectiva de electrones en NPs metálicas.', correcta: ['plasmón', 'plasmon'] },
        { tipo: 'completar', pregunta: 'La ley de ________ relaciona nλ = 2d·sinθ.', correcta: ['Bragg', 'bragg'] },
        { tipo: 'completar', pregunta: 'La microscopía de ________ atómica (AFM) "palpa" la superficie con una punta.', correcta: ['fuerza', 'Fuerza'] },
        { tipo: 'completar', pregunta: 'La espectroscopía ________ identifica grupos funcionales por vibraciones moleculares.', correcta: ['FTIR', 'ftir'] },
        { tipo: 'completar', pregunta: 'La ________ cíclica (CV) estudia procesos redox y reversibilidad.', correcta: ['voltamperometría', 'voltamperometria'] },
        { tipo: 'completar', pregunta: 'La resistencia de ________ de carga (Rct) se mide por EIS.', correcta: ['transferencia', 'Transferencia'] },
        { tipo: 'completar', pregunta: 'El ________ es una lámina 2D de carbono sp² con estructura de panal.', correcta: ['grafeno', 'Grafeno'] },
        { tipo: 'completar', pregunta: 'Humberto Fernández-Morán inventó el ________ de diamante.', correcta: ['bisturí', 'bisturi'] },
        // --- 10 NUEVAS de ANÁLISIS (con gráficos) ---
        { 
            tipo: 'analisis',
            pregunta: 'Observa el siguiente gráfico de distribución de tamaño de nanopartículas (DLS). ¿Cuál es la población más abundante?',
            grafico: 'dls',
            opciones: ['10-20 nm', '30-50 nm', '60-80 nm', '90-110 nm'],
            correcta: 1,
            datos: '<svg width="300" height="140" viewBox="0 0 300 140"><rect x="20" y="100" width="30" height="30" fill="#2a7a2a" rx="4"/><rect x="60" y="60" width="30" height="70" fill="#2a7a2a" rx="4"/><rect x="100" y="80" width="30" height="50" fill="#2a7a2a" rx="4"/><rect x="140" y="110" width="30" height="20" fill="#2a7a2a" rx="4"/><rect x="180" y="90" width="30" height="40" fill="#2a7a2a" rx="4"/><text x="22" y="135" font-size="10" fill="#333">10</text><text x="62" y="135" font-size="10" fill="#333">30</text><text x="102" y="135" font-size="10" fill="#333">50</text><text x="142" y="135" font-size="10" fill="#333">70</text><text x="182" y="135" font-size="10" fill="#333">90</text><text x="10" y="95" font-size="9" fill="#333">Alta</text><text x="10" y="50" font-size="9" fill="#333">Baja</text><text x="160" y="150" font-size="10" fill="#333" text-anchor="middle">Tamaño (nm)</text></svg>'
        },
        { 
            tipo: 'analisis',
            pregunta: 'Este espectro UV-Vis muestra el SPR de nanopartículas de oro. ¿Qué indica el pico alrededor de 520 nm?',
            grafico: 'uvvis',
            opciones: ['Partículas de ~20 nm esféricas', 'Partículas de ~80 nm', 'Agregación de partículas', 'Partículas con forma de varilla'],
            correcta: 0,
            datos: '<svg width="300" height="120" viewBox="0 0 300 120"><polyline points="20,100 50,95 80,85 110,70 140,50 170,40 200,45 230,60 260,80 290,90" fill="none" stroke="#2a7a2a" stroke-width="3"/><circle cx="170" cy="40" r="5" fill="#c0392b"/><text x="155" y="30" font-size="9" fill="#c0392b">520 nm</text><text x="280" y="115" font-size="9" fill="#333">Longitud de onda (nm)</text><text x="10" y="50" font-size="9" fill="#333">Absorbancia</text></svg>'
        },
        { 
            tipo: 'analisis',
            pregunta: 'En el patrón de XRD, ¿qué indica el ensanchamiento de los picos?',
            grafico: 'xrd',
            opciones: ['Cristales grandes y perfectos', 'Cristales pequeños (nanométricos)', 'Material amorfo', 'Alta cristalinidad'],
            correcta: 1,
            datos: '<svg width="300" height="120" viewBox="0 0 300 120"><rect x="20" y="20" width="10" height="90" fill="#2a7a2a"/><rect x="50" y="30" width="10" height="80" fill="#2a7a2a"/><rect x="80" y="25" width="10" height="85" fill="#2a7a2a"/><rect x="110" y="35" width="10" height="75" fill="#2a7a2a"/><rect x="140" y="20" width="10" height="90" fill="#2a7a2a"/><rect x="170" y="40" width="10" height="70" fill="#2a7a2a"/><text x="120" y="115" font-size="9" fill="#333">2θ</text><text x="10" y="50" font-size="9" fill="#333">Intensidad</text></svg>'
        },
        { 
            tipo: 'analisis',
            pregunta: 'En el espectro Raman, ¿qué indica la relación ID/IG alta?',
            grafico: 'raman',
            opciones: ['Alta calidad de grafeno', 'Muchos defectos en el material', 'Alta conductividad', 'Material perfectamente cristalino'],
            correcta: 1,
            datos: '<svg width="300" height="120" viewBox="0 0 300 120"><polyline points="20,90 80,85 100,80 130,50 160,85 200,80 250,85 280,90" fill="none" stroke="#2a7a2a" stroke-width="3"/><text x="120" y="45" font-size="9" fill="#c0392b">Banda D</text><text x="185" y="45" font-size="9" fill="#2a7a2a">Banda G</text><text x="260" y="115" font-size="9" fill="#333">Número de onda (cm⁻¹)</text><text x="10" y="50" font-size="9" fill="#333">Intensidad</text></svg>'
        },
        { 
            tipo: 'analisis',
            pregunta: 'Observa el voltamperograma cíclico (CV). ¿Qué indica el pico positivo?',
            grafico: 'cv',
            opciones: ['Proceso de reducción', 'Proceso de oxidación', 'Reacción irreversible', 'Capacitancia'],
            correcta: 1,
            datos: '<svg width="300" height="120" viewBox="0 0 300 120"><polyline points="20,100 60,80 100,40 140,60 180,40 220,80 260,60 280,90" fill="none" stroke="#2a7a2a" stroke-width="3"/><circle cx="100" cy="40" r="5" fill="#c0392b"/><text x="85" y="30" font-size="9" fill="#c0392b">Pico +</text><text x="120" y="115" font-size="9" fill="#333">Potencial (V)</text><text x="10" y="50" font-size="9" fill="#333">Corriente</text></svg>'
        },
        { 
            tipo: 'analisis',
            pregunta: 'En el gráfico de isoterma BET, ¿qué indica la región de monocapa?',
            grafico: 'bet',
            opciones: ['Adsorción en multicapas', 'Formación de la primera capa de N₂', 'Condensación capilar', 'Saturación del material'],
            correcta: 1,
            datos: '<svg width="300" height="120" viewBox="0 0 300 120"><polyline points="20,110 60,95 100,75 140,55 180,40 220,30 260,25 280,23" fill="none" stroke="#2a7a2a" stroke-width="3"/><circle cx="100" cy="75" r="5" fill="#c0392b"/><text x="80" y="65" font-size="8" fill="#c0392b">Monocapa</text><text x="250" y="115" font-size="9" fill="#333">P/P₀</text><text x="10" y="50" font-size="9" fill="#333">Volumen adsorbido</text></svg>'
        },
        { 
            tipo: 'analisis',
            pregunta: 'En el espectro FTIR, ¿qué grupo funcional corresponde al pico ~1700 cm⁻¹?',
            grafico: 'ftir',
            opciones: ['O-H (alcohol)', 'C=O (carbonilo)', 'C-H (alcano)', 'N-H (amina)'],
            correcta: 1,
            datos: '<svg width="300" height="120" viewBox="0 0 300 120"><polyline points="20,100 80,95 120,90 160,50 200,85 240,90 280,95" fill="none" stroke="#2a7a2a" stroke-width="3"/><text x="145" y="45" font-size="9" fill="#c0392b">1700 cm⁻¹</text><text x="250" y="115" font-size="9" fill="#333">Número de onda (cm⁻¹)</text><text x="10" y="50" font-size="9" fill="#333">Transmitancia</text></svg>'
        },
        { 
            tipo: 'analisis',
            pregunta: 'En el gráfico de Nyquist (EIS), ¿qué indica un semicírculo pequeño?',
            grafico: 'eis',
            opciones: ['Alta resistencia de transferencia de carga', 'Baja resistencia de transferencia de carga', 'Alta capacitancia', 'Proceso de difusión lento'],
            correcta: 1,
            datos: '<svg width="300" height="120" viewBox="0 0 300 120"><path d="M 20,100 A 100,80 0 0,1 220,100" fill="none" stroke="#2a7a2a" stroke-width="3"/><text x="120" y="70" font-size="9" fill="#333">Rct</text><text x="250" y="115" font-size="9" fill="#333">Z\' (Ω)</text><text x="10" y="50" font-size="9" fill="#333">-Z" (Ω)</text></svg>'
        },
        { 
            tipo: 'analisis',
            pregunta: 'Observa la imagen SEM de nanopartículas. ¿Qué morfología predominante se observa?',
            grafico: 'sem',
            opciones: ['Esferas perfectas', 'Agregados irregulares', 'Nanofibras', 'Láminas 2D'],
            correcta: 1,
            datos: '<svg width="300" height="120" viewBox="0 0 300 120"><circle cx="60" cy="60" r="15" fill="#2a7a2a" opacity="0.3"/><circle cx="100" cy="70" r="12" fill="#2a7a2a" opacity="0.3"/><circle cx="140" cy="55" r="18" fill="#2a7a2a" opacity="0.3"/><circle cx="180" cy="65" r="10" fill="#2a7a2a" opacity="0.3"/><circle cx="220" cy="50" r="20" fill="#2a7a2a" opacity="0.3"/><circle cx="80" cy="40" r="8" fill="#2a7a2a" opacity="0.3"/><circle cx="160" cy="90" r="14" fill="#2a7a2a" opacity="0.3"/><text x="140" y="115" font-size="9" fill="#333">Micrografía SEM</text></svg>'
        },
        { 
            tipo: 'analisis',
            pregunta: 'En el gráfico de DLS, ¿qué índice de polidispersidad (PdI) indica una muestra monodispersa?',
            grafico: 'dls_pdi',
            opciones: ['PdI > 0.7', 'PdI < 0.1', 'PdI = 0.5', 'PdI = 1.0'],
            correcta: 1,
            datos: '<svg width="300" height="120" viewBox="0 0 300 120"><rect x="40" y="30" width="15" height="80" fill="#2a7a2a"/><rect x="65" y="35" width="15" height="75" fill="#2a7a2a"/><rect x="90" y="40" width="15" height="70" fill="#2a7a2a"/><rect x="115" y="45" width="15" height="65" fill="#2a7a2a"/><rect x="140" y="50" width="15" height="60" fill="#2a7a2a"/><rect x="165" y="55" width="15" height="55" fill="#2a7a2a"/><rect x="190" y="60" width="15" height="50" fill="#2a7a2a"/><rect x="215" y="65" width="15" height="45" fill="#2a7a2a"/><text x="120" y="115" font-size="9" fill="#333">Distribución estrecha → PdI bajo</text></svg>'
        }
    ],
    en: [] // Similar pero traducido
};

// ======================== ESTADO GLOBAL ========================
let currentLang = 'es';
let currentTheme = 'light';
let currentFase = 1;
let currentNivel = '1.1';
let respuestasUsuario = [];
let respuestasCompletar = [];
let completarVerificados = [];

// ======================== FUNCIONES PRINCIPALES ========================
function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.getElementById('langLabel').textContent = lang.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    renderAll();
}

function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    currentTheme = newTheme;
    document.getElementById('themeToggle').innerHTML = `<i class="fas ${newTheme === 'dark' ? 'fa-sun' : 'fa-moon'}"></i>`;
    localStorage.setItem('theme', newTheme);
}

function setFase(fase) {
    currentFase = fase;
    document.querySelectorAll('.fase-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`.fase-btn[data-fase="${fase}"]`)?.classList.add('active');
    if (fase === 3) {
        renderExamenes();
    } else if (fase === 4) {
        renderHerramientas();
    } else {
        renderNiveles();
        const niveles = fasesData[fase]?.niveles || [];
        if (niveles.length > 0) {
            currentNivel = niveles[0].id;
            renderContenido();
        }
    }
}

function renderNiveles() {
    const nav = document.getElementById('navTabs');
    const data = fasesData[currentFase];
    if (!data) { nav.innerHTML = ''; return; }
    let html = '';
    data.niveles.forEach(n => {
        const active = n.id === currentNivel ? 'active' : '';
        html += `<button class="nav-btn ${active}" data-nivel="${n.id}"><i class="fas fa-circle"></i> ${n.id} <span class="badge-level">${n.titulo.split('·')[0].trim()}</span></button>`;
    });
    nav.innerHTML = html;
    nav.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            currentNivel = this.dataset.nivel;
            renderNiveles();
            renderContenido();
        });
    });
}

function renderContenido() {
    const panel = document.getElementById('panel-content');
    const data = fasesData[currentFase];
    if (!data) { panel.innerHTML = '<p>Cargando...</p>'; return; }
    const nivel = data.niveles.find(n => n.id === currentNivel);
    if (!nivel) { panel.innerHTML = '<p>Nivel no encontrado</p>'; return; }
    
    panel.innerHTML = `
        <div class="modulo-header">
            <h2><i class="fas fa-${currentFase === 1 ? 'atom' : 'microscope'}"></i> ${data.nombre}</h2>
            <span class="badge">NIVEL ${nivel.id}</span>
            <button class="speaker-btn" onclick="speakText(this)" style="margin-left:auto;"><i class="fas fa-volume-up"></i> Escuchar</button>
        </div>
        <div class="seccion-contenido">
            <div class="text-with-speaker">
                <div class="text-content">
                    <h3>${nivel.titulo}</h3>
                    ${nivel.contenido}
                </div>
            </div>
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;margin-top:1rem;">
            <button class="btn-soft" id="btnAnterior"><i class="fas fa-arrow-left"></i> Anterior</button>
            <button class="btn-primary" id="btnSiguiente">Siguiente <i class="fas fa-arrow-right"></i></button>
        </div>
    `;
    
    document.getElementById('btnAnterior')?.addEventListener('click', () => {
        const niveles = data.niveles;
        const idx = niveles.findIndex(n => n.id === currentNivel);
        if (idx > 0) { currentNivel = niveles[idx-1].id; renderNiveles(); renderContenido(); }
    });
    document.getElementById('btnSiguiente')?.addEventListener('click', () => {
        const niveles = data.niveles;
        const idx = niveles.findIndex(n => n.id === currentNivel);
        if (idx < niveles.length - 1) { currentNivel = niveles[idx+1].id; renderNiveles(); renderContenido(); }
    });
}

// ======================== EXÁMENES (60 preguntas) ========================
function renderExamenes() {
    const panel = document.getElementById('panel-content');
    const preguntas = examData[currentLang] || examData.es;
    if (respuestasUsuario.length !== preguntas.length) {
        respuestasUsuario = new Array(preguntas.length).fill(null);
        respuestasCompletar = new Array(preguntas.length).fill('');
        completarVerificados = new Array(preguntas.length).fill(false);
    }
    let html = `
        <div class="flex-between" style="margin-bottom:1.5rem;">
            <h3><i class="fas fa-pencil-alt" style="color:var(--accent-light);"></i> Exámenes · ${preguntas.length} preguntas</h3>
            <button class="btn-soft" id="reiniciarExamen"><i class="fas fa-redo"></i> Reiniciar</button>
        </div>
        <p style="color:var(--text-muted);margin-bottom:1rem;">Selecciona la respuesta. Para preguntas de completación, escribe y presiona "Verificar".</p>
        <div id="contenedorPreguntas"></div>
        <div style="margin-top:1.5rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
            <span id="contadorCorrectas" style="background:var(--border-color);padding:0.4rem 1.2rem;border-radius:40px;font-weight:700;">0 / ${preguntas.length} correctas</span>
            <span id="contadorRespondidas" style="background:var(--border-color);padding:0.4rem 1.2rem;border-radius:40px;font-weight:600;">Respondidas: 0</span>
        </div>
    `;
    panel.innerHTML = html;
    renderPreguntas();
    document.getElementById('reiniciarExamen')?.addEventListener('click', function() {
        const p = examData[currentLang] || examData.es;
        respuestasUsuario = new Array(p.length).fill(null);
        respuestasCompletar = new Array(p.length).fill('');
        completarVerificados = new Array(p.length).fill(false);
        renderPreguntas();
        actualizarContador();
    });
}

function renderPreguntas() {
    const contenedor = document.getElementById('contenedorPreguntas');
    if (!contenedor) return;
    const preguntas = examData[currentLang] || examData.es;
    let html = '';
    preguntas.forEach((p, idx) => {
        html += `<div class="question-box">`;
        html += `<p><strong>${idx+1}. ${p.pregunta}</strong>`;
        if (p.tipo === 'vf') html += ` <span class="badge-green">V/F</span>`;
        else if (p.tipo === 'completar') html += ` <span class="badge-green">Completar</span>`;
        else if (p.tipo === 'analisis') html += ` <span class="badge-green">📊 Análisis</span>`;
        else html += ` <span class="badge-green">Selección</span>`;
        html += `</p>`;

        // Gráfico para preguntas de análisis
        if (p.tipo === 'analisis' && p.datos) {
            html += `<div class="grafico-container">${p.datos}</div>`;
        }

        if (p.tipo === 'simple') {
            html += `<div class="options">`;
            p.opciones.forEach((opc, optIdx) => {
                const checked = (respuestasUsuario[idx] === optIdx) ? 'checked' : '';
                html += `<label><input type="radio" name="q${idx}" value="${optIdx}" ${checked} data-idx="${idx}" data-opt="${optIdx}"> ${opc}</label>`;
            });
            html += `</div>`;
            if (respuestasUsuario[idx] !== null) {
                const esCorrecta = (respuestasUsuario[idx] === p.correcta);
                html += `<div class="feedback ${esCorrecta ? 'correct' : 'incorrect'}">${esCorrecta ? '✅ Correcto' : '❌ Incorrecto. Respuesta: ' + p.opciones[p.correcta]}</div>`;
            }
        } else if (p.tipo === 'vf') {
            html += `<div class="options">`;
            ['Verdadero', 'Falso'].forEach((opc, optIdx) => {
                const checked = (respuestasUsuario[idx] === optIdx) ? 'checked' : '';
                html += `<label><input type="radio" name="q${idx}" value="${optIdx}" ${checked} data-idx="${idx}" data-opt="${optIdx}"> ${opc}</label>`;
            });
            html += `</div>`;
            if (respuestasUsuario[idx] !== null) {
                const esCorrecta = (respuestasUsuario[idx] === (p.correcta ? 0 : 1));
                html += `<div class="feedback ${esCorrecta ? 'correct' : 'incorrect'}">${esCorrecta ? '✅ Correcto' : '❌ Incorrecto. Respuesta: ' + (p.correcta ? 'Verdadero' : 'Falso')}</div>`;
            }
        } else if (p.tipo === 'completar') {
            const valor = respuestasCompletar[idx] || '';
            const verificado = completarVerificados[idx] || false;
            html += `<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">`;
            html += `<input type="text" class="input-text" id="completar_${idx}" value="${valor}" placeholder="Escribe tu respuesta..." style="flex:1;min-width:150px;">`;
            html += `<button class="btn-soft btn-verificar" onclick="verificarCompletar(${idx})"><i class="fas fa-check"></i> Verificar</button>`;
            html += `</div>`;
            if (verificado) {
                const esCorrecta = p.correcta.some(c => valor.toLowerCase().trim() === c.toLowerCase().trim());
                html += `<div class="feedback ${esCorrecta ? 'correct' : 'incorrect'}">${esCorrecta ? '✅ Correcto' : '❌ Incorrecto. Respuesta: ' + p.correcta[0]}</div>`;
            }
        } else if (p.tipo === 'analisis') {
            html += `<div class="options">`;
            p.opciones.forEach((opc, optIdx) => {
                const checked = (respuestasUsuario[idx] === optIdx) ? 'checked' : '';
                html += `<label><input type="radio" name="q${idx}" value="${optIdx}" ${checked} data-idx="${idx}" data-opt="${optIdx}"> ${opc}</label>`;
            });
            html += `</div>`;
            if (respuestasUsuario[idx] !== null) {
                const esCorrecta = (respuestasUsuario[idx] === p.correcta);
                html += `<div class="feedback ${esCorrecta ? 'correct' : 'incorrect'}">${esCorrecta ? '✅ Correcto' : '❌ Incorrecto. Respuesta: ' + p.opciones[p.correcta]}</div>`;
            }
        }
        html += `</div>`;
    });
    contenedor.innerHTML = html;

    // Eventos para radio buttons
    contenedor.querySelectorAll('.options input[type="radio"]').forEach(input => {
        input.addEventListener('change', function() {
            const idx = parseInt(this.dataset.idx);
            const opt = parseInt(this.dataset.opt);
            respuestasUsuario[idx] = opt;
            actualizarContador();
            renderPreguntas();
        });
    });

    // Eventos para inputs de completar (solo guardan, no verifican automáticamente)
    contenedor.querySelectorAll('input[type="text"]').forEach(input => {
        input.addEventListener('input', function() {
            const idx = parseInt(this.id.replace('completar_', ''));
            respuestasCompletar[idx] = this.value;
            // No verificamos automáticamente
            actualizarContador();
        });
    });

    actualizarContador();
}

// Función para verificar preguntas de completar manualmente
window.verificarCompletar = function(idx) {
    const preguntas = examData[currentLang] || examData.es;
    const p = preguntas[idx];
    if (!p || p.tipo !== 'completar') return;
    completarVerificados[idx] = true;
    const valor = respuestasCompletar[idx] || '';
    const esCorrecta = p.correcta.some(c => valor.toLowerCase().trim() === c.toLowerCase().trim());
    if (esCorrecta) {
        respuestasUsuario[idx] = 1; // marca como correcta
    } else {
        respuestasUsuario[idx] = 0; // marca como incorrecta
    }
    actualizarContador();
    renderPreguntas();
};

function actualizarContador() {
    const preguntas = examData[currentLang] || examData.es;
    let correctas = 0, respondidas = 0;
    preguntas.forEach((p, i) => {
        if (respuestasUsuario[i] !== null) respondidas++;
        if (p.tipo === 'simple' || p.tipo === 'analisis') {
            if (respuestasUsuario[i] === p.correcta) correctas++;
        } else if (p.tipo === 'vf') {
            if (respuestasUsuario[i] === (p.correcta ? 0 : 1)) correctas++;
        } else if (p.tipo === 'completar') {
            const val = respuestasCompletar[i] || '';
            if (p.correcta.some(c => val.toLowerCase().trim() === c.toLowerCase().trim())) correctas++;
        }
    });
    const ce = document.getElementById('contadorCorrectas');
    const re = document.getElementById('contadorRespondidas');
    if (ce) ce.textContent = `${correctas} / ${preguntas.length} correctas`;
    if (re) re.textContent = `Respondidas: ${respondidas}`;
}

// ======================== HERRAMIENTAS ========================
function renderHerramientas() {
    const panel = document.getElementById('panel-content');
    panel.innerHTML = `
        <h3><i class="fas fa-tools" style="color:var(--accent-light);"></i> Herramientas de estudio</h3>
        <div class="grid-2" style="margin-top:1rem;">
            <!-- Conversor de unidades -->
            <div class="card">
                <div class="card-title"><i class="fas fa-arrows-alt-h"></i> Conversor de unidades</div>
                <div class="conversor-grid" style="display:grid;gap:0.5rem;grid-template-columns:1fr auto 1fr;">
                    <input type="number" id="conversorValor" value="1" class="input-text" step="any">
                    <select id="conversorDesde" class="input-text" style="width:auto;">
                        <option value="nm">nm</option>
                        <option value="μm">μm</option>
                        <option value="Å">Å</option>
                        <option value="m">m</option>
                    </select>
                    <span style="text-align:center;padding:0.5rem;font-size:1.5rem;">→</span>
                    <input type="text" id="conversorResultado" class="input-text" readonly style="background:var(--bg-secondary);">
                    <select id="conversorHacia" class="input-text" style="width:auto;">
                        <option value="nm">nm</option>
                        <option value="μm" selected>μm</option>
                        <option value="Å">Å</option>
                        <option value="m">m</option>
                    </select>
                </div>
                <button class="btn-primary" id="btnConvertir" style="margin-top:0.5rem;"><i class="fas fa-sync"></i> Convertir</button>
                <div class="conversor-result" id="conversorInfo">1 nm = 0.001 μm</div>
            </div>

            <!-- Calculadora científica -->
            <div class="card">
                <div class="card-title"><i class="fas fa-calculator"></i> Calculadora científica</div>
                <div class="calc-grid" style="display:grid;gap:0.3rem;grid-template-columns:repeat(4,1fr);">
                    <div class="calc-display" id="calcDisplay">0</div>
                    <button class="calc-op" onclick="calcInput('C')">C</button>
                    <button class="calc-op" onclick="calcInput('(')">(</button>
                    <button class="calc-op" onclick="calcInput(')')">)</button>
                    <button class="calc-op" onclick="calcInput('÷')">÷</button>
                    <button onclick="calcInput('7')">7</button>
                    <button onclick="calcInput('8')">8</button>
                    <button onclick="calcInput('9')">9</button>
                    <button class="calc-op" onclick="calcInput('×')">×</button>
                    <button onclick="calcInput('4')">4</button>
                    <button onclick="calcInput('5')">5</button>
                    <button onclick="calcInput('6')">6</button>
                    <button class="calc-op" onclick="calcInput('-')">−</button>
                    <button onclick="calcInput('1')">1</button>
                    <button onclick="calcInput('2')">2</button>
                    <button onclick="calcInput('3')">3</button>
                    <button class="calc-op" onclick="calcInput('+')">+</button>
                    <button onclick="calcInput('0')" style="grid-column:span 2;">0</button>
                    <button onclick="calcInput('.')">.</button>
                    <button class="calc-op" onclick="calcInput('=')">=</button>
                </div>
                <div style="margin-top:0.5rem;display:flex;gap:0.3rem;flex-wrap:wrap;">
                    <button class="btn-soft" onclick="calcInput('π')">π</button>
                    <button class="btn-soft" onclick="calcInput('h')">h</button>
                    <button class="btn-soft" onclick="calcInput('c')">c</button>
                    <button class="btn-soft" onclick="calcInput('NA')">Nₐ</button>
                    <button class="btn-soft" onclick="calcInput('e')">e</button>
                    <button class="btn-soft" onclick="calcInput('sin(')">sin</button>
                    <button class="btn-soft" onclick="calcInput('cos(')">cos</button>
                    <button class="btn-soft" onclick="calcInput('sqrt(')">√</button>
                </div>
                <div style="margin-top:0.3rem;font-size:0.7rem;color:var(--text-muted);">
                    Constantes: h=6.626e-34 J·s, c=3e8 m/s, Nₐ=6.022e23 mol⁻¹, e=1.602e-19 C
                </div>
            </div>

            <!-- Lector de conceptos -->
            <div class="card">
                <div class="card-title"><i class="fas fa-highlighter"></i> Lector de conceptos</div>
                <textarea id="textoEntrada" class="input-text" rows="4" placeholder="Pega un texto sobre nanotecnología..."></textarea>
                <button class="btn-primary" style="margin-top:1rem;" id="analizarTexto"><i class="fas fa-microscope"></i> Analizar</button>
                <div id="resultadoAnalisis" class="tool-output" style="display:none;margin-top:0.5rem;">
                    <strong>Conceptos detectados:</strong>
                    <div id="listaConceptos" style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.3rem;"></div>
                </div>
            </div>

            <!-- Buscador de técnicas y glosario -->
            <div class="card">
                <div class="card-title"><i class="fas fa-camera"></i> Técnica al instante</div>
                <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                    <input type="text" id="inputTecnica" class="input-text" style="flex:1;" placeholder="SEM, TEM, XRD...">
                    <button class="btn-primary" id="buscarTecnica"><i class="fas fa-search"></i></button>
                </div>
                <div id="resultadoTecnica" class="tool-output" style="display:none;margin-top:0.5rem;">
                    <div id="descripcionTecnica"></div>
                </div>
                <div style="margin-top:1rem;">
                    <div class="card-title"><i class="fas fa-book"></i> Glosario interactivo</div>
                    <div id="glosarioChips" class="chip-group"></div>
                    <div id="definicionGlosario" class="tool-output" style="display:none;margin-top:0.5rem;">
                        <strong id="terminoGlosario"></strong>
                        <p id="definicionGlosarioTexto"></p>
                    </div>
                </div>
            </div>
        </div>
    `;
    cargarGlosarioChips();
    configurarHerramientas();
}

function configurarHerramientas() {
    // Conversor
    document.getElementById('btnConvertir')?.addEventListener('click', function() {
        const valor = parseFloat(document.getElementById('conversorValor').value) || 0;
        const desde = document.getElementById('conversorDesde').value;
        const hacia = document.getElementById('conversorHacia').value;
        const factores = { 'nm': 1e-9, 'μm': 1e-6, 'Å': 1e-10, 'm': 1 };
        const resultado = valor * factores[desde] / factores[hacia];
        document.getElementById('conversorResultado').value = resultado.toExponential(6);
        document.getElementById('conversorInfo').textContent = `${valor} ${desde} = ${resultado.toExponential(6)} ${hacia}`;
    });
    // Trigger inicial
    document.getElementById('btnConvertir')?.click();

    // Lector de conceptos
    document.getElementById('analizarTexto')?.addEventListener('click', function() {
        const texto = document.getElementById('textoEntrada').value.trim();
        const resultadoDiv = document.getElementById('resultadoAnalisis');
        const lista = document.getElementById('listaConceptos');
        if (!texto) { resultadoDiv.style.display = 'none'; return; }
        const conceptos = Object.keys(glosarioData[currentLang] || glosarioData.es);
        const encontrados = conceptos.filter(c => texto.toLowerCase().includes(c.toLowerCase()));
        if (encontrados.length === 0) {
            lista.innerHTML = '<span style="color:var(--text-muted);">No se detectaron conceptos.</span>';
        } else {
            lista.innerHTML = encontrados.map(c => `<span class="chip">${c}</span>`).join('');
        }
        resultadoDiv.style.display = 'block';
    });

    // Buscador de técnicas
    document.getElementById('buscarTecnica')?.addEventListener('click', function() {
        const input = document.getElementById('inputTecnica').value.trim().toLowerCase();
        const resultadoDiv = document.getElementById('resultadoTecnica');
        const descripcionDiv = document.getElementById('descripcionTecnica');
        if (!input) { resultadoDiv.style.display = 'none'; return; }
        const tecnicas = {
            'sem': 'Microscopía electrónica de barrido. Analiza superficie y morfología. Requiere muestras conductoras o recubrimiento.',
            'tem': 'Microscopía electrónica de transmisión. Visualiza estructura interna y planos atómicos. Resolución atómica.',
            'xrd': 'Difracción de rayos X. Identifica fases cristalinas y tamaño de cristalita mediante la ley de Bragg y ecuación de Scherrer.',
            'dls': 'Dispersión dinámica de luz. Mide tamaño hidrodinámico en suspensión por movimiento browniano.',
            'uv-vis': 'Espectroscopía UV-Vis. Detecta SPR en metales, band gap en semiconductores.',
            'ftir': 'Espectroscopía infrarroja por transformada de Fourier. Identifica grupos funcionales.',
            'raman': 'Espectroscopía Raman. Caracteriza materiales carbonáceos (bandas D y G).',
            'cv': 'Voltamperometría cíclica. Estudia procesos redox, reversibilidad y área electroactiva.',
            'eis': 'Espectroscopía de impedancia electroquímica. Mide resistencia de transferencia de carga (Rct).',
            'zeta': 'Potencial zeta. Mide carga superficial. |ζ| > 30 mV → estable.',
            'bet': 'Área superficial BET. Adsorción de N₂ a 77 K. Esencial para catalizadores.',
            'afm': 'Microscopía de fuerza atómica. "Palpa" la superficie con una punta. Modos: contacto, tapping.'
        };
        let encontrado = false;
        for (const [clave, desc] of Object.entries(tecnicas)) {
            if (input.includes(clave) || clave.includes(input)) {
                descripcionDiv.innerHTML = `<strong>${clave.toUpperCase()}</strong>: ${desc}`;
                encontrado = true; break;
            }
        }
        if (!encontrado) descripcionDiv.innerHTML = 'Técnica no reconocida. Prueba con: SEM, TEM, XRD, DLS, UV-Vis, FTIR, Raman, CV, EIS, Zeta, BET, AFM.';
        resultadoDiv.style.display = 'block';
    });
}

// ======================== CALCULADORA ========================
let calcExpression = '';

window.calcInput = function(value) {
    const display = document.getElementById('calcDisplay');
    if (!display) return;
    if (value === 'C') {
        calcExpression = '';
        display.textContent = '0';
        return;
    }
    if (value === '=') {
        try {
            let expr = calcExpression
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/π/g, 'Math.PI')
                .replace(/h/g, '6.626e-34')
                .replace(/c/g, '3e8')
                .replace(/NA/g, '6.022e23')
                .replace(/e/g, '1.602e-19')
                .replace(/sin\(/g, 'Math.sin(')
                .replace(/cos\(/g, 'Math.cos(')
                .replace(/sqrt\(/g, 'Math.sqrt(');
            const result = Function('"use strict"; return (' + expr + ')')();
            display.textContent = result;
            calcExpression = result.toString();
            return;
        } catch (e) {
            display.textContent = 'Error';
            calcExpression = '';
            return;
        }
    }
    if (calcExpression === '0' && value !== '.') {
        calcExpression = '';
    }
    calcExpression += value;
    display.textContent = calcExpression;
};

// ======================== GLOSARIO ========================
function cargarGlosarioChips() {
    const container = document.getElementById('glosarioChips');
    if (!container) return;
    const data = glosarioData[currentLang] || glosarioData.es;
    container.innerHTML = '';
    Object.keys(data).forEach(term => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = term;
        chip.addEventListener('click', function() {
            document.getElementById('terminoGlosario').textContent = term;
            document.getElementById('definicionGlosarioTexto').textContent = data[term];
            document.getElementById('definicionGlosario').style.display = 'block';
        });
        container.appendChild(chip);
    });
}

function renderAll() {
    setFase(currentFase);
}

// ======================== TEXTO A VOZ ========================
let currentUtterance = null;

window.speakText = function(btn) {
    const container = btn.closest('.seccion-contenido') || btn.closest('.modulo-header');
    let text = '';
    if (container) {
        const content = container.querySelector('.text-content') || container;
        text = content.textContent.trim();
    } else {
        const parent = btn.closest('div');
        if (parent) text = parent.textContent.trim();
    }
    if (!text) return;
    if (currentUtterance) {
        window.speechSynthesis.cancel();
        currentUtterance = null;
        document.querySelectorAll('.speaker-btn.playing').forEach(b => b.classList.remove('playing'));
        if (btn) btn.classList.remove('playing');
        return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentLang === 'es' ? 'es-ES' : 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    let neutralVoice = voices.find(v => v.lang.startsWith(currentLang === 'es' ? 'es' : 'en') && (v.name.includes('Google') || v.name.includes('Microsoft')));
    if (neutralVoice) utterance.voice = neutralVoice;
    utterance.onstart = function() { btn.classList.add('playing'); };
    utterance.onend = function() { btn.classList.remove('playing'); currentUtterance = null; };
    utterance.onerror = function() { btn.classList.remove('playing'); currentUtterance = null; };
    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
};

// ======================== INICIALIZACIÓN ========================
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        currentTheme = savedTheme;
        document.getElementById('themeToggle').innerHTML = `<i class="fas ${savedTheme === 'dark' ? 'fa-sun' : 'fa-moon'}"></i>`;
    }
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('langToggle').addEventListener('click', function() {
        const newLang = currentLang === 'es' ? 'en' : 'es';
        applyLanguage(newLang);
    });
    document.querySelectorAll('.fase-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const fase = parseInt(this.dataset.fase);
            setFase(fase);
        });
    });
    applyLanguage('es');
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log('SW registrado'))
            .catch(err => console.warn('SW falló:', err));
    }
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = function() {
        window.speechSynthesis.getVoices();
    };
});