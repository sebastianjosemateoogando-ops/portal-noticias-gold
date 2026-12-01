/**
 * AURUM NEWS - Catálogo Curado de Noticias para Modo Demostración y Respaldo (HTTP 429)
 * Contiene 24 reportajes editoriales completos distribuidos en las 8 categorías,
 * con soporte nativo en Español Castellano (es), Inglés (en) y Francés (fr).
 */

(function attachAurumMockData(globalScope) {
  function buildCoverSvg(tag, accentHex, glyph) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0B0D10"/>
          <stop offset="55%" stop-color="#14181F"/>
          <stop offset="100%" stop-color="#1E2533"/>
        </linearGradient>
        <linearGradient id="au" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF2A3"/>
          <stop offset="45%" stop-color="${accentHex}"/>
          <stop offset="100%" stop-color="#996515"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <circle cx="670" cy="110" r="170" fill="${accentHex}" fill-opacity="0.08"/>
      <circle cx="130" cy="400" r="140" fill="#D4AF37" fill-opacity="0.06"/>
      <rect x="28" y="28" width="744" height="444" rx="16" fill="none" stroke="url(#au)" stroke-opacity="0.55" stroke-width="2"/>
      <text x="64" y="96" font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="20" letter-spacing="4" fill="url(#au)">AURUM EDITORIAL · ${tag}</text>
      <text x="400" y="285" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="112" fill="url(#au)" fill-opacity="0.9">${glyph}</text>
      <line x1="220" y1="340" x2="580" y2="340" stroke="url(#au)" stroke-opacity="0.45" stroke-width="2"/>
      <text x="400" y="388" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="24" letter-spacing="5" fill="#E5E7EB">THE GOLD STANDARD</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function minutesAgo(mins) {
    return new Date(Date.now() - mins * 60 * 1000).toISOString();
  }

  const RAW_ARTICLES = [
    {
      article_id: 'aurum-demo-01',
      category: ['top', 'business'],
      country: ['es'],
      language: 'es',
      source_id: 'aurum_markets',
      source_name: 'Aurum Markets Desk',
      creator: ['Elena Valdés'],
      pubDate: minutesAgo(4),
      image_url: buildCoverSvg('MARKETS', '#F5C518', '◈'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Los bancos centrales europeos coordinan reservas digitales para reforzar la liquidez en 2027',
          description: 'Las principales autoridades monetarias acuerdan nuevos protocolos de liquidación instantánea que reducirán costes operativos entre entidades financieras internacionales.',
          content: [
            'Las principales autoridades monetarias de Europa han presentado hoy un marco técnico unificado destinado a modernizar los sistemas de compensación y liquidación interbancaria antes del cierre del próximo ejercicio fiscal.',
            'Según el informe publicado tras la cumbre financiera de Fráncfort, la nueva infraestructura permitirá ejecutar transferencias transfronterizas de alto volumen en cuestión de segundos, manteniendo auditoría criptográfica y supervisión prudencial directa.',
            'Analistas consultados por Aurum Markets Desk destacan que el estándar beneficiará especialmente al comercio exterior de pequeñas y medianas empresas al eliminar comisiones de intermediación heredadas de sistemas tradicionales.'
          ]
        },
        en: {
          title: 'European Central Banks Coordinate Digital Reserves to Strengthen Liquidity in 2027',
          description: 'Leading monetary authorities agree on instant settlement protocols designed to lower operational costs across international financial institutions.',
          content: [
            'Europe’s leading monetary authorities unveiled a unified technical framework today aimed at modernizing interbank clearing and settlement systems ahead of the next fiscal cycle.',
            'According to the report released after the Frankfurt financial summit, the new infrastructure will allow high-volume cross-border transfers to clear within seconds while preserving cryptographic auditing and direct prudential oversight.',
            'Analysts consulted by Aurum Markets Desk note that the standard will particularly benefit small and mid-sized exporters by eliminating legacy intermediary fees.'
          ]
        },
        fr: {
          title: 'Les banques centrales européennes coordonnent des réserves numériques pour renforcer la liquidité en 2027',
          description: 'Les principales autorités monétaires adoptent de nouveaux protocoles de règlement instantané réduisant les coûts opérationnels des institutions financières.',
          content: [
            'Les principales autorités monétaires européennes ont présenté aujourd’hui un cadre technique unifié visant à moderniser les systèmes de compensation et de règlement interbancaires avant la fin du prochain exercice.',
            'Selon le rapport publié à l’issue du sommet financier de Francfort, la nouvelle infrastructure permettra d’exécuter des transferts transfrontaliers de grand volume en quelques secondes avec audit cryptographique.',
            'Les analystes interrogés par Aurum Markets Desk soulignent que cette norme profitera particulièrement aux PME exportatrices en réduisant les frais d’intermédiation.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-02',
      category: ['top', 'technology'],
      country: ['us'],
      language: 'es',
      source_id: 'silicon_chronicle',
      source_name: 'Silicon Chronicle',
      creator: ['Marco Echeverría'],
      pubDate: minutesAgo(14),
      image_url: buildCoverSvg('TECH', '#D4AF37', '⌘'),
      link: 'https://vercel.com/docs',
      translations: {
        es: {
          title: 'Arquitecturas serverless de baja latencia redefinen el despliegue global de aplicaciones web',
          description: 'Los equipos de ingeniería priorizan funciones distribuidas en el borde para acelerar respuestas y optimizar costes en tiempo real.',
          content: [
            'El desplazamiento hacia funciones sin servidor ejecutadas en nodos perimetrales ha reducido los tiempos de respuesta globales por debajo de los cuarenta milisegundos en portales informativos de alto tráfico.',
            'Durante el último trimestre, empresas de medios y comercio digital adoptaron estrategias híbridas que combinan caché inteligente en memoria con revalidación automática en segundo plano para absorber picos de audiencia.',
            'Los expertos en arquitectura coinciden en que la separación estricta entre credenciales del servidor y capas visuales ligeras se ha consolidado como el estándar de oro en seguridad web.'
          ]
        },
        en: {
          title: 'Low-Latency Serverless Architectures Redefine Global Web Application Delivery',
          description: 'Engineering teams prioritize edge-distributed functions to accelerate API response times and optimize cloud infrastructure spending.',
          content: [
            'The shift toward serverless functions running on edge nodes has pushed global response times below forty milliseconds across high-traffic digital newsrooms.',
            'Over the past quarter, media and e-commerce platforms embraced hybrid caching strategies combining in-memory TTL buffers with background stale-while-revalidate policies to absorb traffic spikes.',
            'Software architects agree that strict isolation between server-side credentials and lightweight client layers has become the gold standard in modern web security.'
          ]
        },
        fr: {
          title: 'Les architectures serverless à faible latence redéfinissent le déploiement web mondial',
          description: 'Les équipes d’ingénierie privilégient les fonctions distribuées en périphérie pour accélérer les réponses et optimiser les coûts.',
          content: [
            'Le passage aux fonctions sans serveur exécutées sur des nœuds périphériques a abaissé les temps de réponse mondiaux sous quarante millisecondes pour les portails d’information à fort trafic.',
            'Au cours du dernier trimestre, les plateformes numériques ont adopté des stratégies hybrides associant cache en mémoire et revalidation automatique en arrière-plan.',
            'Les architectes logiciels s’accordent sur le fait que l’isolation stricte des clés côté serveur constitue désormais la référence en matière de sécurité.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-03',
      category: ['top', 'science'],
      country: ['es'],
      language: 'es',
      source_id: 'observatorio_sur',
      source_name: 'Observatorio Científico',
      creator: ['Dra. Lucía Méndez'],
      pubDate: minutesAgo(26),
      image_url: buildCoverSvg('SCIENCE', '#F5C518', '✦'),
      link: 'https://nodejs.org/',
      translations: {
        es: {
          title: 'Telescopios de nueva generación detectan vapor de agua en un exoplaneta templado cercano',
          description: 'Espectrógrafos de alta precisión confirman firmas atmosféricas prometedoras en un sistema estelar ubicado a cuarenta años luz.',
          content: [
            'Un consorcio internacional de astrofísica ha confirmado la presencia estable de vapor de agua y dióxido de carbono en la atmósfera de un exoplaneta rocoso situado dentro de la zona habitable de su estrella.',
            'Las mediciones fueron obtenidas mediante espectroscopía infrarroja durante tres tránsitos consecutivos, permitiendo aislar la señal química del planeta frente a la actividad estelar.',
            'Los investigadores anunciaron que el hallazgo inaugura una nueva fase de observación comparativa para evaluar condiciones térmicas en mundos templados cercanos.'
          ]
        },
        en: {
          title: 'Next-Generation Telescopes Detect Water Vapor on a Nearby Temperate Exoplanet',
          description: 'High-precision spectrographs confirm promising atmospheric signatures inside a star system located forty light-years from Earth.',
          content: [
            'An international astrophysics consortium has confirmed the stable presence of water vapor and carbon dioxide in the atmosphere of a rocky exoplanet orbiting within its star’s habitable zone.',
            'Measurements were captured via infrared spectroscopy across three consecutive transits, enabling researchers to isolate the planetary chemical signature from stellar noise.',
            'Scientists stated that the discovery opens a new comparative phase for studying thermal equilibrium on nearby temperate worlds.'
          ]
        },
        fr: {
          title: 'Les télescopes de nouvelle génération détectent de la vapeur d’eau sur une exoplanète tempérée',
          description: 'Des spectrographes de haute précision confirment des signatures atmosphériques prometteuses à quarante années-lumière.',
          content: [
            'Un consortium international d’astrophysique a confirmé la présence stable de vapeur d’eau et de dioxyde de carbone dans l’atmosphère d’une exoplanète rocheuse située en zone habitable.',
            'Les mesures ont été obtenues par spectroscopie infrarouge durant trois transits consécutifs afin d’isoler le signal chimique planétaire.',
            'Les chercheurs soulignent que cette découverte ouvre une nouvelle étape d’observation comparative des mondes tempérés.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-04',
      category: ['top', 'world'],
      country: ['mx'],
      language: 'es',
      source_id: 'atlas_diplomatico',
      source_name: 'Atlas Diplomático',
      creator: ['Carlos Santamaría'],
      pubDate: minutesAgo(42),
      image_url: buildCoverSvg('WORLD', '#B8860B', '◎'),
      link: 'https://github.com/',
      translations: {
        es: {
          title: 'Cumbre atlántica sella pacto de energía limpia y corredores marítimos sostenibles',
          description: 'Veinticuatro naciones suscriben metas vinculantes para descarbonizar rutas comerciales portuarias antes de finalizar la década.',
          content: [
            'Representantes ministeriales de veinticuatro países firmaron este lunes un acuerdo de cooperación energética enfocado en electrificar terminales portuarias estratégicas a ambos lados del Atlántico.',
            'El convenio contempla fondos conjuntos para hidrógeno verde marino y estándares abiertos de trazabilidad logística que permitirán certificar emisiones en tiempo real.',
            'Organismos multilaterales celebraron el consenso como un paso decisivo para acelerar la transición industrial sin frenar las cadenas de suministro.'
          ]
        },
        en: {
          title: 'Atlantic Summit Seals Clean Energy Pact and Sustainable Maritime Corridors',
          description: 'Twenty-four nations endorse binding milestones to decarbonize port shipping routes before the end of the decade.',
          content: [
            'Ministerial delegations from twenty-four countries signed a clean energy cooperation pact on Monday focused on electrifying strategic port terminals across the Atlantic.',
            'The agreement establishes joint funding for green maritime fuels and open logistics traceability standards to certify cargo emissions in real time.',
            'Multilateral institutions praised the consensus as a decisive step toward industrial decarbonization without disrupting global supply chains.'
          ]
        },
        fr: {
          title: 'Le sommet atlantique scelle un pacte d’énergie propre et de corridors maritimes durables',
          description: 'Vingt-quatre nations adoptent des objectifs contraignants pour décarboner les routes portuaires d’ici la fin de la décennie.',
          content: [
            'Des délégations ministérielles de vingt-quatre pays ont signé un accord de coopération énergétique visant à électrifier les terminaux portuaires stratégiques de l’Atlantique.',
            'Le traité prévoit des financements conjoints pour l’hydrogène vert maritime et des normes ouvertes de traçabilité logistique.',
            'Les organismes multilatéraux saluent ce consensus comme une avancée majeure pour la transition industrielle.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-05',
      category: ['top', 'health'],
      country: ['co'],
      language: 'es',
      source_id: 'medicina_hoy',
      source_name: 'Medicina & Ciencia Hoy',
      creator: ['Dra. Sofía Rincón'],
      pubDate: minutesAgo(58),
      image_url: buildCoverSvg('HEALTH', '#F5C518', '✚'),
      link: 'https://expressjs.com/',
      translations: {
        es: {
          title: 'Ensayo clínico multicéntrico valida diagnóstico temprano mediante biomarcadores sanguíneos',
          description: 'El nuevo protocolo no invasivo alcanza una precisión superior al noventa y cuatro por ciento en detección preventiva.',
          content: [
            'Un estudio clínico desarrollado en dieciocho hospitales universitarios demostró la eficacia de un panel de biomarcadores proteicos capaz de anticipar alteraciones metabólicas años antes de los primeros síntomas.',
            'La prueba requiere únicamente una muestra sanguínea convencional y se procesa en menos de cuatro horas con equipamiento ya disponible en laboratorios regionales.',
            'Los directores del ensayo prevén que la integración en programas de atención primaria reducirá significativamente los ingresos hospitalarios evitables.'
          ]
        },
        en: {
          title: 'Multicenter Clinical Trial Validates Early Diagnosis Using Blood Biomarkers',
          description: 'The non-invasive screening protocol achieves over ninety-four percent accuracy in preventive clinical detection.',
          content: [
            'A clinical study conducted across eighteen university hospitals demonstrated the accuracy of a protein biomarker panel capable of flagging metabolic risks years before symptoms appear.',
            'The test requires only a standard blood draw and processes in under four hours using equipment already available in regional laboratories.',
            'Trial directors expect primary-care adoption to significantly reduce preventable hospital admissions.'
          ]
        },
        fr: {
          title: 'Un essai clinique multicentrique valide le diagnostic précoce par biomarqueurs sanguins',
          description: 'Le nouveau protocole non invasif atteint plus de quatre-vingt-quatorze pour cent de précision en dépistage préventif.',
          content: [
            'Une étude menée dans dix-huit hôpitaux universitaires démontre l’efficacité d’un panel de biomarqueurs protéiques capable d’anticiper les risques métaboliques avant les symptômes.',
            'Le test ne nécessite qu’une prise de sang classique et s’analyse en moins de quatre heures dans les laboratoires régionaux.',
            'Les chercheurs prévoient une réduction notable des hospitalisations évitables grâce au dépistage précoce.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-06',
      category: ['top', 'sports'],
      country: ['ar'],
      language: 'es',
      source_id: 'estadio_global',
      source_name: 'Estadio Global',
      creator: ['Mateo Quiroga'],
      pubDate: minutesAgo(75),
      image_url: buildCoverSvg('SPORTS', '#D4AF37', '★'),
      link: 'https://newsdata.io/dashboard',
      translations: {
        es: {
          title: 'La analítica biomecánica en tiempo real revoluciona la preparación de selecciones de élite',
          description: 'Sensores textiles imperceptibles ayudan a prevenir lesiones musculares y dosificar cargas en torneos de alta exigencia.',
          content: [
            'Los cuerpos técnicos de primer nivel han incorporado plataformas de telemetría biomecánica que monitorizan la fatiga neuromuscular durante cada sesión táctica.',
            'Mediante algoritmos predictivos entrenados con miles de horas de competición, los preparadores físicos ajustan cargas individuales antes de que aparezcan sobrecargas.',
            'Los resultados de la última temporada muestran una caída del treinta por ciento en bajas musculares durante calendarios congestionados.'
          ]
        },
        en: {
          title: 'Real-Time Biomechanical Analytics Transform Elite National Team Preparation',
          description: 'Imperceptible textile sensors help prevent muscle injuries and calibrate workload across high-intensity tournaments.',
          content: [
            'Top-tier coaching staffs have adopted biomechanical telemetry platforms that track neuromuscular fatigue throughout every tactical training session.',
            'Using predictive models trained on thousands of match hours, fitness specialists tailor individual workloads before strain develops.',
            'Last season’s figures show a thirty percent decline in soft-tissue injuries during congested schedules.'
          ]
        },
        fr: {
          title: 'L’analyse biomécanique en temps réel révolutionne la préparation des équipes d’élite',
          description: 'Des capteurs textiles discrets aident à prévenir les blessures musculaires et à doser la charge d’entraînement.',
          content: [
            'Les staffs techniques de haut niveau intègrent désormais des plateformes de télémétrie biomécanique mesurant la fatigue neuromusculaire en continu.',
            'Grâce aux modèles prédictifs, les préparateurs ajustent les efforts individuels avant l’apparition des surcharges.',
            'La dernière saison révèle une baisse de trente pour cent des blessures musculaires lors des calendriers denses.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-07',
      category: ['top', 'entertainment'],
      country: ['es'],
      language: 'es',
      source_id: 'cultura_prism',
      source_name: 'Prisma Cultural',
      creator: ['Valeria Noguera'],
      pubDate: minutesAgo(95),
      image_url: buildCoverSvg('CULTURE', '#F5C518', '♛'),
      link: 'https://vercel.com/',
      translations: {
        es: {
          title: 'El festival de cine iberoamericano bate récords de coproducciones independientes y restauración 4K',
          description: 'Más de cuarenta clásicos restaurados digitalmente comparten cartelera con jóvenes realizadores de doce países.',
          content: [
            'La edición anual del certamen cinematográfico cerró su primera semana con salas llenas y una apuesta decidida por la preservación fílmica en ultra alta definición.',
            'Productores de Europa y América Latina anunciaron dieciséis acuerdos de coproducción orientados a impulsar narrativas originales en salas y plataformas culturales.',
            'La crítica elogió el equilibrio entre memoria audiovisual y nuevas voces autorales de la región.'
          ]
        },
        en: {
          title: 'Ibero-American Film Festival Sets Record for Independent Co-Productions and 4K Restorations',
          description: 'Over forty digitally restored classics share the spotlight with emerging filmmakers from twelve countries.',
          content: [
            'The annual cinema showcase closed its opening week with packed theaters and a bold commitment to ultra-high-definition film preservation.',
            'Producers across Europe and Latin America announced sixteen co-production agreements supporting original regional storytelling.',
            'Critics praised the balance between archival cinema heritage and fresh auteur voices.'
          ]
        },
        fr: {
          title: 'Le festival ibéro-américain bat des records de coproductions et de restaurations 4K',
          description: 'Plus de quarante classiques restaurés partagent l’affiche avec de jeunes réalisateurs venus de douze pays.',
          content: [
            'L’édition annuelle du festival a clôturé sa première semaine à guichets fermés avec un programme ambitieux de préservation cinématographique.',
            'Les producteurs européens et latino-américains ont annoncé seize accords de coproduction pour soutenir de nouvelles œuvres originales.',
            'La critique a salué l’équilibre entre patrimoine audiovisuel et regards contemporains.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-08',
      category: ['top', 'business'],
      country: ['us'],
      language: 'es',
      source_id: 'capital_review',
      source_name: 'Capital Review',
      creator: ['Andrés Bermúdez'],
      pubDate: minutesAgo(125),
      image_url: buildCoverSvg('FINANCE', '#D4AF37', '◆'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Fondos institucionales duplican su inversión en redes eléctricas inteligentes y almacenamiento',
          description: 'La modernización de subestaciones y baterías industriales se consolida como el activo estratégico de mayor crecimiento.',
          content: [
            'Los grandes gestores de capital han redirigido carteras hacia infraestructuras de transmisión eléctrica y sistemas de almacenamiento de escala de red.',
            'El auge de centros de datos y movilidad eléctrica exige redes capaces de equilibrar oferta renovable y demanda industrial en milisegundos.',
            'Los analistas prevén rentabilidades estables a largo plazo respaldadas por contratos regulados de capacidad.'
          ]
        },
        en: {
          title: 'Institutional Funds Double Allocations to Smart Grids and Utility-Scale Storage',
          description: 'Modernized substations and industrial battery parks emerge as the fastest-growing strategic infrastructure asset class.',
          content: [
            'Major asset managers have redirected long-term capital toward power transmission upgrades and grid-scale battery storage facilities.',
            'Rising demand from data centers and electric fleets requires grids capable of balancing renewable supply within milliseconds.',
            'Market analysts project steady long-term yields backed by regulated capacity agreements.'
          ]
        },
        fr: {
          title: 'Les fonds institutionnels doublent leurs investissements dans les réseaux électriques intelligents',
          description: 'La modernisation des sous-stations et du stockage industriel devient un actif stratégique de premier plan.',
          content: [
            'Les grands gestionnaires d’actifs orientent leurs portefeuilles vers les réseaux de transport électrique et les batteries industrielles.',
            'L’essor des centres de données exige des réseaux capables d’équilibrer la production renouvelable en quelques millisecondes.',
            'Les analystes anticipent des rendements stables soutenus par des contrats de capacité régulés.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-09',
      category: ['top', 'technology'],
      country: ['es'],
      language: 'es',
      source_id: 'dev_radar',
      source_name: 'Dev Radar',
      creator: ['Ing. Juancito Peña'],
      pubDate: minutesAgo(160),
      image_url: buildCoverSvg('AI & DEV', '#F5C518', '⚡'),
      link: 'https://github.com/JUANCITOPENA',
      translations: {
        es: {
          title: 'Modelos híbridos de IA y sistemas de caché reducen en un 70% el consumo de APIs empresariales',
          description: 'El diseño de buffers locales inteligentes y deduplicación mejora la velocidad sin sacrificar frescura informativa.',
          content: [
            'Equipos de ingeniería de datos demuestran que combinar caché en memoria con almacenamiento de sesión elimina hasta siete de cada diez llamadas redundantes a proveedores externos.',
            'La estrategia resulta clave en aplicaciones conectadas a cuotas limitadas por minuto, donde cada crédito ahorrado se traduce en mayor disponibilidad para el usuario final.',
            'Además, la trazabilidad en tiempo real del estado de caché permite auditar el rendimiento desde el propio navegador.'
          ]
        },
        en: {
          title: 'Hybrid AI and Smart Caching Patterns Cut Enterprise API Consumption by 70%',
          description: 'Intelligent local buffering and strict deduplication boost speed without compromising information freshness.',
          content: [
            'Data engineering teams show that pairing RAM caches with sessionStorage buffers eliminates up to seventy percent of redundant calls to external API providers.',
            'The pattern is critical for applications operating under strict rate limits, turning every saved credit into higher uptime for end users.',
            'Real-time cache telemetry directly in the interface also simplifies performance auditing.'
          ]
        },
        fr: {
          title: 'Les architectures hybrides et le cache intelligent réduisent de 70 % les appels API en entreprise',
          description: 'La mise en mémoire tampon locale et la déduplication améliorent la vitesse tout en préservant la fraîcheur des données.',
          content: [
            'Les équipes d’ingénierie démontrent que l’association d’un cache RAM et du stockage de session supprime jusqu’à sept appels redondants sur dix.',
            'Cette approche est essentielle sous contraintes de quota afin de garantir une disponibilité continue.',
            'Le suivi en temps réel du statut du cache facilite également l’audit de performance.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-10',
      category: ['top', 'science'],
      country: ['mx'],
      language: 'es',
      source_id: 'bio_horizontes',
      source_name: 'Bio Horizontes',
      creator: ['Dr. Javier Solís'],
      pubDate: minutesAgo(210),
      image_url: buildCoverSvg('BIOTECH', '#D4AF37', '❖'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Materiales biodegradables basados en celulosa marina sustituyen plásticos en embalaje industrial',
          description: 'Un laboratorio universitario logra películas resistentes a la humedad que se reintegran al ecosistema en tres semanas.',
          content: [
            'Investigadores en ciencia de materiales han formulado un biopolímero derivado de algas pardas capaz de igualar la resistencia mecánica del polietileno ligero.',
            'Las pruebas de compostaje confirman su descomposición completa en veintiún días sin dejar microplásticos ni residuos químicos.',
            'Varias cadenas logísticas ya evalúan su adopción progresiva en empaques de exportación.'
          ]
        },
        en: {
          title: 'Marine Cellulose Biopolymers Replace Plastics in Industrial Packaging',
          description: 'University materials researchers engineer moisture-resistant films that safely biodegrade within three weeks.',
          content: [
            'Materials scientists have formulated a brown-algae biopolymer matching the tensile durability of lightweight commercial polyethylene.',
            'Composting trials verify complete breakdown in twenty-one days with zero microplastic residue.',
            'Regional logistics networks are already piloting the material for export-grade packaging.'
          ]
        },
        fr: {
          title: 'Des biopolymères marins remplacent les plastiques dans l’emballage industriel',
          description: 'Un laboratoire universitaire conçoit des films résistants à l’humidité qui se dégradent en trois semaines.',
          content: [
            'Des chercheurs en science des matériaux ont mis au point un biopolymère issu d’algues brunes rivalisant avec le polyéthylène léger.',
            'Les tests confirment une biodégradation totale en vingt-et-un jours sans microplastiques.',
            'Plusieurs chaînes logistiques préparent déjà son déploiement pilote.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-11',
      category: ['top', 'world'],
      country: ['co'],
      language: 'es',
      source_id: 'voz_andina',
      source_name: 'Voz Internacional',
      creator: ['Camila Restrepo'],
      pubDate: minutesAgo(290),
      image_url: buildCoverSvg('GLOBAL', '#B8860B', '✧'),
      link: 'https://vercel.com/',
      translations: {
        es: {
          title: 'Ciudades latinoamericanas lideran la expansión de corredores ferroviarios eléctricos urbanos',
          description: 'Nuevas líneas intermodales conectan distritos periféricos con centros financieros reduciendo tiempos de traslado en 45 minutos.',
          content: [
            'Un informe regional de movilidad sostenible destaca el avance de proyectos ferroviarios ligeros alimentados al cien por cien con energía renovable.',
            'La integración tarifaria digital permite combinar tren, autobús eléctrico y bicicleta pública mediante una sola credencial móvil.',
            'Urbanistas señalan mejoras medibles en calidad del aire y productividad laboral en las áreas metropolitanas participantes.'
          ]
        },
        en: {
          title: 'Latin American Cities Lead Expansion of Electric Urban Rail Corridors',
          description: 'New intermodal rail lines link suburban districts with financial hubs, cutting daily commute times by 45 minutes.',
          content: [
            'A regional sustainable mobility report highlights the rapid rollout of light-rail lines powered entirely by renewable electricity.',
            'Unified digital ticketing lets commuters transfer seamlessly across trains, electric buses, and bike-share stations.',
            'Urban planners report measurable gains in air quality and metropolitan productivity.'
          ]
        },
        fr: {
          title: 'Les villes latino-américaines accélèrent l’expansion des corridors ferroviaires électriques',
          description: 'De nouvelles lignes intermodales relient les quartiers périphériques aux centres d’affaires en réduisant les trajets.',
          content: [
            'Un rapport régional sur la mobilité durable souligne l’essor de lignes ferroviaires alimentées intégralement en énergie renouvelable.',
            'La billetterie numérique unifiée simplifie les correspondances entre train, bus électrique et vélo partagé.',
            'Les urbanistes constatent une nette amélioration de la qualité de l’air.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-12',
      category: ['top', 'health'],
      country: ['es'],
      language: 'es',
      source_id: 'salud_editorial',
      source_name: 'Salud & Bienestar',
      creator: ['Dr. Alberto Navarro'],
      pubDate: minutesAgo(410),
      image_url: buildCoverSvg('WELLNESS', '#F5C518', '❖'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Investigadores demuestran cómo la higiene del sueño mejora la consolidación cognitiva adulta',
          description: 'Estudios longitudinales confirman mejoras notables en memoria ejecutiva tras estabilizar horarios de descanso profundo.',
          content: [
            'Especialistas en neurociencia del sueño presentaron datos de seguimiento durante cinco años que vinculan la regularidad circadiana con una mayor plasticidad sináptica.',
            'Los participantes que mantuvieron horarios constantes y redujeron exposición lumínica azul antes de dormir mostraron un desempeño superior en pruebas de atención sostenida.',
            'Las guías clínicas actualizadas recomiendan tratar la regularidad del sueño como un pilar preventivo equiparable al ejercicio físico.'
          ]
        },
        en: {
          title: 'Researchers Show How Sleep Hygiene Boosts Adult Cognitive Consolidation',
          description: 'Longitudinal studies confirm significant gains in executive memory after stabilizing deep-rest schedules.',
          content: [
            'Sleep neuroscience specialists unveiled five-year tracking data linking circadian regularity to stronger synaptic plasticity.',
            'Participants maintaining consistent bedtimes and limiting blue light before rest outperformed peers on sustained-attention tasks.',
            'Updated clinical guidelines elevate sleep consistency as a preventive pillar alongside physical exercise.'
          ]
        },
        fr: {
          title: 'Les chercheurs démontrent l’impact de l’hygiène du sommeil sur la mémoire cognitive adulte',
          description: 'Des études longitudinales confirment des progrès marqués de la mémoire exécutive grâce à des horaires réguliers.',
          content: [
            'Les spécialistes en neurosciences du sommeil présentent des données sur cinq ans reliant régularité circadienne et plasticité synaptique.',
            'Les participants conservant des horaires stables obtiennent de meilleurs résultats aux tests d’attention.',
            'Les recommandations cliniques placent désormais le sommeil au même rang préventif que l’activité physique.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-13',
      category: ['top', 'sports'],
      country: ['es'],
      language: 'es',
      source_id: 'tribuna_deporte',
      source_name: 'Tribuna Deportiva',
      creator: ['Lucas Salgado'],
      pubDate: minutesAgo(540),
      image_url: buildCoverSvg('ARENA', '#D4AF37', '♛'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Estadios sostenibles de próxima generación incorporan cubiertas solares y climatización pasiva',
          description: 'Los nuevos recintos deportivos logran generar excedentes eléctricos durante jornadas de competición internacional.',
          content: [
            'La arquitectura deportiva entra en una etapa de autosuficiencia energética con cubiertas fotovoltaicas translúcidas y ventilación natural asistida.',
            'Durante los partidos nocturnos, los bancos de baterías cargados a lo largo de la semana alimentan la iluminación LED de transmisión televisiva 4K.',
            'Las ligas profesionales proyectan ahorros millonarios en operación anual junto con certificaciones ambientales de máximo nivel.'
          ]
        },
        en: {
          title: 'Next-Generation Sustainable Stadiums Integrate Solar Roofs and Passive Cooling',
          description: 'New sports venues generate surplus clean electricity during major international matchdays.',
          content: [
            'Sports architecture enters an era of energy self-sufficiency through translucent photovoltaic canopies and assisted natural airflow.',
            'During night fixtures, battery banks charged throughout the week power 4K broadcast LED floodlighting.',
            'Professional leagues anticipate substantial annual savings alongside top-tier environmental certifications.'
          ]
        },
        fr: {
          title: 'Les stades durables de nouvelle génération intègrent toits solaires et climatisation passive',
          description: 'Les nouvelles enceintes sportives produisent des excédents d’électricité propre lors des grands rendez-vous.',
          content: [
            'L’architecture sportive adopte des toitures photovoltaïques translucides et une ventilation naturelle optimisée.',
            'Lors des rencontres nocturnes, les batteries alimentent l’éclairage LED de diffusion 4K.',
            'Les ligues professionnelles prévoient d’importantes économies énergétiques annuelles.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-14',
      category: ['top', 'entertainment'],
      country: ['ar'],
      language: 'es',
      source_id: 'escena_arte',
      source_name: 'Escena & Arte',
      creator: ['Paula Domínguez'],
      pubDate: minutesAgo(720),
      image_url: buildCoverSvg('ARTS', '#F5C518', '♪'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Orquestas sinfónicas adoptan audio espacial inmersivo para transmitir conciertos a escuelas rurales',
          description: 'La iniciativa educativa gratuita acerca repertorios clásicos y contemporáneos con calidad de sala de conciertos.',
          content: [
            'Más de trescientas escuelas públicas reciben esta temporada transmisiones sinfónicas en directo equipadas con mezcla binaural de alta fidelidad.',
            'Directores musicales y docentes diseñaron guías interactivas que permiten explorar cada familia de instrumentos en tiempo real durante la interpretación.',
            'El programa busca ampliar el acceso cultural y despertar vocaciones artísticas tempranas fuera de las grandes capitales.'
          ]
        },
        en: {
          title: 'Symphony Orchestras Adopt Spatial Audio to Stream Live Concerts to Rural Schools',
          description: 'The free educational initiative delivers classical and contemporary repertoires with concert-hall fidelity.',
          content: [
            'Over three hundred public schools are receiving live symphony broadcasts mastered in high-fidelity spatial audio this season.',
            'Conductors and educators created interactive guides allowing students to explore each instrument section during the performance.',
            'The initiative expands cultural access and nurtures artistic talent beyond major metropolitan hubs.'
          ]
        },
        fr: {
          title: 'Des orchestres symphoniques adoptent l’audio spatial pour diffuser des concerts en zone rurale',
          description: 'L’initiative éducative gratuite offre les grands répertoires avec une qualité acoustique de salle de concert.',
          content: [
            'Plus de trois cents écoles publiques reçoivent cette saison des retransmissions symphoniques en direct en audio spatial haute fidélité.',
            'Chefs d’orchestre et enseignants ont conçu des guides interactifs pour explorer chaque pupitre.',
            'Le programme élargit l’accès culturel hors des grandes métropoles.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-15',
      category: ['top', 'business'],
      country: ['mx'],
      language: 'es',
      source_id: 'comercio_global',
      source_name: 'Comercio Global',
      creator: ['Rodrigo Velasco'],
      pubDate: minutesAgo(1440),
      image_url: buildCoverSvg('TRADE', '#D4AF37', '◈'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'El comercio electrónico transfronterizo crece un 24% impulsado por aduanas digitales automatizadas',
          description: 'La interoperabilidad arancelaria agiliza despachos de exportación para fabricantes especializados en toda Iberoamérica.',
          content: [
            'El intercambio comercial digital entre economías hispanohablantes y mercados norteamericanos y europeos registró un alza interanual del veinticuatro por ciento.',
            'La ventanilla única aduanera automatizada redujo tiempos de verificación documental de días a apenas minutos en los principales corredores aéreos.',
            'Cámaras empresariales destacan que las pymes especializadas representan ya casi la mitad del nuevo volumen exportador.'
          ]
        },
        en: {
          title: 'Cross-Border E-Commerce Grows 24% Driven by Automated Digital Customs',
          description: 'Tariff interoperability accelerates export clearance for specialized manufacturers across Ibero-America.',
          content: [
            'Digital trade across Spanish-speaking economies, North America, and Europe recorded twenty-four percent year-over-year expansion.',
            'Automated single-window customs systems cut clearance paperwork from days to minutes across major air corridors.',
            'Business chambers report that specialized SMEs now generate nearly half of the new export volume.'
          ]
        },
        fr: {
          title: 'Le commerce transfrontalier progresse de 24 % grâce aux douanes numériques automatisées',
          description: 'L’interopérabilité tarifaire accélère le dédouanement pour les fabricants spécialisés.',
          content: [
            'Les échanges numériques entre les économies hispanophones, l’Amérique du Nord et l’Europe ont progressé de vingt-quatre pour cent sur un an.',
            'Le guichet unique douanier automatisé a réduit les contrôles documentaires de plusieurs jours à quelques minutes.',
            'Les PME spécialisées représentent désormais près de la moitié des nouveaux volumes.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-16',
      category: ['top', 'technology'],
      country: ['us'],
      language: 'es',
      source_id: 'ciber_defensa',
      source_name: 'CiberDefensa Pro',
      creator: ['Nadia Koury'],
      pubDate: minutesAgo(1520),
      image_url: buildCoverSvg('SECURITY', '#F5C518', '🛡'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Estándares de criptografía postcuántica superan las primeras pruebas en banca internacional',
          description: 'Los nuevos algoritmos resistentes a computación cuántica se integran de forma transparente en certificados TLS.',
          content: [
            'Entidades financieras de primer orden concluyeron con éxito las pruebas piloto de intercambio de claves postcuánticas sobre enlaces intercontinentales.',
            'Los ensayos demostraron compatibilidad retroactiva con navegadores modernos sin introducir demoras perceptibles para los usuarios finales.',
            'Los comités de ciberseguridad recomiendan iniciar la transición gradual de certificados corporativos durante los próximos dieciocho meses.'
          ]
        },
        en: {
          title: 'Post-Quantum Cryptography Standards Pass First Trials in International Banking',
          description: 'Quantum-resistant algorithms integrate seamlessly into modern TLS certificates without perceptible latency.',
          content: [
            'Tier-one financial institutions completed pilot deployments of post-quantum key exchange across intercontinental data links.',
            'Benchmarks confirmed backward compatibility with modern browsers without noticeable overhead for everyday users.',
            'Cybersecurity boards recommend beginning phased corporate certificate migration over the next eighteen months.'
          ]
        },
        fr: {
          title: 'La cryptographie post-quantique réussit ses premiers tests dans la banque internationale',
          description: 'Les nouveaux algorithmes s’intègrent de manière transparente dans les certificats TLS modernes.',
          content: [
            'Des institutions financières majeures ont validé les premiers échanges de clés post-quantiques sur des liaisons intercontinentales.',
            'Les essais confirment une compatibilité fluide avec les navigateurs sans latence perceptible.',
            'Les comités de sécurité recommandent une migration progressive sur dix-huit mois.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-17',
      category: ['top', 'world'],
      country: ['es'],
      language: 'es',
      source_id: 'diplomacia_hoy',
      source_name: 'Diplomacia Hoy',
      creator: ['Isabel Morales'],
      pubDate: minutesAgo(1680),
      image_url: buildCoverSvg('EUROPE', '#D4AF37', '◎'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Acuerdo académico euro-iberoamericano amplía becas conjuntas en ingeniería e inteligencia artificial',
          description: 'Cincuenta universidades habilitan movilidad de posgrado y laboratorios compartidos de investigación aplicada.',
          content: [
            'Rectores de cincuenta universidades públicas y privadas firmaron un programa de intercambio científico con foco en analítica de datos y desarrollo sostenible.',
            'Las becas cubrirán estancias semestrales y acceso remoto a supercomputadores académicos para proyectos de tesis doctoral.',
            'La primera convocatoria abrirá inscripciones en el próximo trimestre académico.'
          ]
        },
        en: {
          title: 'Euro-Ibero-American Academic Pact Expands Joint Fellowships in Engineering and AI',
          description: 'Fifty universities launch graduate mobility grants and shared applied-research laboratories.',
          content: [
            'Rectors from fifty public and private universities signed a scientific exchange pact focusing on data analytics and sustainable engineering.',
            'Fellowships will cover semester residencies and remote access to academic supercomputing clusters.',
            'The inaugural application cycle opens next academic quarter.'
          ]
        },
        fr: {
          title: 'Un accord académique élargit les bourses conjointes en ingénierie et intelligence artificielle',
          description: 'Cinquante universités ouvrent des programmes de mobilité et des laboratoires partagés de recherche.',
          content: [
            'Les recteurs de cinquante universités ont signé un programme d’échange centré sur l’analyse de données et l’ingénierie durable.',
            'Les bourses couvriront des séjours semestriels et l’accès aux supercalculateurs universitaires.',
            'Le premier appel à candidatures ouvrira au prochain trimestre.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-18',
      category: ['top', 'science'],
      country: ['us'],
      language: 'es',
      source_id: 'ciencia_energia',
      source_name: 'Ciencia & Energía',
      creator: ['Dr. Samuel Vega'],
      pubDate: minutesAgo(1800),
      image_url: buildCoverSvg('FUSION', '#F5C518', '✦'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Imanes superconductores de alta temperatura logran récord de confinamiento en reactor experimental',
          description: 'El avance reduce el tamaño requerido para futuras plantas de fusión limpia y acelera su viabilidad comercial.',
          content: [
            'Un equipo de física del plasma alcanzó un campo magnético estable récord utilizando bobinas superconductoras compactas refrigeradas con nitrógeno líquido.',
            'La densidad energética obtenida permite diseñar cámaras de reacción más pequeñas, reduciendo costes de construcción de futuros reactores.',
            'Los ingenieros destacan que el hito acorta los plazos previstos para pruebas de generación continua.'
          ]
        },
        en: {
          title: 'High-Temperature Superconducting Magnets Set Confinement Record in Experimental Reactor',
          description: 'The breakthrough shrinks the footprint required for future clean fusion plants and accelerates viability.',
          content: [
            'A plasma physics team achieved a record stable magnetic field using compact superconducting coils cooled with liquid nitrogen.',
            'Higher energy density allows smaller reactor chambers, sharply reducing construction costs.',
            'Engineers note that the milestone brings continuous power testing closer to schedule.'
          ]
        },
        fr: {
          title: 'Des aimants supraconducteurs établissent un record de confinement dans un réacteur expérimental',
          description: 'Cette avancée réduit la taille requise pour les futures centrales de fusion propre.',
          content: [
            'Une équipe de physique des plasmas a atteint un champ magnétique record grâce à des bobines supraconductrices compactes.',
            'La densité énergétique obtenue permet de concevoir des chambres de réaction plus économiques.',
            'Ce jalon rapproche les essais de production continue.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-19',
      category: ['top', 'health'],
      country: ['mx'],
      language: 'es',
      source_id: 'telemed_latam',
      source_name: 'Telemedicina Latam',
      creator: ['Dra. Mariana Cruz'],
      pubDate: minutesAgo(1940),
      image_url: buildCoverSvg('HEALTHCARE', '#D4AF37', '✚'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Redes de telemedicina rural reducen a la mitad los tiempos de respuesta en cardiología preventiva',
          description: 'Consultorios locales conectados por fibra permiten interpretar electrocardiogramas con especialistas en minutos.',
          content: [
            'Clínicas comunitarias en zonas de difícil acceso han integrado estaciones portátiles de electrocardiografía conectadas a hospitales de referencia.',
            'El sistema prioriza automáticamente alertas de riesgo cardiovascular para acelerar traslados o ajustes terapéuticos inmediatos.',
            'Autoridades sanitarias planean duplicar la cobertura de la red durante el próximo año.'
          ]
        },
        en: {
          title: 'Rural Telemedicine Networks Cut Preventive Cardiology Response Times in Half',
          description: 'Fiber-linked community clinics enable specialists to review electrocardiograms within minutes.',
          content: [
            'Community clinics in remote districts have deployed portable electrocardiography stations linked directly to referral hospitals.',
            'The network automatically prioritizes high-risk cardiac alerts to speed up specialist intervention.',
            'Health authorities plan to double network coverage over the coming year.'
          ]
        },
        fr: {
          title: 'La télémédecine rurale réduit de moitié les délais en cardiologie préventive',
          description: 'Des cliniques connectées permettent l’analyse des électrocardiogrammes par des spécialistes en quelques minutes.',
          content: [
            'Des centres de santé ruraux ont installé des stations d’électrocardiographie reliées aux hôpitaux de référence.',
            'Le dispositif priorise automatiquement les alertes cardiovasculaires critiques.',
            'Les autorités sanitaires prévoient de doubler la couverture du réseau.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-20',
      category: ['top', 'sports'],
      country: ['co'],
      language: 'es',
      source_id: 'ciclismo_world',
      source_name: 'Ruta & Podio',
      creator: ['Esteban Roldán'],
      pubDate: minutesAgo(2100),
      image_url: buildCoverSvg('CYCLING', '#F5C518', '★'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Nuevos túneles de viento digitales perfeccionan la aerodinámica del ciclismo internacional',
          description: 'Simulaciones computacionales combinadas con sensores en ruta mejoran la eficiencia del pelotón sin pruebas costosas.',
          content: [
            'Escuadras profesionales utilizan gemelos digitales para modelar la resistencia al aire en descensos y etapas contrarreloj con precisión milimétrica.',
            'Los ajustes posturales personalizados permiten ahorrar vatios decisivos en puertos de alta montaña.',
            'Los comisarios técnicos celebraron además que las mejoras respetan plenamente el reglamento vigente.'
          ]
        },
        en: {
          title: 'Digital Wind Tunnels Refine Aerodynamics Across International Pro Cycling',
          description: 'Computational fluid simulations paired with road sensors boost efficiency without costly physical testing.',
          content: [
            'Professional squads now use digital twins to model aerodynamic drag across descents and time trials with millimeter precision.',
            'Personalized posture refinements help riders conserve critical watts on steep mountain climbs.',
            'Technical stewards confirmed that all updates remain fully compliant with competition rules.'
          ]
        },
        fr: {
          title: 'Les souffleries numériques perfectionnent l’aérodynamique du cyclisme international',
          description: 'Les simulations numériques couplées aux capteurs routiers améliorent le rendement énergétique des coureurs.',
          content: [
            'Les équipes professionnelles utilisent des jumeaux numériques pour modéliser la traînée aérodynamique avec précision.',
            'Les réglages posturaux personnalisés économisent des watts décisifs en haute montagne.',
            'Toutes les optimisations respectent strictement le règlement sportif.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-21',
      category: ['top', 'entertainment'],
      country: ['es'],
      language: 'es',
      source_id: 'arquitectura_viva',
      source_name: 'Arquitectura & Diseño',
      creator: ['Clara Montes'],
      pubDate: minutesAgo(2300),
      image_url: buildCoverSvg('DESIGN', '#D4AF37', '♛'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Museos europeos inauguran galerías inmersivas con accesibilidad auditiva y visual universal',
          description: 'Narraciones multilingües sincronizadas y recorridos táctiles convierten grandes colecciones en espacios inclusivos.',
          content: [
            'Principales pinacotecas han renovado sus salas permanentes integrando audioguías inteligentes, señalética de alto contraste y réplicas en relieve.',
            'Los visitantes pueden alternar instantáneamente entre descripciones en español, inglés y francés desde sus dispositivos personales.',
            'Asociaciones culturales valoraron el modelo como referencia internacional en accesibilidad patrimonial.'
          ]
        },
        en: {
          title: 'European Museums Open Immersive Galleries with Universal Audio-Visual Accessibility',
          description: 'Synchronized multilingual narrations and tactile routes transform flagship collections into inclusive spaces.',
          content: [
            'Leading art museums have upgraded permanent galleries with smart audio guides, high-contrast signage, and tactile reliefs.',
            'Visitors can switch effortlessly between Spanish, English, and French commentary on personal devices.',
            'Cultural associations praised the standard as an international benchmark for inclusive heritage.'
          ]
        },
        fr: {
          title: 'Les musées européens inaugurent des galeries immersives à accessibilité universelle',
          description: 'Des narrations multilingues synchronisées et parcours tactiles rendent les collections accessibles à tous.',
          content: [
            'De grands musées ont modernisé leurs salles avec des audioguides intelligents et une signalétique à fort contraste.',
            'Les visiteurs alternent instantanément entre le français, l’espagnol et l’anglais.',
            'Les associations saluent un modèle de référence pour le patrimoine inclusif.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-22',
      category: ['top', 'business'],
      country: ['ar'],
      language: 'es',
      source_id: 'agro_economia',
      source_name: 'AgroEconomía Sur',
      creator: ['Fernando Paz'],
      pubDate: minutesAgo(2550),
      image_url: buildCoverSvg('AGROTECH', '#B8860B', '◈'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Agricultura de precisión satelital optimiza el uso de agua en un 35% durante campañas extensivas',
          description: 'Sensores de humedad y mapas multiespectrales permiten riego selectivo con trazabilidad certificada.',
          content: [
            'Cooperativas agrícolas del Cono Sur reportan importantes ahorros hídricos tras incorporar monitoreo satelital semanal de estrés vegetal.',
            'La aplicación localizada de nutrientes reduce costes por hectárea y protege acuíferos regionales.',
            'Compradores internacionales ya premian la producción certificada bajo estándares de sostenibilidad verificable.'
          ]
        },
        en: {
          title: 'Satellite Precision Agriculture Optimizes Water Usage by 35% Across Major Harvests',
          description: 'Soil moisture sensors and multispectral maps enable targeted irrigation with certified traceability.',
          content: [
            'Agricultural cooperatives across the Southern Cone report substantial water savings after adopting weekly satellite crop monitoring.',
            'Targeted nutrient application cuts per-hectare costs while safeguarding regional aquifers.',
            'International buyers increasingly reward harvests certified under verifiable sustainability standards.'
          ]
        },
        fr: {
          title: 'L’agriculture de précision satellitaire réduit de 35 % la consommation d’eau des cultures',
          description: 'Capteurs d’humidité et cartes multispectrales assurent une irrigation ciblée et traçable.',
          content: [
            'Les coopératives agricoles enregistrent d’importantes économies d’eau grâce au suivi satellitaire hebdomadaire.',
            'L’apport localisé réduit les coûts par hectare tout en préservant les nappes phréatiques.',
            'Les marchés internationaux valorisent ces certifications durables.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-23',
      category: ['top', 'technology'],
      country: ['co'],
      language: 'es',
      source_id: 'cloud_journal',
      source_name: 'Cloud Journal',
      creator: ['Sebastián Mora'],
      pubDate: minutesAgo(2800),
      image_url: buildCoverSvg('CLOUD', '#F5C518', '⌘'),
      link: 'https://vercel.com/',
      translations: {
        es: {
          title: 'Ingeniería web estándar prioriza CSS nativo y JavaScript modular sin dependencias pesadas',
          description: 'Los equipos regresan a arquitecturas limpias para lograr cargas instantáneas y mantenimiento sostenible.',
          content: [
            'Un número creciente de proyectos editoriales apuesta por HTML semántico, variables CSS nativas y JavaScript ES6+ modular sin empaquetadores complejos.',
            'El resultado directo son puntuaciones sobresalientes en rendimiento móvil y accesibilidad WCAG 2.2 AAA desde el primer despliegue.',
            'La simplicidad estructural facilita además auditorías de código claras y actualizaciones rápidas.'
          ]
        },
        en: {
          title: 'Modern Web Engineering Prioritizes Native CSS and Modular Vanilla JavaScript',
          description: 'Teams return to lean architectures to deliver instant page loads and long-term maintainability.',
          content: [
            'A growing share of editorial platforms relies on semantic HTML, native CSS custom properties, and modular ES6+ JavaScript without heavy bundlers.',
            'The direct outcome is top mobile performance scores alongside WCAG 2.2 AAA accessibility compliance out of the box.',
            'Architectural simplicity also streamlines code audits and rapid iteration.'
          ]
        },
        fr: {
          title: 'L’ingénierie web privilégie le CSS natif et le JavaScript modulaire sans dépendances lourdes',
          description: 'Les équipes reviennent à des architectures épurées pour garantir un chargement instantané.',
          content: [
            'De nombreux portails éditoriaux misent sur le HTML sémantique, les variables CSS natives et le JavaScript ES6+ modulaire.',
            'Cette approche assure d’excellentes performances mobiles et une accessibilité WCAG 2.2 AAA.',
            'La sobriété technique facilite la maintenance et les audits.'
          ]
        }
      }
    },
    {
      article_id: 'aurum-demo-24',
      category: ['top', 'world'],
      country: ['us'],
      language: 'es',
      source_id: 'planet_observer',
      source_name: 'Planet Observer',
      creator: ['Helena Vance'],
      pubDate: minutesAgo(3100),
      image_url: buildCoverSvg('PLANET', '#D4AF37', '◎'),
      link: 'https://newsdata.io/',
      translations: {
        es: {
          title: 'Programas de reforestación urbana reducen hasta 4 °C la temperatura estival en barrios céntricos',
          description: 'Sensores climáticos confirman el impacto inmediato de microbosques nativos y pavimentos permeables.',
          content: [
            'Mediciones térmicas realizadas en quince áreas metropolitanas confirman el éxito de los corredores verdes urbanos frente a las olas de calor.',
            'La combinación de especies arbóreas autóctonas y suelos permeables mejora también la absorción de lluvias intensas.',
            'Ayuntamientos de todo el mundo replican el diseño como medida prioritaria de adaptación climática.'
          ]
        },
        en: {
          title: 'Urban Reforestation Programs Lower Summer Temperatures by Up to 4 °C Downtown',
          description: 'Climate sensors confirm the immediate cooling effect of native micro-forests and permeable pavements.',
          content: [
            'Thermal readings across fifteen metropolitan areas confirm the effectiveness of green corridors during summer heatwaves.',
            'Combining native tree canopies with permeable surfaces also improves stormwater absorption.',
            'Municipalities worldwide are replicating the blueprint as a core climate adaptation strategy.'
          ]
        },
        fr: {
          title: 'La reforestation urbaine abaisse jusqu’à 4 °C la température estivale des centres-villes',
          description: 'Des capteurs climatiques confirment l’effet rafraîchissant immédiat des micro-forêts natives.',
          content: [
            'Les relevés thermiques dans quinze métropoles confirment l’efficacité des corridors végétalisés face aux canicules.',
            'L’association d’essences locales et de revêtements perméables améliore aussi l’absorption des pluies.',
            'De nombreuses municipalités adoptent ce modèle.'
          ]
        }
      }
    }
  ];

  const DEMO_TOPIC_PHOTOS = {
    'aurum-demo-01':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Frankfurt_am_Main%2C_Central_business_district_%282024%29.jpg/960px-Frankfurt_am_Main%2C_Central_business_district_%282024%29.jpg',
    'aurum-demo-02':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Data_Center_of_CNPC.jpg/960px-Data_Center_of_CNPC.jpg',
    'aurum-demo-03':
      'https://upload.wikimedia.org/wikipedia/commons/2/2a/JWST_spacecraft_model_3.png',
    'aurum-demo-04':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/MAERSK_MC_KINNEY_M%C3%96LLER_%26_MARSEILLE_MAERSK_%2848694054418%29.jpg/960px-MAERSK_MC_KINNEY_M%C3%96LLER_%26_MARSEILLE_MAERSK_%2848694054418%29.jpg',
    'aurum-demo-05':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/LabMachines.jpg/960px-LabMachines.jpg',
    'aurum-demo-06':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Football_in_Bloomington%2C_Indiana%2C_1995.jpg/960px-Football_in_Bloomington%2C_Indiana%2C_1995.jpg',
    'aurum-demo-07':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Ptuj%2C_city_cinema.jpg/960px-Ptuj%2C_city_cinema.jpg',
    'aurum-demo-08':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Electrical_and_Mechanical_Services_Department_Headquarters_Photovoltaics.jpg/960px-Electrical_and_Mechanical_Services_Department_Headquarters_Photovoltaics.jpg',
    'aurum-demo-09':
      'https://upload.wikimedia.org/wikipedia/commons/b/b9/C4004_two_lines.jpg',
    'aurum-demo-10':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Kelp_In_Freycinet_Tasmania.jpg/960px-Kelp_In_Freycinet_Tasmania.jpg',
    'aurum-demo-11':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Gold_Line_train_on_East_1st_Street%2C_July_2017.JPG/960px-Gold_Line_train_on_East_1st_Street%2C_July_2017.JPG',
    'aurum-demo-12':
      'https://upload.wikimedia.org/wikipedia/commons/2/26/Spike-waves.png',
    'aurum-demo-13':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Narendra_Modi_Stadium_view_from_the_gallery.jpg/960px-Narendra_Modi_Stadium_view_from_the_gallery.jpg',
    'aurum-demo-14':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/National_Chamber_Orchestra_of_Armenia.jpg/960px-National_Chamber_Orchestra_of_Armenia.jpg',
    'aurum-demo-15':
      'https://upload.wikimedia.org/wikipedia/commons/d/df/Container_01_KMJ.jpg',
    'aurum-demo-16':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/IBM_Quantum_Computer_Demo_at_ITUWTSA_2024%2C_Delhi_2.jpg/960px-IBM_Quantum_Computer_Demo_at_ITUWTSA_2024%2C_Delhi_2.jpg',
    'aurum-demo-17':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Columbia_University%2C_NYC_%28June_2014%29_-_09.JPG/960px-Columbia_University%2C_NYC_%28June_2014%29_-_09.JPG',
    'aurum-demo-18':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/EAST_plasma_geometry_and_3D_view.webp/960px-EAST_plasma_geometry_and_3D_view.webp',
    'aurum-demo-19':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Doctor_attending_by_teleconsultation.jpg/960px-Doctor_attending_by_teleconsultation.jpg',
    'aurum-demo-20':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/%C3%89preuve_Cyclisme_Route_Course_Ligne_Masculine_Jeux_Olympiques_2024_Rue_Saint_%C3%89leuth%C3%A8re_-_Paris_XVIII_%28FR75%29_-_2024-08-03_-_51.jpg/960px-%C3%89preuve_Cyclisme_Route_Course_Ligne_Masculine_Jeux_Olympiques_2024_Rue_Saint_%C3%89leuth%C3%A8re_-_Paris_XVIII_%28FR75%29_-_2024-08-03_-_51.jpg',
    'aurum-demo-21':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Le_Louvre_-_Aile_Richelieu.jpg/960px-Le_Louvre_-_Aile_Richelieu.jpg',
    'aurum-demo-22':
      'https://upload.wikimedia.org/wikipedia/commons/9/9f/Daedelus_comparison%2C_remote_sensing_in_precision_farming.jpg',
    'aurum-demo-23':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Laptop_collage.jpg/960px-Laptop_collage.jpg',
    'aurum-demo-24':
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/D%C3%BClmen%2C_B%C3%B6rnste%2C_Waldweg_--_2015_--_9911.jpg/960px-D%C3%BClmen%2C_B%C3%B6rnste%2C_Waldweg_--_2015_--_9911.jpg'
  };

  function getDemoArticles(filters = {}, uiLang = 'es') {
    const lang = ['es', 'en', 'fr'].includes(uiLang) ? uiLang : 'es';
    const category = (filters.category || 'top').toLowerCase();
    const q = (filters.q || '').trim().toLowerCase();
    const country = (filters.country || 'all').toLowerCase();
    const language = (filters.language || 'all').toLowerCase();

    const localized = RAW_ARTICLES.map((item) => {
      const variant = item.translations[lang] || item.translations.es;
      return {
        article_id: item.article_id,
        category: item.category,
        country: item.country,
        language: lang,
        originalLanguage: item.language,
        source_id: item.source_id,
        source_name: item.source_name,
        creator: item.creator,
        pubDate: item.pubDate,
        image_url: DEMO_TOPIC_PHOTOS[item.article_id] || item.image_url,
        fallback_image: item.image_url,
        link: item.link,
        title: variant.title,
        description: variant.description,
        content: variant.content,
        translations: item.translations,
        isDemo: true
      };
    });

    let filtered = localized.filter((article) => {
      if (category && category !== 'top' && !article.category.includes(category)) {
        return false;
      }
      if (country && country !== 'all' && !article.country.includes(country)) {
        return false;
      }
      if (language && language !== 'all' && article.originalLanguage !== language && lang !== language) {
        return false;
      }
      if (q) {
        const haystack = `${article.title} ${article.description} ${article.source_name}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    // Si los filtros combinados dejan 0 resultados en modo demo, mantener coincidencia por categoría/búsqueda suave
    if (filtered.length === 0 && !q && category !== 'top') {
      filtered = localized.filter((a) => a.category.includes(category));
    }

    return filtered;
  }

  globalScope.AURUM_MOCK_DATA = {
    RAW_ARTICLES,
    getDemoArticles
  };
})(window);
