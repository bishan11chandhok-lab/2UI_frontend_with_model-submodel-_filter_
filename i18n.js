/**
 * Stokes 5-Language Translator Engine
 * Strictly supports 5 languages: EN (English), DE (Deutsch), FR (Français), ES (Español), AR (العربية)
 */
(function (global) {
  'use strict';

  var SUPPORTED = ['EN', 'DE', 'FR', 'ES', 'AR'];

  var DICT = {
    DE: {
      'Home ▾': 'Startseite ▾',
      'Spare Products': 'Ersatzteile',
      'About ▾': 'Über uns ▾',
      'Contact ▾': 'Kontakt ▾',
      'Login': 'Admin-Login',
      'Sign up': 'Registrieren',
      'Search parts name or OEM no...': 'Teilenamen oder OEM-Nr. suchen...',
      'Overview & Core Pillars': 'Überblick & Kernpfeiler',
      'Product Quality': 'Produktqualität',
      'Parts Availability & Stock': 'Teileverfügbarkeit & Lager',
      'Vehicle Compatibility': 'Fahrzeugkompatibilität',
      'Automotive Spare Parts Range': 'Kfz-Ersatzteilsortiment',
      'Steering & Suspension': 'Lenkung & Aufhängung',
      'Shock Absorbers': 'Stoßdämpfer',
      'Filtration Systems': 'Filtersysteme',
      'Air Suspension (Airmatic)': 'Luftfederung (Airmatic)',
      'Automotive Electrical Components': 'Kfz-Elektrikkomponenten',
      'Air Compressors & Valve Bodies': 'Luftkompressoren & Ventilblöcke',
      'Engine & Gearbox Mountings': 'Motor- & Getriebelager',
      'Strut Mounts & Mounting Kits': 'Federbeinlager & Montagesätze',
      'Rubber Suspension Components': 'Gummi-Metall-Fahrwerksteile',
      'Company Heritage': 'Unternehmenstradition',
      'About Stokes': 'Über Stokes',
      'Our Experience & Technology': 'Erfahrung & Technologie',
      'Quality & International Standards': 'Qualität & Internationale Normen',
      'Commitment to Customers & Partners': 'Engagement für Kunden & Partner',
      'Support & Offices': 'Support & Standorte',
      'Contact Form & Inquiries': 'Kontaktformular & Anfragen',
      'Contact Info (2 Office Locations)': 'Kontaktinfo (2 Standorte)',
      'European Engineering Excellence · OEM Quality Standards': 'Europäische Ingenieurskunst · OEM-Qualitätsstandards',
      'Precision Automotive Parts for the Global Aftermarket.': 'Präzisions-Autoteile für den globalen Ersatzteilmarkt.',
      'Stokes provides European-engineered automotive spare parts with 12+ years of manufacturing experience, direct exports to over 12 global markets, and exhaustive technical validation for distributors and workshops.': 'Stokes liefert europäisch entwickelte Kfz-Ersatzteile mit über 12 Jahren Fertigungserfahrung, direktem Export in mehr als 12 Märkte und umfassender technischer Prüfung für Händler und Werkstätten.',
      'Browse 9 Spare Part Lines ▾': '9 Ersatzteil-Linien entdecken ▾',
      'Technical Excellence ⚙': 'Technische Exzellenz ⚙',
      'Find car parts for your vehicle': 'Autoteile für Ihr Fahrzeug finden',
      'Select maker': 'Hersteller wählen',
      'Select model': 'Modell wählen',
      'Select year': 'Baujahr wählen',
      'Select engine': 'Motor wählen',
      'Search Compatible Parts': 'Passende Teile suchen',
      'Send Inquiry': 'Anfrage senden',
      'Subscribe': 'Abonnieren',
      'Mon–Fri: 08:00 – 18:00 CET': 'Mo–Fr: 08:00 – 18:00 MEZ',
      'Braking Systems': 'Bremssysteme',
      'Engine Components': 'Motorkomponenten',
      'Technical Data': 'Technische Daten',
      'Explore Range →': 'Sortiment ansehen →',
      'Engineered for Excellence.': 'Für Exzellenz entwickelt.',
      'Built for Reliability.': 'Für Zuverlässigkeit gebaut.',
      'Tested for Performance.': 'Auf Leistung getestet.',
      'Designed for Precision.': 'Für Präzision konstruiert.',
      'Driven by Innovation.': 'Von Innovation angetrieben.',
      'Committed to Quality.': 'Der Qualität verpflichtet.',
      'Best Seller Engineering': 'Bestseller-Technik',
      'Gas-Pressurized Shock Absorbers': 'Gasdruck-Stoßdämpfer',
      'BEST SELLER': 'BESTSELLER',
      'Explore Shock Absorbers →': 'Stoßdämpfer entdecken →',
      'Explore Air Suspension →': 'Luftfederung entdecken →',
      'Check Vehicle Fitment ↗': 'Fahrzeugpassung prüfen ↗',
      'Stokes EuroCat Vehicle Search': 'Stokes EuroCat Fahrzeugsuche',
      'Precision Fitment Lookup.': 'Präzise Passformsuche.',
      'OEM Cross-Reference Engine.': 'OEM-Querverweis-Engine.',
      'European & Asian Coverage.': 'Europäische & Asiatische Abdeckung.',
      'Düsseldorf Catalog Intelligence.': 'Düsseldorfer Katalog-Intelligenz.',
      'Select Vehicle Parameters': 'Fahrzeugparameter auswählen',
      'Reset All Fields': 'Alle Felder zurücksetzen',
      'Show Compatible Parts ↗': 'Passende Teile anzeigen ↗',
      'How Stokes Verifies Fitment Accuracy': 'Wie Stokes die Passgenauigkeit prüft',
      'Technical & Dimensional Verification': 'Technische & Maßprüfung',
      'Vehicle & OEM Cross-Referencing': 'Fahrzeug- & OEM-Querverweis',
      'Practical Fitment & Product Evaluation': 'Praktische Passform- & Produktbewertung',
      'Vehicle Compatibility FAQ': 'Häufige Fragen zur Fahrzeugkompatibilität',
      'How do I find the correct spare part?': 'Wie finde ich das richtige Ersatzteil?',
      'Can I search using an OEM number?': 'Kann ich mit einer OEM-Nummer suchen?',
      'Automotive Spare Parts Availability': 'Verfügbarkeit von Kfz-Ersatzteilen',
      'Global Availability': 'Globale Verfügbarkeit',
      'Reliable Distribution': 'Zuverlässige Distribution',
      'Efficient Supply Solutions': 'Effiziente Lieferlösungen',
      'Supporting Our Partners': 'Unterstützung unserer Partner',
      'Global Availability Backed by Modern Logistics': 'Globale Verfügbarkeit durch moderne Logistik',
      'European Distribution Network': 'Europäisches Vertriebsnetz',
      'Middle East Distribution Network': 'Vertriebsnetz Naher Osten',
      'International Supply Solutions': 'Internationale Lieferlösungen',
      'Coordinated Supply Chain from Warehouse to Workshop': 'Koordinierte Lieferkette vom Lager bis zur Werkstatt',
      'Commitment to Customers & Partners': 'Engagement für Kunden & Partner',
      'Building Long-Term Partnerships': 'Langfristige Partnerschaften aufbauen',
      'Delivering Consistent Quality': 'Konstante Qualität liefern',
      'Supporting Global Distribution': 'Globale Distribution unterstützen',
      'Growing Together': 'Gemeinsam wachsen',
      'Building Stronger Partnerships Worldwide': 'Weltweit stärkere Partnerschaften aufbauen',
      'Uncompromising Product Quality': 'Kompromisslose Produktqualität',
      'Reliable Supply & Distribution': 'Zuverlässige Lieferung & Distribution',
      'Technical & Customer Support': 'Technischer & Kunden-Support',
      'Long-Term Business Growth': 'Langfristiges Geschäftswachstum',
      'Our Four-Stage Partnership Journey': 'Unsere vierstufige Partnerschaftsreise',
      'Connect With Stokes': 'Mit Stokes verbinden',
      'Understand Your Market': 'Ihren Markt verstehen',
      'Build Your Product Portfolio': 'Ihr Produktportfolio aufbauen',
      'Grow Together': 'Gemeinsam wachsen',
      'Together, We Drive the Automotive Aftermarket Forward.': 'Gemeinsam treiben wir den Kfz-Ersatzteilmarkt voran.'
    },
    FR: {
      'Home ▾': 'Accueil ▾',
      'Spare Products': 'Pièces détachées',
      'About ▾': 'À propos ▾',
      'Contact ▾': 'Contact ▾',
      'Login': 'Connexion Admin',
      'Sign up': 'Inscription',
      'Search parts name or OEM no...': 'Rechercher une pièce ou réf. OEM...',
      'Overview & Core Pillars': 'Aperçu & Piliers Clés',
      'Product Quality': 'Qualité des Produits',
      'Parts Availability & Stock': 'Disponibilité & Stock',
      'Vehicle Compatibility': 'Compatibilité Véhicule',
      'Automotive Spare Parts Range': 'Gamme de Pièces Automobiles',
      'Steering & Suspension': 'Direction & Suspension',
      'Shock Absorbers': 'Amortisseurs',
      'Filtration Systems': 'Systèmes de Filtration',
      'Air Suspension (Airmatic)': 'Suspension Pneumatique (Airmatic)',
      'Automotive Electrical Components': 'Composants Électriques Auto',
      'Air Compressors & Valve Bodies': 'Compresseurs d’Air & Blocs Valves',
      'Engine & Gearbox Mountings': 'Supports Moteur & Boîte',
      'Strut Mounts & Mounting Kits': 'Butées d’Amortisseur & Kits',
      'Rubber Suspension Components': 'Composants Caoutchouc Suspension',
      'Company Heritage': 'Héritage de l’Entreprise',
      'About Stokes': 'À propos de Stokes',
      'Our Experience & Technology': 'Expérience & Technologie',
      'Quality & International Standards': 'Qualité & Normes Internationales',
      'Commitment to Customers & Partners': 'Engagement Clients & Partenaires',
      'Support & Offices': 'Support & Bureaux',
      'Contact Form & Inquiries': 'Formulaire de Contact',
      'Contact Info (2 Office Locations)': 'Coordonnées (2 Bureaux)',
      'European Engineering Excellence · OEM Quality Standards': 'Excellence Ingénierie Européenne · Normes OEM',
      'Precision Automotive Parts for the Global Aftermarket.': 'Pièces Automobiles de Précision pour le Marché Mondial.',
      'Stokes provides European-engineered automotive spare parts with 12+ years of manufacturing experience, direct exports to over 12 global markets, and exhaustive technical validation for distributors and workshops.': 'Stokes fournit des pièces automobiles de conception européenne avec plus de 12 ans d’expérience, des exportations vers plus de 12 marchés et une validation technique rigoureuse.',
      'Browse 9 Spare Part Lines ▾': 'Parcourir 9 Gammes de Pièces ▾',
      'Technical Excellence ⚙': 'Excellence Technique ⚙',
      'Find car parts for your vehicle': 'Trouvez des pièces pour votre véhicule',
      'Select maker': 'Choisir la marque',
      'Select model': 'Choisir le modèle',
      'Select year': 'Choisir l’année',
      'Select engine': 'Choisir le moteur',
      'Search Compatible Parts': 'Rechercher des pièces compatibles',
      'Send Inquiry': 'Envoyer la demande',
      'Subscribe': 'S’abonner',
      'Mon–Fri: 08:00 – 18:00 CET': 'Lun–Ven : 08:00 – 18:00 CET',
      'Braking Systems': 'Systèmes de Freinage',
      'Engine Components': 'Composants Moteur',
      'Technical Data': 'Données Techniques',
      'Explore Range →': 'Découvrir →',
      'Engineered for Excellence.': 'Conçu pour l’Excellence.',
      'Built for Reliability.': 'Conçu pour la Fiabilité.',
      'Tested for Performance.': 'Testé pour la Performance.',
      'Designed for Precision.': 'Conçu pour la Précision.',
      'Driven by Innovation.': 'Guidé par l’Innovation.',
      'Committed to Quality.': 'Engagé pour la Qualité.',
      'Best Seller Engineering': 'Ingénierie Best-Seller',
      'Gas-Pressurized Shock Absorbers': 'Amortisseurs à Gaz',
      'BEST SELLER': 'MEILLEURE VENTE',
      'Explore Shock Absorbers →': 'Découvrir les Amortisseurs →',
      'Explore Air Suspension →': 'Découvrir la Suspension Pneumatique →',
      'Check Vehicle Fitment ↗': 'Vérifier la Compatibilité ↗',
      'Stokes EuroCat Vehicle Search': 'Recherche Véhicule Stokes EuroCat',
      'Precision Fitment Lookup.': 'Recherche de Compatibilité Précise.',
      'OEM Cross-Reference Engine.': 'Moteur de Références Croisées OEM.',
      'European & Asian Coverage.': 'Couverture Européenne & Asiatique.',
      'Düsseldorf Catalog Intelligence.': 'Intelligence Catalogue Düsseldorf.',
      'Select Vehicle Parameters': 'Sélectionner les Paramètres du Véhicule',
      'Reset All Fields': 'Réinitialiser',
      'Show Compatible Parts ↗': 'Afficher les Pièces Compatibles ↗',
      'How Stokes Verifies Fitment Accuracy': 'Comment Stokes Vérifie la Compatibilité',
      'Technical & Dimensional Verification': 'Vérification Technique & Dimensionnelle',
      'Vehicle & OEM Cross-Referencing': 'Référencement Véhicule & OEM',
      'Practical Fitment & Product Evaluation': 'Évaluation Pratique & Montage',
      'Vehicle Compatibility FAQ': 'FAQ Compatibilité Véhicule',
      'How do I find the correct spare part?': 'Comment trouver la bonne pièce détachée ?',
      'Can I search using an OEM number?': 'Puis-je rechercher avec un numéro OEM ?',
      'Automotive Spare Parts Availability': 'Disponibilité des Pièces Automobiles',
      'Global Availability': 'Disponibilité Mondiale',
      'Reliable Distribution': 'Distribution Fiable',
      'Efficient Supply Solutions': 'Solutions d’Approvisionnement Efficaces',
      'Supporting Our Partners': 'Accompagnement de nos Partenaires',
      'Global Availability Backed by Modern Logistics': 'Disponibilité Mondiale Soutenue par une Logistique Moderne',
      'European Distribution Network': 'Réseau de Distribution Européen',
      'Middle East Distribution Network': 'Réseau de Distribution Moyen-Orient',
      'International Supply Solutions': 'Solutions d’Approvisionnement Internationales',
      'Coordinated Supply Chain from Warehouse to Workshop': 'Chaîne Logistique Coordonnée de l’Entrepôt à l’Atelier',
      'Commitment to Customers & Partners': 'Engagement Clients & Partenaires',
      'Building Long-Term Partnerships': 'Construire des Partenariats Durables',
      'Delivering Consistent Quality': 'Offrir une Qualité Constante',
      'Supporting Global Distribution': 'Soutenir la Distribution Mondiale',
      'Growing Together': 'Grandir Ensemble',
      'Building Stronger Partnerships Worldwide': 'Construire des Partenariats Plus Forts dans le Monde',
      'Uncompromising Product Quality': 'Qualité Produit Sans Compromis',
      'Reliable Supply & Distribution': 'Approvisionnement & Distribution Fiables',
      'Technical & Customer Support': 'Support Technique & Client',
      'Long-Term Business Growth': 'Croissance Commerciale Durable',
      'Our Four-Stage Partnership Journey': 'Notre Parcours de Partenariat en Quatre Étapes',
      'Connect With Stokes': 'Contacter Stokes',
      'Understand Your Market': 'Comprendre Votre Marché',
      'Build Your Product Portfolio': 'Construire Votre Gamme',
      'Together, We Drive the Automotive Aftermarket Forward.': 'Ensemble, Faisons Avancer le Marché de la Rechange Automobile.'
    },
    ES: {
      'Home ▾': 'Inicio ▾',
      'Spare Products': 'Repuestos',
      'About ▾': 'Nosotros ▾',
      'Contact ▾': 'Contacto ▾',
      'Login': 'Acceso Admin',
      'Sign up': 'Registrarse',
      'Search parts name or OEM no...': 'Buscar pieza o nº OEM...',
      'Overview & Core Pillars': 'Resumen y Pilares',
      'Product Quality': 'Calidad del Producto',
      'Parts Availability & Stock': 'Disponibilidad y Stock',
      'Vehicle Compatibility': 'Compatibilidad de Vehículos',
      'Automotive Spare Parts Range': 'Gama de Repuestos Automotrices',
      'Steering & Suspension': 'Dirección y Suspensión',
      'Shock Absorbers': 'Amortiguadores',
      'Filtration Systems': 'Sistemas de Filtración',
      'Air Suspension (Airmatic)': 'Suspensión Neumática (Airmatic)',
      'Automotive Electrical Components': 'Componentes Eléctricos Auto',
      'Air Compressors & Valve Bodies': 'Compresores de Aire y Válvulas',
      'Engine & Gearbox Mountings': 'Soportes de Motor y Caja',
      'Strut Mounts & Mounting Kits': 'Copelas y Kits de Montaje',
      'Rubber Suspension Components': 'Componentes de Caucho',
      'Company Heritage': 'Historia de la Empresa',
      'About Stokes': 'Sobre Stokes',
      'Our Experience & Technology': 'Experiencia y Tecnología',
      'Quality & International Standards': 'Calidad y Normas Internacionales',
      'Commitment to Customers & Partners': 'Compromiso con Clientes y Socios',
      'Support & Offices': 'Soporte y Oficinas',
      'Contact Form & Inquiries': 'Formulario de Contacto',
      'Contact Info (2 Office Locations)': 'Información de Contacto (2 Oficinas)',
      'European Engineering Excellence · OEM Quality Standards': 'Excelencia en Ingeniería Europea · Estándares OEM',
      'Precision Automotive Parts for the Global Aftermarket.': 'Repuestos Automotrices de Precisión para el Mercado Global.',
      'Stokes provides European-engineered automotive spare parts with 12+ years of manufacturing experience, direct exports to over 12 global markets, and exhaustive technical validation for distributors and workshops.': 'Stokes ofrece repuestos automotrices de ingeniería europea con más de 12 años de experiencia, exportación directa a más de 12 mercados y validación técnica exhaustiva.',
      'Browse 9 Spare Part Lines ▾': 'Ver 9 Líneas de Repuestos ▾',
      'Technical Excellence ⚙': 'Excelencia Técnica ⚙',
      'Find car parts for your vehicle': 'Encuentra repuestos para tu vehículo',
      'Select maker': 'Seleccionar marca',
      'Select model': 'Seleccionar modelo',
      'Select year': 'Seleccionar año',
      'Select engine': 'Seleccionar motor',
      'Search Compatible Parts': 'Buscar piezas compatibles',
      'Send Inquiry': 'Enviar consulta',
      'Subscribe': 'Suscribirse',
      'Mon–Fri: 08:00 – 18:00 CET': 'Lun–Vie: 08:00 – 18:00 CET',
      'Braking Systems': 'Sistemas de Frenos',
      'Engine Components': 'Componentes del Motor',
      'Technical Data': 'Datos Técnicos',
      'Explore Range →': 'Explorar gama →',
      'Engineered for Excellence.': 'Diseñado para la Excelencia.',
      'Built for Reliability.': 'Construido para la Fiabilidad.',
      'Tested for Performance.': 'Probado para el Rendimiento.',
      'Designed for Precision.': 'Diseñado para la Precisión.',
      'Driven by Innovation.': 'Impulsado por la Innovación.',
      'Committed to Quality.': 'Comprometidos con la Calidad.',
      'Best Seller Engineering': 'Ingeniería Más Vendida',
      'Gas-Pressurized Shock Absorbers': 'Amortiguadores de Gas',
      'BEST SELLER': 'MÁS VENDIDO',
      'Explore Shock Absorbers →': 'Explorar Amortiguadores →',
      'Explore Air Suspension →': 'Explorar Suspensión Neumática →',
      'Check Vehicle Fitment ↗': 'Verificar Compatibilidad ↗',
      'Stokes EuroCat Vehicle Search': 'Buscador de Vehículos Stokes EuroCat',
      'Precision Fitment Lookup.': 'Búsqueda de Ajuste de Precisión.',
      'OEM Cross-Reference Engine.': 'Motor de Referencias Cruzadas OEM.',
      'European & Asian Coverage.': 'Cobertura Europea y Asiática.',
      'Düsseldorf Catalog Intelligence.': 'Inteligencia de Catálogo Düsseldorf.',
      'Select Vehicle Parameters': 'Seleccionar Parámetros del Vehículo',
      'Reset All Fields': 'Restablecer Campos',
      'Show Compatible Parts ↗': 'Mostrar Repuestos Compatibles ↗',
      'How Stokes Verifies Fitment Accuracy': 'Cómo Verifica Stokes la Precisión',
      'Technical & Dimensional Verification': 'Verificación Técnica y Dimensional',
      'Vehicle & OEM Cross-Referencing': 'Referencias Cruzadas de Vehículo y OEM',
      'Practical Fitment & Product Evaluation': 'Evaluación Práctica y de Producto',
      'Vehicle Compatibility FAQ': 'Preguntas Frecuentes de Compatibilidad',
      'How do I find the correct spare part?': '¿Cómo encuentro el repuesto correcto?',
      'Can I search using an OEM number?': '¿Puedo buscar usando un número OEM?',
      'Automotive Spare Parts Availability': 'Disponibilidad de Repuestos Automotrices',
      'Global Availability': 'Disponibilidad Global',
      'Reliable Distribution': 'Distribución Confiable',
      'Efficient Supply Solutions': 'Soluciones de Suministro Eficientes',
      'Supporting Our Partners': 'Apoyando a Nuestros Socios',
      'Global Availability Backed by Modern Logistics': 'Disponibilidad Global Respaldada por Logística Moderna',
      'European Distribution Network': 'Red de Distribución Europea',
      'Middle East Distribution Network': 'Red de Distribución en Oriente Medio',
      'International Supply Solutions': 'Soluciones de Suministro Internacionales',
      'Coordinated Supply Chain from Warehouse to Workshop': 'Cadena de Suministro Coordinada del Almacén al Taller',
      'Commitment to Customers & Partners': 'Compromiso con Clientes y Socios',
      'Building Long-Term Partnerships': 'Construyendo Alianzas a Largo Plazo',
      'Delivering Consistent Quality': 'Entregando Calidad Constante',
      'Supporting Global Distribution': 'Apoyando la Distribución Global',
      'Growing Together': 'Creciendo Juntos',
      'Building Stronger Partnerships Worldwide': 'Construyendo Alianzas Más Fuertes en Todo el Mundo',
      'Uncompromising Product Quality': 'Calidad de Producto Sin Concesiones',
      'Reliable Supply & Distribution': 'Suministro y Distribución Confiables',
      'Technical & Customer Support': 'Soporte Técnico y al Cliente',
      'Long-Term Business Growth': 'Crecimiento Empresarial a Largo Plazo',
      'Our Four-Stage Partnership Journey': 'Nuestro Camino de Alianza en Cuatro Etapas',
      'Connect With Stokes': 'Conecta con Stokes',
      'Understand Your Market': 'Comprende tu Mercado',
      'Build Your Product Portfolio': 'Construye tu Portafolio',
      'Together, We Drive the Automotive Aftermarket Forward.': 'Juntos Impulsamos el Mercado de Posventa Automotriz.'
    },
    AR: {
      'Home ▾': 'الرئيسية ▾',
      'Spare Products': 'قطع الغيار',
      'About ▾': 'من نحن ▾',
      'Contact ▾': 'اتصل بنا ▾',
      'Login': 'دخول الإدارة',
      'Sign up': 'تسجيل',
      'Search parts name or OEM no...': 'ابحث باسم القطعة أو رقم OEM...',
      'Overview & Core Pillars': 'نظرة عامة والركائز الأساسية',
      'Product Quality': 'جودة المنتجات',
      'Parts Availability & Stock': 'توفر القطع والمخزون',
      'Vehicle Compatibility': 'توافق المركبات',
      'Automotive Spare Parts Range': 'مجموعة قطع غيار السيارات',
      'Steering & Suspension': 'التوجيه والتعليق',
      'Shock Absorbers': 'ممتصات الصدمات',
      'Filtration Systems': 'أنظمة الفلترة',
      'Air Suspension (Airmatic)': 'التعليق الهوائي (Airmatic)',
      'Automotive Electrical Components': 'المكونات الكهربائية للسيارات',
      'Air Compressors & Valve Bodies': 'ضواغط الهواء ومجموعات الصمامات',
      'Engine & Gearbox Mountings': 'كراسي المحرك وناقل الحركة',
      'Strut Mounts & Mounting Kits': 'قواعد المساعدات وأطقم التثبيت',
      'Rubber Suspension Components': 'مكونات التعليق المطاطية',
      'Company Heritage': 'تاريخ الشركة',
      'About Stokes': 'عن Stokes',
      'Our Experience & Technology': 'خبرتنا وتقنيتنا',
      'Quality & International Standards': 'الجودة والمعايير الدولية',
      'Commitment to Customers & Partners': 'التزامنا تجاه العملاء والشركاء',
      'Support & Offices': 'الدعم والمكاتب',
      'Contact Form & Inquiries': 'نموذج الاتصال والاستفسارات',
      'Contact Info (2 Office Locations)': 'معلومات الاتصال (مكتبان)',
      'European Engineering Excellence · OEM Quality Standards': 'التميز الهندسي الأوروبي · معايير جودة OEM',
      'Precision Automotive Parts for the Global Aftermarket.': 'قطع غيار سيارات عالية الدقة لسوق ما بعد البيع العالمي.',
      'Stokes provides European-engineered automotive spare parts with 12+ years of manufacturing experience, direct exports to over 12 global markets, and exhaustive technical validation for distributors and workshops.': 'توفر Stokes قطع غيار سيارات بتصميم أوروبي مع أكثر من 12 عاماً من الخبرة التصنيعية وتصدير مباشر إلى أكثر من 12 سوقاً عالمياً واختبارات فنية شاملة للموزعين والورش.',
      'Browse 9 Spare Part Lines ▾': 'تصفح 9 خطوط لقطع الغيار ▾',
      'Technical Excellence ⚙': 'التميز التقني ⚙',
      'Find car parts for your vehicle': 'ابحث عن قطع غيار لسيارتك',
      'Select maker': 'اختر الشركة المصنعة',
      'Select model': 'اختر الموديل',
      'Select year': 'اختر سنة الصنع',
      'Select engine': 'اختر المحرك',
      'Search Compatible Parts': 'البحث عن القطع المتوافقة',
      'Send Inquiry': 'إرسال الاستفسار',
      'Subscribe': 'اشترك',
      'Mon–Fri: 08:00 – 18:00 CET': 'الإثنين–الجمعة: 08:00 – 18:00 CET',
      'Braking Systems': 'أنظمة الفرامل',
      'Engine Components': 'مكونات المحرك',
      'Technical Data': 'البيانات الفنية',
      'Explore Range →': 'استكشف المجموعة →',
      'Engineered for Excellence.': 'مصممة للتميز.',
      'Built for Reliability.': 'مصنوعة للاعتمادية.',
      'Tested for Performance.': 'مختبرة للأداء.',
      'Designed for Precision.': 'مصممة للدقة.',
      'Driven by Innovation.': 'مدفوعة بالابتكار.',
      'Committed to Quality.': 'ملتزمون بالجودة.',
      'Best Seller Engineering': 'هندسة الأكثر مبيعاً',
      'Gas-Pressurized Shock Absorbers': 'ممتصات صدمات مضغوطة بالغاز',
      'BEST SELLER': 'الأكثر مبيعاً',
      'Explore Shock Absorbers →': 'استكشف ممتصات الصدمات →',
      'Explore Air Suspension →': 'استكشف التعليق الهوائي →',
      'Check Vehicle Fitment ↗': 'تحقق من توافق المركبة ↗',
      'Stokes EuroCat Vehicle Search': 'بحث المركبات Stokes EuroCat',
      'Precision Fitment Lookup.': 'بحث دقيق عن التوافق.',
      'OEM Cross-Reference Engine.': 'محرك المراجع المتقاطعة OEM.',
      'European & Asian Coverage.': 'تغطية أوروبية وآسيوية.',
      'Düsseldorf Catalog Intelligence.': 'ذكاء كتالوج دوسلدورف.',
      'Select Vehicle Parameters': 'حدد مواصفات المركبة',
      'Reset All Fields': 'إعادة تعيين الحقول',
      'Show Compatible Parts ↗': 'عرض القطع المتوافقة ↗',
      'How Stokes Verifies Fitment Accuracy': 'كيف تتحقق Stokes من دقة التوافق',
      'Technical & Dimensional Verification': 'التحقق الفني والأبعادي',
      'Vehicle & OEM Cross-Referencing': 'مطابقة المركبة وأرقام OEM',
      'Practical Fitment & Product Evaluation': 'التقييم العملي والتركيب',
      'Vehicle Compatibility FAQ': 'الأسئلة الشائعة حول توافق المركبات',
      'How do I find the correct spare part?': 'كيف أجد قطعة الغيار الصحيحة؟',
      'Can I search using an OEM number?': 'هل يمكنني البحث باستخدام رقم OEM؟',
      'Automotive Spare Parts Availability': 'توفر قطع غيار السيارات',
      'Global Availability': 'توافر عالمي',
      'Reliable Distribution': 'توزيع موثوق',
      'Efficient Supply Solutions': 'حلول إمداد فعالة',
      'Supporting Our Partners': 'دعم شركائنا',
      'Global Availability Backed by Modern Logistics': 'توافر عالمي مدعوم بلوجستيات حديثة',
      'European Distribution Network': 'شبكة التوزيع الأوروبية',
      'Middle East Distribution Network': 'شبكة التوزيع في الشرق الأوسط',
      'International Supply Solutions': 'حلول الإمداد الدولية',
      'Coordinated Supply Chain from Warehouse to Workshop': 'سلسلة إمداد منسقة من المستودع إلى الورشة',
      'Commitment to Customers & Partners': 'التزامنا تجاه العملاء والشركاء',
      'Building Long-Term Partnerships': 'بناء شراكات طويلة الأمد',
      'Delivering Consistent Quality': 'تقديم جودة ثابتة',
      'Supporting Global Distribution': 'دعم التوزيع العالمي',
      'Growing Together': 'النمو معاً',
      'Building Stronger Partnerships Worldwide': 'بناء شراكات أقوى حول العالم',
      'Uncompromising Product Quality': 'جودة منتجات لا مساومة فيها',
      'Reliable Supply & Distribution': 'إمداد وتوزيع موثوق',
      'Technical & Customer Support': 'الدعم الفني وخدمة العملاء',
      'Long-Term Business Growth': 'نمو أعمال مستدام',
      'Our Four-Stage Partnership Journey': 'رحلة الشراكة من أربع مراحل',
      'Connect With Stokes': 'تواصل مع Stokes',
      'Understand Your Market': 'فهم سوقك',
      'Build Your Product Portfolio': 'بناء محفظة منتجاتك',
      'Together, We Drive the Automotive Aftermarket Forward.': 'معاً ندفع سوق قطع غيار السيارات نحو المستقبل.'
    }
  };

  var originalTextMap = new WeakMap();
  var originalPlaceholderMap = new WeakMap();

  function walkTextNodes(root, callback) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.parentElement) return NodeFilter.FILTER_REJECT;
        var tag = node.parentElement.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE') {
          return NodeFilter.FILTER_REJECT;
        }
        if (node.parentElement.closest && node.parentElement.closest('#lang-menu, [data-no-i18n-walk]')) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.nodeValue || !node.nodeValue.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      callback(node);
    }
  }

  function applyTranslations(langCode, serverOverrides) {
    var code = String(langCode || 'EN').toUpperCase();
    if (SUPPORTED.indexOf(code) === -1) code = 'EN';

    document.documentElement.setAttribute('lang', code.toLowerCase());
    document.documentElement.setAttribute('dir', code === 'AR' ? 'rtl' : 'ltr');
    var langDict = Object.assign({}, DICT[code] || {}, serverOverrides || {});

    walkTextNodes(document.body, function (node) {
      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, node.nodeValue);
      }
      var orig = originalTextMap.get(node);
      var trimmed = orig.trim();

      if (code === 'EN') {
        if (node.nodeValue !== orig) node.nodeValue = orig;
        return;
      }

      if (Object.prototype.hasOwnProperty.call(langDict, trimmed)) {
        var leading = orig.match(/^\s*/)[0];
        var trailing = orig.match(/\s*$/)[0];
        node.nodeValue = leading + langDict[trimmed] + trailing;
      }
    });

    var placeholders = document.querySelectorAll('input[placeholder], textarea[placeholder]');
    placeholders.forEach(function (el) {
      if (!originalPlaceholderMap.has(el)) {
        originalPlaceholderMap.set(el, el.getAttribute('placeholder'));
      }
      var origPh = originalPlaceholderMap.get(el);
      if (code === 'EN') {
        el.setAttribute('placeholder', origPh);
      } else if (Object.prototype.hasOwnProperty.call(langDict, origPh)) {
        el.setAttribute('placeholder', langDict[origPh]);
      }
    });

    // Also apply any explicit data-i18n keys if present
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!originalTextMap.has(el)) {
        originalTextMap.set(el, el.textContent);
      }
      if (code === 'EN') {
        el.textContent = originalTextMap.get(el);
      } else if (Object.prototype.hasOwnProperty.call(langDict, key)) {
        el.textContent = langDict[key];
      }
    });
  }

  async function setLanguage(langCode) {
    var code = String(langCode || 'EN').toUpperCase();
    if (SUPPORTED.indexOf(code) === -1) code = 'EN';
    localStorage.setItem('stokes_lang', code);

    var overrides = {};
    try {
      var res = await fetch('/api/translations/' + encodeURIComponent(code));
      if (res.ok) {
        var data = await res.json();
        overrides = data.translations || {};
      }
    } catch (e) {
      // Offline / static preview fallback
    }

    applyTranslations(code, overrides);
    if (typeof window !== 'undefined' && window.dispatchEvent) {
      window.dispatchEvent(new CustomEvent('stokes:langchange', { detail: { lang: code } }));
    }
    return code;
  }

  var currentOverrides = {};

  function translate(text, langCode) {
    var code = String(langCode || (localStorage.getItem('stokes_lang') || 'EN')).toUpperCase();
    if (code === 'EN' || SUPPORTED.indexOf(code) === -1) return text;
    var langDict = Object.assign({}, DICT[code] || {}, currentOverrides || {});
    return Object.prototype.hasOwnProperty.call(langDict, text) ? langDict[text] : text;
  }

  global.StokesI18n = {
    SUPPORTED: SUPPORTED,
    setLanguage: function (langCode) {
      return setLanguage(langCode);
    },
    translate: translate,
    reapply: function () {
      var saved = (localStorage.getItem('stokes_lang') || 'EN').toUpperCase();
      if (saved !== 'EN') applyTranslations(saved, currentOverrides);
    },
    getSavedLanguage: function () {
      var saved = (localStorage.getItem('stokes_lang') || 'EN').toUpperCase();
      return SUPPORTED.indexOf(saved) !== -1 ? saved : 'EN';
    }
  };
})(window);
