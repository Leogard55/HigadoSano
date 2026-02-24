// ===== LANGUAGE STATE =====
let currentLang = localStorage.getItem("lang") || "en";

// ===== UI TRANSLATIONS =====
const ui = {
  en: {
    disclaimer_title: "Medical Disclaimer",
    disclaimer_1: 'This website provides <strong>general dietary information</strong> for Non-Alcoholic Fatty Liver Disease (NAFLD) recovery based on published medical guidelines from the AASLD, EASL, Mayo Clinic, and other sources.',
    disclaimer_2: '<strong>This is NOT medical advice.</strong> Always consult your hepatologist, gastroenterologist, or registered dietitian before making dietary changes, especially if you are experiencing liver pain or inflammation.',
    disclaimer_3: 'This strict recovery diet is intended for a <strong>2\u20136 month period</strong> to help reduce liver inflammation and pain. Individual needs vary.',
    disclaimer_4: 'If you are in severe pain, have jaundice (yellowing skin/eyes), dark urine, or vomiting, <strong>seek emergency medical care immediately</strong>.',
    disclaimer_btn: "I Understand \u2014 Enter Site",
    site_title: "NAFLD Recovery Diet",
    site_subtitle: "Strict dietary guide for Non-Alcoholic Fatty Liver Disease recovery (2\u20136 months)",
    search_title: "Can I Eat This?",
    search_subtitle: "Search for any food or drink to check if it\u2019s safe during recovery.",
    search_placeholder: "Type a food name... (e.g. salmon, rice, beer, banana)",
    tab_safe: "Safe to Eat",
    tab_limited: "Eat in Moderation",
    tab_forbidden: "Forbidden",
    tab_beverages: "Beverages",
    tab_cooking: "Cooking Methods",
    tab_guidelines: "Guidelines",
    safe_title: "Safe Foods \u2014 Eat Freely",
    safe_intro: "These foods actively help your liver recover. Build your meals around them.",
    group_vegetables: "Vegetables (Non-Starchy) \u2014 Fill 50% of Your Plate",
    group_fruits: "Fruits \u2014 2-3 Servings per Day (Berries Preferred)",
    group_proteins: "Proteins \u2014 Lean and Fish-Based",
    group_grains: "Whole Grains \u2014 Unprocessed Only",
    group_fats: "Healthy Fats \u2014 Therapeutic, Not Optional",
    group_spices: "Spices & Herbs \u2014 Actively Beneficial",
    group_dairy: "Dairy \u2014 Low-Fat Only",
    limited_title: "Eat in Moderation \u2014 Be Careful With Portions",
    limited_intro: "These foods are not harmful in small amounts but can slow recovery if overeaten.",
    forbidden_title: "Forbidden \u2014 Do NOT Eat These",
    forbidden_intro: "These foods actively damage your liver, increase inflammation, and will worsen your pain. Eliminate completely during recovery.",
    group_sugars: "Sugars & Sweeteners \u2014 Zero Tolerance",
    sugars_warning: "Fructose is metabolized almost exclusively by the liver and directly creates fat in it. This is the single most damaging category.",
    group_transfats: "Trans Fats \u2014 Absolute Prohibition",
    group_fried: "Fried Foods \u2014 Complete Elimination",
    group_meats: "Processed & Red Meats",
    group_refined: "Refined Carbohydrates",
    group_processed: "Highly Processed / Packaged Foods",
    beverages_title: "Beverages",
    group_safe_drinks: "Safe & Recommended Beverages",
    group_forbidden_drinks: "Forbidden Beverages",
    cooking_title: "Cooking Methods",
    group_good_cooking: "Recommended Methods",
    group_bad_cooking: "Forbidden Methods",
    cooking_tips_title: "Cooking Tips",
    tip_1: "Use <strong>extra virgin olive oil</strong> as your primary cooking fat",
    tip_2: "Season with <strong>turmeric, garlic, ginger, and herbs</strong> instead of salt and butter",
    tip_3: "When grilling, aim for <strong>medium doneness</strong> \u2014 never well-done or charred",
    tip_4: "Boiling and grilling (not frying) best preserve <strong>omega-3 content</strong> in seafood",
    guidelines_title: "Recovery Guidelines",
    plate_title: "The Recovery Plate",
    plate_desc: "For each meal during strict recovery, aim for:",
    plate_veggies: "Non-Starchy Vegetables",
    plate_protein: "Lean Protein",
    plate_protein_sub: "(fatty fish preferred)",
    plate_grains: "Whole Grains",
    plate_grains_sub: "(quinoa, brown rice, oats)",
    plate_add: "Add: a drizzle of extra virgin olive oil, a small portion of nuts or seeds.",
    targets_title: "Daily Targets",
    target_cal: "<strong>Calories:</strong> 1,200\u20131,500/day (or 500\u20131,000 below your baseline)",
    target_sodium: "<strong>Sodium:</strong> Under 2,300 mg/day (ideally under 1,500 mg)",
    target_sugar: "<strong>Added sugars:</strong> As close to zero as possible",
    target_satfat: "<strong>Saturated fat:</strong> Under 7% of total calories",
    target_fiber: "<strong>Fiber:</strong> 25\u201335 grams/day",
    target_omega: "<strong>Omega-3 fish:</strong> 2\u20133 servings/week minimum",
    target_water: "<strong>Water:</strong> 8+ glasses per day",
    target_coffee: "<strong>Coffee:</strong> Up to 3 cups/day (black, unsweetened)",
    nutrients_title: "Key Nutrients for Liver Recovery",
    nutrient_omega_t: "Omega-3 Fatty Acids",
    nutrient_omega_d: "Reduces liver fat and inflammation. Found in salmon, sardines, walnuts, flaxseeds.",
    nutrient_vite_t: "Vitamin E",
    nutrient_vite_d: "Boosts liver\u2019s antioxidant defense. Found in sunflower seeds, almonds, spinach, olive oil.",
    nutrient_fiber_t: "Fiber",
    nutrient_fiber_d: "Slows sugar absorption, improves insulin sensitivity. Found in oats, legumes, vegetables.",
    nutrient_poly_t: "Polyphenols",
    nutrient_poly_d: "Reduce oxidative stress and inflammation. Found in coffee, green tea, berries, olive oil.",
    nutrient_choline_t: "Choline",
    nutrient_choline_d: "Supports fat transport out of the liver. Found in eggs, soybeans, chicken, quinoa.",
    weight_title: "Weight Loss Goals",
    weight_desc: "According to AASLD and EASL medical guidelines:",
    weight_5: "<strong>5% weight loss:</strong> Reduces fat in the liver",
    weight_7: "<strong>7% weight loss:</strong> Can resolve liver inflammation (steatohepatitis)",
    weight_10: "<strong>10%+ weight loss:</strong> Can result in fibrosis (scarring) regression",
    med_title: "Diet Pattern: Mediterranean",
    med_desc: 'The <strong>Mediterranean diet</strong> is the recommended dietary pattern by all major liver associations (AASLD, EASL, AGA). This means:',
    med_1: "Abundant vegetables, fruits, legumes, and whole grains",
    med_2: "Olive oil as the primary fat source",
    med_3: "Fish and seafood 2-3 times per week",
    med_4: "Moderate poultry and dairy",
    med_5: "Minimal red meat and sweets",
    med_6: "Herbs and spices for flavor instead of salt",
    emergency_title: "Emergency Signs \u2014 Seek Medical Help Immediately",
    emerg_1: "Yellowing of skin or eyes (jaundice)",
    emerg_2: "Dark brown or cola-colored urine",
    emerg_3: "Severe abdominal pain that worsens suddenly",
    emerg_4: "Persistent vomiting",
    emerg_5: "Confusion or disorientation",
    emerg_6: "Swelling in legs or abdomen",
    footer_disclaimer: '<strong>Disclaimer:</strong> This site provides general dietary information based on published medical guidelines from the AASLD, EASL, Mayo Clinic, NIDDK, American Liver Foundation, and peer-reviewed research. This is NOT medical advice. Always consult your healthcare provider.',
    footer_sources: '<strong>Sources:</strong> AASLD Practice Guidelines | EASL-EASD-EASO Guidelines | NIDDK | American Liver Foundation | Mayo Clinic | AGA Clinical Practice Update | Peer-reviewed literature (PMC/PubMed)',
    badge_safe: "Safe",
    badge_limited: "Limit",
    badge_forbidden: "Avoid",
    no_results_1: "No results found for",
    no_results_2: "If in doubt, avoid the food during recovery and ask your doctor.",
    lang_btn: "ES",
    lang_title: "Cambiar a Espa\u00f1ol",
  },
  es: {
    disclaimer_title: "Aviso M\u00e9dico",
    disclaimer_1: 'Este sitio web proporciona <strong>informaci\u00f3n diet\u00e9tica general</strong> para la recuperaci\u00f3n de la Enfermedad del H\u00edgado Graso No Alcoh\u00f3lico (EHGNA) basada en gu\u00edas m\u00e9dicas publicadas por la AASLD, EASL, Mayo Clinic y otras fuentes.',
    disclaimer_2: '<strong>Esto NO es consejo m\u00e9dico.</strong> Siempre consulte a su hepat\u00f3logo, gastroenter\u00f3logo o nutricionista antes de hacer cambios en su dieta, especialmente si tiene dolor o inflamaci\u00f3n del h\u00edgado.',
    disclaimer_3: 'Esta dieta estricta de recuperaci\u00f3n est\u00e1 dise\u00f1ada para un <strong>per\u00edodo de 2 a 6 meses</strong> para ayudar a reducir la inflamaci\u00f3n y el dolor del h\u00edgado. Las necesidades individuales var\u00edan.',
    disclaimer_4: 'Si tiene dolor severo, ictericia (piel/ojos amarillos), orina oscura o v\u00f3mitos, <strong>busque atenci\u00f3n m\u00e9dica de emergencia inmediatamente</strong>.',
    disclaimer_btn: "Entiendo \u2014 Entrar al Sitio",
    site_title: "Dieta de Recuperaci\u00f3n EHGNA",
    site_subtitle: "Gu\u00eda diet\u00e9tica estricta para la recuperaci\u00f3n del H\u00edgado Graso No Alcoh\u00f3lico (2\u20136 meses)",
    search_title: "\u00bfPuedo Comer Esto?",
    search_subtitle: "Busca cualquier alimento o bebida para verificar si es seguro durante la recuperaci\u00f3n.",
    search_placeholder: "Escribe un alimento... (ej. salm\u00f3n, arroz, cerveza, pl\u00e1tano)",
    tab_safe: "Seguros",
    tab_limited: "Con Moderaci\u00f3n",
    tab_forbidden: "Prohibidos",
    tab_beverages: "Bebidas",
    tab_cooking: "M\u00e9todos de Cocci\u00f3n",
    tab_guidelines: "Gu\u00eda",
    safe_title: "Alimentos Seguros \u2014 Come Libremente",
    safe_intro: "Estos alimentos ayudan activamente a tu h\u00edgado a recuperarse. Construye tus comidas alrededor de ellos.",
    group_vegetables: "Verduras (Sin Almid\u00f3n) \u2014 Llena el 50% de Tu Plato",
    group_fruits: "Frutas \u2014 2-3 Porciones por D\u00eda (Preferir Frutos Rojos)",
    group_proteins: "Prote\u00ednas \u2014 Magras y a Base de Pescado",
    group_grains: "Granos Integrales \u2014 Solo Sin Procesar",
    group_fats: "Grasas Saludables \u2014 Terap\u00e9uticas, No Opcionales",
    group_spices: "Especias y Hierbas \u2014 Activamente Beneficiosas",
    group_dairy: "L\u00e1cteos \u2014 Solo Bajos en Grasa",
    limited_title: "Con Moderaci\u00f3n \u2014 Cuidado con las Porciones",
    limited_intro: "Estos alimentos no son da\u00f1inos en peque\u00f1as cantidades pero pueden retrasar la recuperaci\u00f3n si se comen en exceso.",
    forbidden_title: "Prohibidos \u2014 NO Comas Estos",
    forbidden_intro: "Estos alimentos da\u00f1an activamente tu h\u00edgado, aumentan la inflamaci\u00f3n y empeorar\u00e1n tu dolor. Elim\u00ednalos completamente durante la recuperaci\u00f3n.",
    group_sugars: "Az\u00facares y Endulzantes \u2014 Tolerancia Cero",
    sugars_warning: "La fructosa es metabolizada casi exclusivamente por el h\u00edgado y crea grasa directamente en \u00e9l. Esta es la categor\u00eda m\u00e1s da\u00f1ina.",
    group_transfats: "Grasas Trans \u2014 Prohibici\u00f3n Absoluta",
    group_fried: "Alimentos Fritos \u2014 Eliminaci\u00f3n Completa",
    group_meats: "Carnes Procesadas y Rojas",
    group_refined: "Carbohidratos Refinados",
    group_processed: "Alimentos Altamente Procesados / Empaquetados",
    beverages_title: "Bebidas",
    group_safe_drinks: "Bebidas Seguras y Recomendadas",
    group_forbidden_drinks: "Bebidas Prohibidas",
    cooking_title: "M\u00e9todos de Cocci\u00f3n",
    group_good_cooking: "M\u00e9todos Recomendados",
    group_bad_cooking: "M\u00e9todos Prohibidos",
    cooking_tips_title: "Consejos de Cocina",
    tip_1: "Usa <strong>aceite de oliva extra virgen</strong> como tu grasa principal para cocinar",
    tip_2: "Sazona con <strong>c\u00farcuma, ajo, jengibre y hierbas</strong> en lugar de sal y mantequilla",
    tip_3: "Al asar, busca un <strong>t\u00e9rmino medio</strong> \u2014 nunca bien cocido o quemado",
    tip_4: "Hervir y asar (no fre\u00edr) preserva mejor el <strong>contenido de omega-3</strong> en mariscos",
    guidelines_title: "Gu\u00eda de Recuperaci\u00f3n",
    plate_title: "El Plato de Recuperaci\u00f3n",
    plate_desc: "Para cada comida durante la recuperaci\u00f3n estricta, busca:",
    plate_veggies: "Verduras Sin Almid\u00f3n",
    plate_protein: "Prote\u00edna Magra",
    plate_protein_sub: "(preferir pescado graso)",
    plate_grains: "Granos Integrales",
    plate_grains_sub: "(quinoa, arroz integral, avena)",
    plate_add: "Agrega: un chorrito de aceite de oliva extra virgen, una peque\u00f1a porci\u00f3n de nueces o semillas.",
    targets_title: "Metas Diarias",
    target_cal: "<strong>Calor\u00edas:</strong> 1,200\u20131,500/d\u00eda (o 500\u20131,000 menos de tu nivel base)",
    target_sodium: "<strong>Sodio:</strong> Menos de 2,300 mg/d\u00eda (idealmente menos de 1,500 mg)",
    target_sugar: "<strong>Az\u00facares a\u00f1adidos:</strong> Lo m\u00e1s cercano a cero posible",
    target_satfat: "<strong>Grasa saturada:</strong> Menos del 7% de las calor\u00edas totales",
    target_fiber: "<strong>Fibra:</strong> 25\u201335 gramos/d\u00eda",
    target_omega: "<strong>Pescado omega-3:</strong> M\u00ednimo 2\u20133 porciones/semana",
    target_water: "<strong>Agua:</strong> 8+ vasos por d\u00eda",
    target_coffee: "<strong>Caf\u00e9:</strong> Hasta 3 tazas/d\u00eda (negro, sin az\u00facar)",
    nutrients_title: "Nutrientes Clave para la Recuperaci\u00f3n del H\u00edgado",
    nutrient_omega_t: "\u00c1cidos Grasos Omega-3",
    nutrient_omega_d: "Reduce la grasa e inflamaci\u00f3n del h\u00edgado. Se encuentra en salm\u00f3n, sardinas, nueces, linaza.",
    nutrient_vite_t: "Vitamina E",
    nutrient_vite_d: "Refuerza la defensa antioxidante del h\u00edgado. Se encuentra en semillas de girasol, almendras, espinacas, aceite de oliva.",
    nutrient_fiber_t: "Fibra",
    nutrient_fiber_d: "Reduce la absorci\u00f3n de az\u00facar, mejora la sensibilidad a la insulina. Se encuentra en avena, legumbres, verduras.",
    nutrient_poly_t: "Polifenoles",
    nutrient_poly_d: "Reducen el estr\u00e9s oxidativo y la inflamaci\u00f3n. Se encuentran en caf\u00e9, t\u00e9 verde, frutos rojos, aceite de oliva.",
    nutrient_choline_t: "Colina",
    nutrient_choline_d: "Ayuda al transporte de grasa fuera del h\u00edgado. Se encuentra en huevos, soya, pollo, quinoa.",
    weight_title: "Metas de P\u00e9rdida de Peso",
    weight_desc: "Seg\u00fan las gu\u00edas m\u00e9dicas de AASLD y EASL:",
    weight_5: "<strong>5% de p\u00e9rdida de peso:</strong> Reduce la grasa en el h\u00edgado",
    weight_7: "<strong>7% de p\u00e9rdida de peso:</strong> Puede resolver la inflamaci\u00f3n del h\u00edgado (esteatohepatitis)",
    weight_10: "<strong>10%+ de p\u00e9rdida de peso:</strong> Puede resultar en regresi\u00f3n de la fibrosis (cicatrizaci\u00f3n)",
    med_title: "Patr\u00f3n Diet\u00e9tico: Mediterr\u00e1neo",
    med_desc: 'La <strong>dieta mediterr\u00e1nea</strong> es el patr\u00f3n diet\u00e9tico recomendado por todas las principales asociaciones de h\u00edgado (AASLD, EASL, AGA). Esto significa:',
    med_1: "Abundantes verduras, frutas, legumbres y granos integrales",
    med_2: "Aceite de oliva como fuente principal de grasa",
    med_3: "Pescado y mariscos 2-3 veces por semana",
    med_4: "Aves y l\u00e1cteos con moderaci\u00f3n",
    med_5: "M\u00ednima carne roja y dulces",
    med_6: "Hierbas y especias para dar sabor en lugar de sal",
    emergency_title: "Se\u00f1ales de Emergencia \u2014 Busca Ayuda M\u00e9dica Inmediatamente",
    emerg_1: "Coloraci\u00f3n amarilla de piel u ojos (ictericia)",
    emerg_2: "Orina marr\u00f3n oscuro o color cola",
    emerg_3: "Dolor abdominal severo que empeora repentinamente",
    emerg_4: "V\u00f3mitos persistentes",
    emerg_5: "Confusi\u00f3n o desorientaci\u00f3n",
    emerg_6: "Hinchaz\u00f3n en piernas o abdomen",
    footer_disclaimer: '<strong>Aviso:</strong> Este sitio proporciona informaci\u00f3n diet\u00e9tica general basada en gu\u00edas m\u00e9dicas publicadas por la AASLD, EASL, Mayo Clinic, NIDDK, American Liver Foundation e investigaciones revisadas por pares. Esto NO es consejo m\u00e9dico. Siempre consulte a su m\u00e9dico.',
    footer_sources: '<strong>Fuentes:</strong> AASLD Practice Guidelines | EASL-EASD-EASO Guidelines | NIDDK | American Liver Foundation | Mayo Clinic | AGA Clinical Practice Update | Literatura revisada por pares (PMC/PubMed)',
    badge_safe: "Seguro",
    badge_limited: "Limitar",
    badge_forbidden: "Evitar",
    no_results_1: "No se encontraron resultados para",
    no_results_2: "En caso de duda, evita el alimento durante la recuperaci\u00f3n y consulta a tu m\u00e9dico.",
    lang_btn: "EN",
    lang_title: "Switch to English",
  }
};

// ===== FOOD DATABASE (Bilingual) =====
// Each food: { name, name_es, category, detail, detail_es, group, tags }
const foods = [
  // ===== SAFE: Vegetables =====
  { name: "Spinach", name_es: "Espinacas", category: "safe", group: "vegetables", detail: "Specifically shown to lower NAFLD risk", detail_es: "Demostrado espec\u00edficamente que reduce el riesgo de EHGNA", tags: ["vegetable", "leafy green", "salad", "verdura", "espinaca", "ensalada"] },
  { name: "Kale", name_es: "Col Rizada (Kale)", category: "safe", group: "vegetables", detail: "Rich in antioxidants and fiber", detail_es: "Rica en antioxidantes y fibra", tags: ["vegetable", "leafy green", "verdura"] },
  { name: "Broccoli", name_es: "Br\u00f3coli", category: "safe", group: "vegetables", detail: "Sulforaphane reduces oxidative stress", detail_es: "El sulforafano reduce el estr\u00e9s oxidativo", tags: ["vegetable", "cruciferous", "verdura"] },
  { name: "Cauliflower", name_es: "Coliflor", category: "safe", group: "vegetables", detail: "Low-calorie cruciferous vegetable", detail_es: "Verdura cruc\u00edfera baja en calor\u00edas", tags: ["vegetable", "cruciferous", "verdura"] },
  { name: "Brussels Sprouts", name_es: "Coles de Bruselas", category: "safe", group: "vegetables", detail: "High in fiber and vitamin C", detail_es: "Alto en fibra y vitamina C", tags: ["vegetable", "cruciferous", "verdura"] },
  { name: "Cabbage", name_es: "Repollo", category: "safe", group: "vegetables", detail: "Anti-inflammatory cruciferous vegetable", detail_es: "Verdura cruc\u00edfera antiinflamatoria", tags: ["vegetable", "cruciferous", "verdura", "col"] },
  { name: "Asparagus", name_es: "Esp\u00e1rragos", category: "safe", group: "vegetables", detail: "Natural diuretic, high in folate", detail_es: "Diur\u00e9tico natural, alto en folato", tags: ["vegetable", "verdura"] },
  { name: "Bell Peppers", name_es: "Pimientos", category: "safe", group: "vegetables", detail: "High in vitamin C and antioxidants", detail_es: "Alto en vitamina C y antioxidantes", tags: ["vegetable", "pepper", "verdura", "pimiento", "morron", "chile dulce"] },
  { name: "Zucchini", name_es: "Calabac\u00edn", category: "safe", group: "vegetables", detail: "Low-calorie, versatile vegetable", detail_es: "Bajo en calor\u00edas, verdura vers\u00e1til", tags: ["vegetable", "squash", "verdura"] },
  { name: "Cucumbers", name_es: "Pepinos", category: "safe", group: "vegetables", detail: "Hydrating, very low calorie", detail_es: "Hidratante, muy bajo en calor\u00edas", tags: ["vegetable", "salad", "verdura", "pepino"] },
  { name: "Celery", name_es: "Apio", category: "safe", group: "vegetables", detail: "Anti-inflammatory, high in water", detail_es: "Antiinflamatorio, alto contenido de agua", tags: ["vegetable", "verdura", "apio"] },
  { name: "Tomatoes", name_es: "Tomates", category: "safe", group: "vegetables", detail: "Rich in lycopene antioxidant", detail_es: "Rico en licopeno antioxidante", tags: ["vegetable", "verdura", "tomate", "jitomate"] },
  { name: "Mushrooms", name_es: "Champi\u00f1ones", category: "safe", group: "vegetables", detail: "Low calorie, rich in B vitamins", detail_es: "Bajo en calor\u00edas, rico en vitaminas B", tags: ["vegetable", "fungi", "verdura", "hongo", "seta"] },
  { name: "Green Beans", name_es: "Ejotes / Jud\u00edas Verdes", category: "safe", group: "vegetables", detail: "Good source of fiber and vitamins", detail_es: "Buena fuente de fibra y vitaminas", tags: ["vegetable", "beans", "verdura", "ejote", "habichuela"] },
  { name: "Artichokes", name_es: "Alcachofas", category: "safe", group: "vegetables", detail: "Supports bile production and liver function", detail_es: "Apoya la producci\u00f3n de bilis y funci\u00f3n hep\u00e1tica", tags: ["vegetable", "verdura", "alcachofa"] },
  { name: "Onions", name_es: "Cebollas", category: "safe", group: "vegetables", detail: "Quercetin has anti-inflammatory effects", detail_es: "La quercetina tiene efectos antiinflamatorios", tags: ["vegetable", "allium", "verdura", "cebolla"] },
  { name: "Arugula", name_es: "R\u00facula", category: "safe", group: "vegetables", detail: "Peppery green rich in nitrates", detail_es: "Verde picante rico en nitratos", tags: ["vegetable", "leafy green", "salad", "verdura", "rucula"] },
  { name: "Swiss Chard", name_es: "Acelgas", category: "safe", group: "vegetables", detail: "Rich in magnesium and vitamins", detail_es: "Rica en magnesio y vitaminas", tags: ["vegetable", "leafy green", "verdura", "acelga"] },
  { name: "Romaine Lettuce", name_es: "Lechuga Romana", category: "safe", group: "vegetables", detail: "Good base for salads, low calorie", detail_es: "Buena base para ensaladas, baja en calor\u00edas", tags: ["vegetable", "salad", "lettuce", "verdura", "lechuga"] },
  { name: "Bok Choy", name_es: "Bok Choy (Col China)", category: "safe", group: "vegetables", detail: "Cruciferous vegetable, high in calcium", detail_es: "Verdura cruc\u00edfera, alta en calcio", tags: ["vegetable", "cruciferous", "verdura"] },
  { name: "Collard Greens", name_es: "Col Berza", category: "safe", group: "vegetables", detail: "Dark leafy green, high in vitamins", detail_es: "Verde oscuro de hoja, alto en vitaminas", tags: ["vegetable", "leafy green", "verdura"] },
  { name: "Eggplant", name_es: "Berenjena", category: "safe", group: "vegetables", detail: "Low calorie, high in fiber and antioxidants", detail_es: "Baja en calor\u00edas, alta en fibra y antioxidantes", tags: ["vegetable", "verdura", "berenjena"] },
  { name: "Radishes", name_es: "R\u00e1banos", category: "safe", group: "vegetables", detail: "Low calorie, aids digestion", detail_es: "Bajo en calor\u00edas, ayuda a la digesti\u00f3n", tags: ["vegetable", "verdura", "rabano"] },
  { name: "Turnips", name_es: "Nabos", category: "safe", group: "vegetables", detail: "Low-carb root vegetable, good fiber source", detail_es: "Ra\u00edz baja en carbohidratos, buena fuente de fibra", tags: ["vegetable", "root", "verdura", "nabo"] },
  { name: "Leeks", name_es: "Puerros", category: "safe", group: "vegetables", detail: "Allium vegetable, prebiotic fiber", detail_es: "Verdura del g\u00e9nero allium, fibra prebi\u00f3tica", tags: ["vegetable", "allium", "verdura", "puerro"] },

  // ===== SAFE: Fruits =====
  { name: "Blueberries", name_es: "Ar\u00e1ndanos Azules", category: "safe", group: "fruits", detail: "Top choice: high anthocyanins, powerful antioxidant", detail_es: "Mejor opci\u00f3n: altas antocianinas, potente antioxidante", tags: ["fruit", "berry", "fruta", "arandano", "mora azul"] },
  { name: "Strawberries", name_es: "Fresas", category: "safe", group: "fruits", detail: "High antioxidants, low sugar", detail_es: "Altos antioxidantes, bajo en az\u00facar", tags: ["fruit", "berry", "fruta", "fresa", "frutilla"] },
  { name: "Raspberries", name_es: "Frambuesas", category: "safe", group: "fruits", detail: "Very high in fiber, low sugar", detail_es: "Muy alta en fibra, baja en az\u00facar", tags: ["fruit", "berry", "fruta", "frambuesa"] },
  { name: "Blackberries", name_es: "Moras", category: "safe", group: "fruits", detail: "Rich in antioxidants and fiber", detail_es: "Rica en antioxidantes y fibra", tags: ["fruit", "berry", "fruta", "mora", "zarzamora"] },
  { name: "Avocado", name_es: "Aguacate", category: "safe", group: "fruits", detail: "Monounsaturated fats and glutathione \u2014 highly recommended", detail_es: "Grasas monoinsaturadas y glutati\u00f3n \u2014 altamente recomendado", tags: ["fruit", "healthy fat", "fruta", "aguacate", "palta"] },
  { name: "Lemons", name_es: "Limones", category: "safe", group: "fruits", detail: "Vitamin C, great for flavoring water", detail_es: "Vitamina C, excelente para dar sabor al agua", tags: ["fruit", "citrus", "fruta", "limon"] },
  { name: "Limes", name_es: "Limas", category: "safe", group: "fruits", detail: "Vitamin C, great for flavoring food and water", detail_es: "Vitamina C, excelente para dar sabor", tags: ["fruit", "citrus", "fruta", "lima", "limon verde"] },
  { name: "Kiwi", name_es: "Kiwi", category: "safe", group: "fruits", detail: "Low sugar, high in vitamin C", detail_es: "Bajo en az\u00facar, alto en vitamina C", tags: ["fruit", "fruta"] },
  { name: "Peaches", name_es: "Duraznos", category: "safe", group: "fruits", detail: "Low sugar fruit, good fiber", detail_es: "Fruta baja en az\u00facar, buena fibra", tags: ["fruit", "fruta", "durazno", "melocoton"] },
  { name: "Watermelon", name_es: "Sand\u00eda", category: "safe", group: "fruits", detail: "Hydrating, low calorie (small portions)", detail_es: "Hidratante, baja en calor\u00edas (porciones peque\u00f1as)", tags: ["fruit", "melon", "fruta", "sandia"] },
  { name: "Cantaloupe", name_es: "Mel\u00f3n", category: "safe", group: "fruits", detail: "Good source of vitamin A and C", detail_es: "Buena fuente de vitamina A y C", tags: ["fruit", "melon", "fruta", "melon"] },
  { name: "Apples", name_es: "Manzanas", category: "safe", group: "fruits", detail: "Good fiber source (pectin). Eat whole, not as juice.", detail_es: "Buena fuente de fibra (pectina). Comer entera, no como jugo.", tags: ["fruit", "fruta", "manzana"] },
  { name: "Pears", name_es: "Peras", category: "safe", group: "fruits", detail: "High in fiber, eat whole fruit only", detail_es: "Alta en fibra, comer solo la fruta entera", tags: ["fruit", "fruta", "pera"] },
  { name: "Plums", name_es: "Ciruelas", category: "safe", group: "fruits", detail: "Low sugar, good antioxidants", detail_es: "Baja en az\u00facar, buenos antioxidantes", tags: ["fruit", "fruta", "ciruela"] },
  { name: "Cherries", name_es: "Cerezas", category: "safe", group: "fruits", detail: "Anti-inflammatory, moderate portions", detail_es: "Antiinflamatorias, porciones moderadas", tags: ["fruit", "fruta", "cereza"] },

  // ===== SAFE: Proteins =====
  { name: "Salmon", name_es: "Salm\u00f3n", category: "safe", group: "proteins", detail: "Top choice: high omega-3, reduces liver inflammation directly", detail_es: "Mejor opci\u00f3n: alto omega-3, reduce la inflamaci\u00f3n hep\u00e1tica directamente", tags: ["protein", "fish", "seafood", "omega-3", "proteina", "pescado", "salmon"] },
  { name: "Sardines", name_es: "Sardinas", category: "safe", group: "proteins", detail: "Excellent omega-3 source, low mercury", detail_es: "Excelente fuente de omega-3, bajo en mercurio", tags: ["protein", "fish", "seafood", "omega-3", "proteina", "pescado"] },
  { name: "Mackerel", name_es: "Caballa / Macarela", category: "safe", group: "proteins", detail: "Rich in omega-3 fatty acids", detail_es: "Rica en \u00e1cidos grasos omega-3", tags: ["protein", "fish", "seafood", "omega-3", "proteina", "pescado"] },
  { name: "Herring", name_es: "Arenque", category: "safe", group: "proteins", detail: "High omega-3, anti-inflammatory", detail_es: "Alto omega-3, antiinflamatorio", tags: ["protein", "fish", "seafood", "omega-3", "proteina", "pescado"] },
  { name: "Trout", name_es: "Trucha", category: "safe", group: "proteins", detail: "Lean fish high in omega-3", detail_es: "Pescado magro alto en omega-3", tags: ["protein", "fish", "seafood", "omega-3", "proteina", "pescado"] },
  { name: "Tuna", name_es: "At\u00fan", category: "safe", group: "proteins", detail: "Good omega-3 source (limit due to mercury)", detail_es: "Buena fuente de omega-3 (limitar por mercurio)", tags: ["protein", "fish", "seafood", "omega-3", "proteina", "pescado", "atun"] },
  { name: "Cod", name_es: "Bacalao", category: "safe", group: "proteins", detail: "Very lean white fish, low calorie", detail_es: "Pescado blanco muy magro, bajo en calor\u00edas", tags: ["protein", "fish", "seafood", "proteina", "pescado"] },
  { name: "Tilapia", name_es: "Tilapia", category: "safe", group: "proteins", detail: "Lean white fish, good protein", detail_es: "Pescado blanco magro, buena prote\u00edna", tags: ["protein", "fish", "seafood", "proteina", "pescado"] },
  { name: "Shrimp", name_es: "Camarones", category: "safe", group: "proteins", detail: "Low calorie, lean protein (not fried)", detail_es: "Bajo en calor\u00edas, prote\u00edna magra (no frito)", tags: ["protein", "seafood", "shellfish", "proteina", "camaron", "gamba"] },
  { name: "Skinless Chicken Breast", name_es: "Pechuga de Pollo sin Piel", category: "safe", group: "proteins", detail: "Lean protein, low saturated fat", detail_es: "Prote\u00edna magra, baja en grasa saturada", tags: ["protein", "poultry", "chicken", "proteina", "pollo"] },
  { name: "Skinless Turkey Breast", name_es: "Pechuga de Pavo sin Piel", category: "safe", group: "proteins", detail: "Very lean protein source", detail_es: "Fuente de prote\u00edna muy magra", tags: ["protein", "poultry", "turkey", "proteina", "pavo", "guajolote"] },
  { name: "Lentils", name_es: "Lentejas", category: "safe", group: "proteins", detail: "High protein and fiber, plant-based", detail_es: "Alta prote\u00edna y fibra, origen vegetal", tags: ["protein", "legume", "beans", "proteina", "lenteja", "legumbre"] },
  { name: "Chickpeas", name_es: "Garbanzos", category: "safe", group: "proteins", detail: "Good protein, high fiber", detail_es: "Buena prote\u00edna, alta fibra", tags: ["protein", "legume", "beans", "garbanzo", "hummus", "proteina", "legumbre"] },
  { name: "Black Beans", name_es: "Frijoles Negros", category: "safe", group: "proteins", detail: "Plant protein with high antioxidants", detail_es: "Prote\u00edna vegetal con altos antioxidantes", tags: ["protein", "legume", "beans", "proteina", "frijol", "legumbre"] },
  { name: "Kidney Beans", name_es: "Frijoles Rojos", category: "safe", group: "proteins", detail: "High in fiber and plant protein", detail_es: "Alto en fibra y prote\u00edna vegetal", tags: ["protein", "legume", "beans", "proteina", "frijol", "legumbre"] },
  { name: "Navy Beans", name_es: "Alubias Blancas", category: "safe", group: "proteins", detail: "High fiber, good plant protein", detail_es: "Alta fibra, buena prote\u00edna vegetal", tags: ["protein", "legume", "beans", "proteina", "frijol", "legumbre"] },
  { name: "Split Peas", name_es: "Ch\u00edcharos Partidos", category: "safe", group: "proteins", detail: "High protein legume, great in soups", detail_es: "Legumbre alta en prote\u00edna, excelente en sopas", tags: ["protein", "legume", "proteina", "chicharo", "legumbre"] },
  { name: "Tofu", name_es: "Tofu", category: "safe", group: "proteins", detail: "Excellent plant-based protein", detail_es: "Excelente prote\u00edna de origen vegetal", tags: ["protein", "soy", "plant", "vegan", "proteina", "soya"] },
  { name: "Tempeh", name_es: "Tempeh", category: "safe", group: "proteins", detail: "Fermented soy, good for gut and liver", detail_es: "Soya fermentada, buena para intestino e h\u00edgado", tags: ["protein", "soy", "plant", "vegan", "fermented", "proteina", "soya"] },

  // ===== SAFE: Grains =====
  { name: "Steel-Cut Oats", name_es: "Avena Cortada (Steel-Cut)", category: "safe", group: "grains", detail: "Contains ergothioneine antioxidant, improves lipid profiles", detail_es: "Contiene ergotioneina antioxidante, mejora perfiles lip\u00eddicos", tags: ["grain", "oatmeal", "breakfast", "oats", "grano", "avena", "desayuno"] },
  { name: "Rolled Oats (Plain)", name_es: "Avena en Hojuelas (Natural)", category: "safe", group: "grains", detail: "Good fiber source. Must be plain, no added sugar.", detail_es: "Buena fuente de fibra. Debe ser natural, sin az\u00facar a\u00f1adida.", tags: ["grain", "oatmeal", "breakfast", "oats", "grano", "avena"] },
  { name: "Quinoa", name_es: "Quinoa", category: "safe", group: "grains", detail: "Clinically shown to improve liver measures in NAFLD patients", detail_es: "Cl\u00ednicamente demostrado que mejora indicadores hep\u00e1ticos en EHGNA", tags: ["grain", "seed", "gluten-free", "grano", "quinoa"] },
  { name: "Brown Rice", name_es: "Arroz Integral", category: "safe", group: "grains", detail: "Whole grain, moderate portions", detail_es: "Grano integral, porciones moderadas", tags: ["grain", "rice", "grano", "arroz"] },
  { name: "Wild Rice", name_es: "Arroz Salvaje", category: "safe", group: "grains", detail: "High in protein for a grain", detail_es: "Alto en prote\u00edna para un grano", tags: ["grain", "rice", "grano", "arroz"] },
  { name: "Barley", name_es: "Cebada", category: "safe", group: "grains", detail: "Excellent source of soluble fiber", detail_es: "Excelente fuente de fibra soluble", tags: ["grain", "grano", "cebada"] },
  { name: "Bulgur", name_es: "Bulgur (Trigo Partido)", category: "safe", group: "grains", detail: "High fiber cracked wheat", detail_es: "Trigo partido alto en fibra", tags: ["grain", "wheat", "grano", "trigo"] },
  { name: "Buckwheat", name_es: "Trigo Sarraceno", category: "safe", group: "grains", detail: "Gluten-free, high in fiber", detail_es: "Sin gluten, alto en fibra", tags: ["grain", "gluten-free", "grano"] },
  { name: "Millet", name_es: "Mijo", category: "safe", group: "grains", detail: "Alkaline grain, easy to digest", detail_es: "Grano alcalino, f\u00e1cil de digerir", tags: ["grain", "gluten-free", "grano", "mijo"] },

  // ===== SAFE: Fats =====
  { name: "Extra Virgin Olive Oil", name_es: "Aceite de Oliva Extra Virgen", category: "safe", group: "fats", detail: "Centerpiece of the diet: up to 4 tbsp/day. Reduces liver fat.", detail_es: "Pieza central de la dieta: hasta 4 cdas/d\u00eda. Reduce la grasa hep\u00e1tica.", tags: ["fat", "oil", "cooking", "olive oil", "evoo", "grasa", "aceite"] },
  { name: "Walnuts", name_es: "Nueces", category: "safe", group: "fats", detail: "Omega-3 (ALA) and polyphenols, anti-inflammatory", detail_es: "Omega-3 (ALA) y polifenoles, antiinflamatorio", tags: ["fat", "nut", "snack", "omega-3", "nuez", "fruto seco"] },
  { name: "Almonds", name_es: "Almendras", category: "safe", group: "fats", detail: "Vitamin E and monounsaturated fats", detail_es: "Vitamina E y grasas monoinsaturadas", tags: ["fat", "nut", "snack", "almendra", "fruto seco"] },
  { name: "Flaxseeds", name_es: "Semillas de Linaza", category: "safe", group: "fats", detail: "Plant-based omega-3, high fiber", detail_es: "Omega-3 de origen vegetal, alta fibra", tags: ["fat", "seed", "omega-3", "semilla", "linaza"] },
  { name: "Chia Seeds", name_es: "Semillas de Ch\u00eda", category: "safe", group: "fats", detail: "Omega-3 and excellent fiber source", detail_es: "Omega-3 y excelente fuente de fibra", tags: ["fat", "seed", "omega-3", "semilla", "chia"] },
  { name: "Hemp Seeds", name_es: "Semillas de C\u00e1\u00f1amo", category: "safe", group: "fats", detail: "Complete plant protein with omega-3", detail_es: "Prote\u00edna vegetal completa con omega-3", tags: ["fat", "seed", "omega-3", "semilla"] },
  { name: "Sunflower Seeds", name_es: "Semillas de Girasol", category: "safe", group: "fats", detail: "Rich in vitamin E", detail_es: "Rica en vitamina E", tags: ["fat", "seed", "snack", "semilla", "girasol", "pepita"] },
  { name: "Pistachios", name_es: "Pistachos", category: "safe", group: "fats", detail: "Good fats, protein, and fiber", detail_es: "Buenas grasas, prote\u00edna y fibra", tags: ["fat", "nut", "snack", "pistacho", "fruto seco"] },
  { name: "Pecans", name_es: "Nueces Pecanas", category: "safe", group: "fats", detail: "Monounsaturated fats, antioxidants", detail_es: "Grasas monoinsaturadas, antioxidantes", tags: ["fat", "nut", "snack", "nuez", "fruto seco"] },
  { name: "Olives", name_es: "Aceitunas", category: "safe", group: "fats", detail: "Monounsaturated fats and polyphenols", detail_es: "Grasas monoinsaturadas y polifenoles", tags: ["fat", "snack", "aceituna", "oliva"] },

  // ===== SAFE: Spices =====
  { name: "Turmeric", name_es: "C\u00farcuma", category: "safe", group: "spices", detail: "Clinical trials: reduces ALT, AST, LDL, and inflammation. Add black pepper.", detail_es: "Ensayos cl\u00ednicos: reduce ALT, AST, LDL e inflamaci\u00f3n. A\u00f1adir pimienta negra.", tags: ["spice", "herb", "curcumin", "especia", "curcuma"] },
  { name: "Garlic", name_es: "Ajo", category: "safe", group: "spices", detail: "51% of study participants showed improved liver fat severity", detail_es: "51% de participantes mostraron mejor\u00eda en la gravedad de grasa hep\u00e1tica", tags: ["spice", "herb", "allium", "especia", "ajo"] },
  { name: "Ginger", name_es: "Jengibre", category: "safe", group: "spices", detail: "Reduces CRP (inflammatory marker), ALT, and cholesterol", detail_es: "Reduce PCR (marcador inflamatorio), ALT y colesterol", tags: ["spice", "herb", "root", "especia", "jengibre"] },
  { name: "Cinnamon", name_es: "Canela", category: "safe", group: "spices", detail: "Anti-inflammatory, helps blood sugar control", detail_es: "Antiinflamatoria, ayuda al control de az\u00facar en sangre", tags: ["spice", "especia", "canela"] },
  { name: "Oregano", name_es: "Or\u00e9gano", category: "safe", group: "spices", detail: "High in antioxidants", detail_es: "Alto en antioxidantes", tags: ["spice", "herb", "especia", "oregano"] },
  { name: "Basil", name_es: "Albahaca", category: "safe", group: "spices", detail: "Anti-inflammatory properties", detail_es: "Propiedades antiinflamatorias", tags: ["spice", "herb", "especia", "albahaca"] },
  { name: "Rosemary", name_es: "Romero", category: "safe", group: "spices", detail: "Antioxidant and anti-inflammatory", detail_es: "Antioxidante y antiinflamatorio", tags: ["spice", "herb", "especia", "romero"] },
  { name: "Thyme", name_es: "Tomillo", category: "safe", group: "spices", detail: "Antimicrobial and anti-inflammatory", detail_es: "Antimicrobiano y antiinflamatorio", tags: ["spice", "herb", "especia", "tomillo"] },
  { name: "Black Pepper", name_es: "Pimienta Negra", category: "safe", group: "spices", detail: "Enhances curcumin absorption from turmeric", detail_es: "Mejora la absorci\u00f3n de curcumina de la c\u00farcuma", tags: ["spice", "especia", "pimienta"] },
  { name: "Cumin", name_es: "Comino", category: "safe", group: "spices", detail: "Anti-inflammatory spice, aids digestion", detail_es: "Especia antiinflamatoria, ayuda a la digesti\u00f3n", tags: ["spice", "especia", "comino"] },
  { name: "Parsley", name_es: "Perejil", category: "safe", group: "spices", detail: "Rich in vitamins A, C, and K", detail_es: "Rico en vitaminas A, C y K", tags: ["herb", "especia", "perejil"] },
  { name: "Cilantro", name_es: "Cilantro", category: "safe", group: "spices", detail: "May help with heavy metal detox", detail_es: "Puede ayudar con la desintoxicaci\u00f3n de metales pesados", tags: ["herb", "coriander", "especia", "cilantro"] },
  { name: "Dill", name_es: "Eneldo", category: "safe", group: "spices", detail: "Anti-inflammatory herb", detail_es: "Hierba antiinflamatoria", tags: ["herb", "especia", "eneldo"] },
  { name: "Mint", name_es: "Menta", category: "safe", group: "spices", detail: "Aids digestion, anti-inflammatory", detail_es: "Ayuda a la digesti\u00f3n, antiinflamatoria", tags: ["herb", "peppermint", "especia", "menta", "hierbabuena"] },

  // ===== SAFE: Dairy =====
  { name: "Plain Low-Fat Yogurt", name_es: "Yogur Natural Bajo en Grasa", category: "safe", group: "dairy", detail: "Unsweetened, 2-3 servings daily. Probiotics help gut-liver axis.", detail_es: "Sin az\u00facar, 2-3 porciones diarias. Los probi\u00f3ticos ayudan al eje intestino-h\u00edgado.", tags: ["dairy", "yogurt", "probiotic", "lacteo", "yogur"] },
  { name: "Low-Fat Cottage Cheese", name_es: "Requesón Bajo en Grasa", category: "safe", group: "dairy", detail: "Good protein source, low fat", detail_es: "Buena fuente de prote\u00edna, bajo en grasa", tags: ["dairy", "cheese", "lacteo", "queso"] },
  { name: "Skim Milk", name_es: "Leche Descremada", category: "safe", group: "dairy", detail: "Low-fat dairy, in moderation", detail_es: "L\u00e1cteo bajo en grasa, con moderaci\u00f3n", tags: ["dairy", "milk", "lacteo", "leche"] },
  { name: "Plain Greek Yogurt (Low-Fat)", name_es: "Yogur Griego Natural (Bajo en Grasa)", category: "safe", group: "dairy", detail: "High protein, probiotic. Must be plain unsweetened.", detail_es: "Alta prote\u00edna, probi\u00f3tico. Debe ser natural sin az\u00facar.", tags: ["dairy", "yogurt", "probiotic", "lacteo", "yogur", "griego"] },

  // ===== SAFE: Beverages =====
  { name: "Water", name_es: "Agua", category: "safe", group: "bev-safe", detail: "The best choice. 8+ glasses/day. Essential for liver function.", detail_es: "La mejor opci\u00f3n. 8+ vasos/d\u00eda. Esencial para la funci\u00f3n hep\u00e1tica.", tags: ["beverage", "drink", "bebida", "agua"] },
  { name: "Black Coffee (Unsweetened)", name_es: "Caf\u00e9 Negro (Sin Az\u00facar)", category: "safe", group: "bev-safe", detail: "Up to 3 cups/day. Polyphenols slow fibrosis and reduce NAFLD risk.", detail_es: "Hasta 3 tazas/d\u00eda. Los polifenoles frenan la fibrosis y reducen riesgo de EHGNA.", tags: ["beverage", "drink", "coffee", "bebida", "cafe"] },
  { name: "Green Tea (Unsweetened)", name_es: "T\u00e9 Verde (Sin Az\u00facar)", category: "safe", group: "bev-safe", detail: "2-4 cups/day. Catechins reduce liver fat and inflammation.", detail_es: "2-4 tazas/d\u00eda. Las catequinas reducen grasa e inflamaci\u00f3n hep\u00e1tica.", tags: ["beverage", "drink", "tea", "bebida", "te"] },
  { name: "Herbal Tea (Unsweetened)", name_es: "T\u00e9 de Hierbas (Sin Az\u00facar)", category: "safe", group: "bev-safe", detail: "Chamomile, peppermint, ginger, dandelion tea", detail_es: "Manzanilla, menta, jengibre, t\u00e9 de diente de le\u00f3n", tags: ["beverage", "drink", "tea", "bebida", "te", "infusion", "manzanilla"] },
  { name: "Lemon Water", name_es: "Agua con Lim\u00f3n", category: "safe", group: "bev-safe", detail: "Vitamin C, aids hydration, great flavor alternative", detail_es: "Vitamina C, ayuda a la hidrataci\u00f3n, excelente alternativa de sabor", tags: ["beverage", "drink", "water", "bebida", "agua", "limon"] },

  // ===== SAFE: Cooking Methods =====
  { name: "Steaming", name_es: "Al Vapor", category: "safe", group: "cook-safe", detail: "Best cooking method: preserves nutrients, no added fat", detail_es: "Mejor m\u00e9todo: preserva nutrientes, sin grasa a\u00f1adida", tags: ["cooking method", "metodo de coccion"] },
  { name: "Boiling / Poaching", name_es: "Hervir / Escalfar", category: "safe", group: "cook-safe", detail: "Gentle, no added fat. Excellent for fish, chicken, eggs.", detail_es: "Suave, sin grasa a\u00f1adida. Excelente para pescado, pollo, huevos.", tags: ["cooking method", "metodo de coccion"] },
  { name: "Baking", name_es: "Hornear", category: "safe", group: "cook-safe", detail: "Use parchment paper instead of greasing pans", detail_es: "Usar papel para hornear en lugar de engrasar moldes", tags: ["cooking method", "metodo de coccion", "horno"] },
  { name: "Grilling (Light)", name_es: "Asar a la Parrilla (Ligero)", category: "safe", group: "cook-safe", detail: "Aim for medium doneness \u2014 avoid charring", detail_es: "Buscar t\u00e9rmino medio \u2014 evitar quemar", tags: ["cooking method", "metodo de coccion", "parrilla", "asado"] },
  { name: "Roasting", name_es: "Rostizar", category: "safe", group: "cook-safe", detail: "At moderate temperatures, good for vegetables", detail_es: "A temperaturas moderadas, bueno para verduras", tags: ["cooking method", "metodo de coccion"] },
  { name: "Slow Cooking / Stewing", name_es: "Cocci\u00f3n Lenta / Estofar", category: "safe", group: "cook-safe", detail: "Gentle cooking, herbs and spices infuse well", detail_es: "Cocci\u00f3n suave, hierbas y especias se infusionan bien", tags: ["cooking method", "metodo de coccion", "olla", "estofado"] },
  { name: "Air Frying", name_es: "Freidora de Aire", category: "safe", group: "cook-safe", detail: "Uses minimal or no oil \u2014 acceptable alternative", detail_es: "Usa m\u00ednimo o nada de aceite \u2014 alternativa aceptable", tags: ["cooking method", "metodo de coccion", "freidora"] },
  { name: "Saut\u00e9ing with Olive Oil", name_es: "Saltear con Aceite de Oliva", category: "safe", group: "cook-safe", detail: "Small amounts of EVOO at moderate temperatures", detail_es: "Peque\u00f1as cantidades de AOVE a temperaturas moderadas", tags: ["cooking method", "metodo de coccion", "saltear"] },

  // ===== LIMITED =====
  { name: "Eggs", name_es: "Huevos", category: "limited", group: "limited", detail: "4-7 per week. Rich in choline (beneficial) but also cholesterol.", detail_es: "4-7 por semana. Rico en colina (beneficioso) pero tambi\u00e9n colesterol.", tags: ["protein", "breakfast", "proteina", "huevo", "desayuno"] },
  { name: "Potatoes", name_es: "Papas / Patatas", category: "limited", group: "limited", detail: "Rare, small portions only. High glycemic index raises blood sugar.", detail_es: "Rara vez, porciones peque\u00f1as. Alto \u00edndice gluc\u00e9mico eleva az\u00facar en sangre.", tags: ["vegetable", "starch", "carb", "verdura", "papa", "patata"] },
  { name: "Sweet Potatoes", name_es: "Camotes / Batatas", category: "limited", group: "limited", detail: "1-2 servings/week. Higher in carbs but rich in beta-carotene.", detail_es: "1-2 porciones/semana. M\u00e1s carbohidratos pero rico en betacaroteno.", tags: ["vegetable", "starch", "carb", "verdura", "camote", "batata", "boniato"] },
  { name: "Corn", name_es: "Ma\u00edz / Elote", category: "limited", group: "limited", detail: "1-2 servings/week. Starchy vegetable, limit portions.", detail_es: "1-2 porciones/semana. Verdura con almid\u00f3n, limitar porciones.", tags: ["vegetable", "starch", "carb", "verdura", "maiz", "elote", "choclo"] },
  { name: "Peas", name_es: "Ch\u00edcharos / Guisantes", category: "limited", group: "limited", detail: "1-2 servings/week. Good protein but higher in starch.", detail_es: "1-2 porciones/semana. Buena prote\u00edna pero m\u00e1s almid\u00f3n.", tags: ["vegetable", "starch", "legume", "verdura", "chicharo", "guisante", "arveja"] },
  { name: "Bananas", name_es: "Pl\u00e1tanos", category: "limited", group: "limited", detail: "Higher sugar fruit. Prefer berries. Max 1 small banana.", detail_es: "Fruta alta en az\u00facar. Preferir frutos rojos. M\u00e1ximo 1 peque\u00f1o.", tags: ["fruit", "fruta", "platano", "banana", "guineo"] },
  { name: "Mangoes", name_es: "Mangos", category: "limited", group: "limited", detail: "High in natural sugars. Small portions only, occasionally.", detail_es: "Alto en az\u00facares naturales. Solo porciones peque\u00f1as, ocasionalmente.", tags: ["fruit", "tropical", "fruta", "mango"] },
  { name: "Grapes", name_es: "Uvas", category: "limited", group: "limited", detail: "High in fructose. Only a small handful if at all.", detail_es: "Alto en fructosa. Solo un peque\u00f1o pu\u00f1ado si acaso.", tags: ["fruit", "fruta", "uva"] },
  { name: "Pineapple", name_es: "Pi\u00f1a", category: "limited", group: "limited", detail: "High sugar tropical fruit. Very small portions only.", detail_es: "Fruta tropical alta en az\u00facar. Solo porciones muy peque\u00f1as.", tags: ["fruit", "tropical", "fruta", "pina", "anana"] },
  { name: "Oranges", name_es: "Naranjas", category: "limited", group: "limited", detail: "Moderate sugar. 1 per day max, whole fruit only (not juice).", detail_es: "Az\u00facar moderado. M\u00e1ximo 1 por d\u00eda, solo fruta entera (no jugo).", tags: ["fruit", "citrus", "fruta", "naranja"] },
  { name: "Grapefruit", name_es: "Toronja / Pomelo", category: "limited", group: "limited", detail: "Good fruit but check drug interactions with your medications.", detail_es: "Buena fruta pero verificar interacciones con tus medicamentos.", tags: ["fruit", "citrus", "fruta", "toronja", "pomelo"] },
  { name: "Dried Fruit", name_es: "Fruta Deshidratada", category: "limited", group: "limited", detail: "1-2 tablespoons max. Concentrated sugars (raisins, dates, etc.).", detail_es: "1-2 cucharadas m\u00e1x. Az\u00facares concentrados (pasas, d\u00e1tiles, etc.).", tags: ["fruit", "snack", "raisins", "dates", "fruta", "pasa", "datil"] },
  { name: "Whole Wheat Bread", name_es: "Pan Integral", category: "limited", group: "limited", detail: "1-2 slices/day max. Still a processed grain product.", detail_es: "1-2 rebanadas/d\u00eda m\u00e1x. Sigue siendo un producto de grano procesado.", tags: ["grain", "bread", "carb", "pan", "grano"] },
  { name: "Whole Wheat Pasta", name_es: "Pasta Integral", category: "limited", group: "limited", detail: "Small portions (\u00bd cup cooked). Prefer quinoa or brown rice.", detail_es: "Porciones peque\u00f1as (\u00bd taza cocida). Preferir quinoa o arroz integral.", tags: ["grain", "pasta", "carb", "noodles", "grano", "fideos"] },
  { name: "Natural Nut Butters", name_es: "Mantequillas de Nuez Naturales", category: "limited", group: "limited", detail: "1-2 tbsp/day. Calorie-dense. No added sugar varieties only.", detail_es: "1-2 cdas/d\u00eda. Alto en calor\u00edas. Solo variedades sin az\u00facar a\u00f1adida.", tags: ["fat", "nut", "peanut butter", "almond butter", "snack", "mantequilla", "crema de cacahuate", "crema de mani"] },
  { name: "Feta Cheese", name_es: "Queso Feta", category: "limited", group: "limited", detail: "Small amounts in Mediterranean-style dishes only.", detail_es: "Peque\u00f1as cantidades solo en platos estilo mediterr\u00e1neo.", tags: ["dairy", "cheese", "lacteo", "queso"] },
  { name: "Dark Chocolate (70%+)", name_es: "Chocolate Oscuro (70%+)", category: "limited", group: "limited", detail: "Very small amounts (1 small square). Polyphenols are beneficial.", detail_es: "Cantidades muy peque\u00f1as (1 cuadrito). Los polifenoles son beneficiosos.", tags: ["snack", "dessert", "chocolate", "cacao"] },
  { name: "Carrots", name_es: "Zanahorias", category: "limited", group: "limited", detail: "Moderate portions. Slightly higher in natural sugars than other veggies.", detail_es: "Porciones moderadas. Ligeramente m\u00e1s az\u00facar natural que otras verduras.", tags: ["vegetable", "root", "verdura", "zanahoria"] },
  { name: "Honey", name_es: "Miel", category: "limited", group: "limited", detail: "Very sparingly if at all (1 tsp max). Still a high-fructose sweetener.", detail_es: "Muy poca si acaso (1 cdta m\u00e1x). Sigue siendo endulzante alto en fructosa.", tags: ["sweetener", "sugar", "endulzante", "miel"] },
  { name: "Unsweetened Plant Milk", name_es: "Leche Vegetal Sin Az\u00facar", category: "limited", group: "limited", detail: "Almond, oat, soy milk \u2014 unsweetened only. Check labels.", detail_es: "Leche de almendra, avena, soya \u2014 solo sin az\u00facar. Revisar etiquetas.", tags: ["beverage", "dairy alternative", "milk", "almond milk", "oat milk", "soy milk", "bebida", "leche", "almendra", "avena", "soya"] },

  // ===== FORBIDDEN: Sugars =====
  { name: "High Fructose Corn Syrup", name_es: "Jarabe de Ma\u00edz de Alta Fructosa", category: "forbidden", group: "forbidden-sugars", detail: "The MOST damaging substance for a fatty liver. Check all labels.", detail_es: "La sustancia M\u00c1S da\u00f1ina para un h\u00edgado graso. Revisar todas las etiquetas.", tags: ["sugar", "sweetener", "hfcs", "azucar", "jarabe"] },
  { name: "Table Sugar (Sucrose)", name_es: "Az\u00facar de Mesa (Sacarosa)", category: "forbidden", group: "forbidden-sugars", detail: "50% fructose \u2014 directly harms liver. Eliminate completely.", detail_es: "50% fructosa \u2014 da\u00f1a directamente el h\u00edgado. Eliminar completamente.", tags: ["sugar", "sweetener", "azucar"] },
  { name: "Candy", name_es: "Dulces / Caramelos", category: "forbidden", group: "forbidden-sugars", detail: "Pure sugar, no nutritional value. All types forbidden.", detail_es: "Az\u00facar pura, sin valor nutricional. Todos los tipos prohibidos.", tags: ["sugar", "sweets", "dessert", "snack", "dulce", "caramelo", "golosina"] },
  { name: "Pastries", name_es: "Pastelitos / Reposter\u00eda", category: "forbidden", group: "forbidden-sugars", detail: "Sugar + refined flour + trans fats \u2014 triple damage to liver", detail_es: "Az\u00facar + harina refinada + grasas trans \u2014 triple da\u00f1o al h\u00edgado", tags: ["sugar", "dessert", "baked goods", "bakery", "pastel", "pan dulce"] },
  { name: "Cakes", name_es: "Pasteles / Tortas", category: "forbidden", group: "forbidden-sugars", detail: "High sugar, refined flour, and unhealthy fats", detail_es: "Alto en az\u00facar, harina refinada y grasas no saludables", tags: ["sugar", "dessert", "baked goods", "pastel", "torta", "bizcocho"] },
  { name: "Cookies", name_es: "Galletas", category: "forbidden", group: "forbidden-sugars", detail: "Sugar, refined flour, and often trans fats", detail_es: "Az\u00facar, harina refinada y frecuentemente grasas trans", tags: ["sugar", "dessert", "baked goods", "snack", "galleta"] },
  { name: "Donuts", name_es: "Donas", category: "forbidden", group: "forbidden-sugars", detail: "Fried dough with sugar \u2014 one of the worst combinations", detail_es: "Masa frita con az\u00facar \u2014 una de las peores combinaciones", tags: ["sugar", "dessert", "fried", "dona", "rosquilla"] },
  { name: "Ice Cream", name_es: "Helado", category: "forbidden", group: "forbidden-sugars", detail: "High sugar and saturated fat. Eliminate completely.", detail_es: "Alto en az\u00facar y grasa saturada. Eliminar completamente.", tags: ["sugar", "dessert", "dairy", "frozen", "helado", "nieve"] },
  { name: "Sugary Cereals", name_es: "Cereales Azucarados", category: "forbidden", group: "forbidden-sugars", detail: "Refined grains loaded with sugar. Use steel-cut oats instead.", detail_es: "Granos refinados cargados de az\u00facar. Usar avena cortada en su lugar.", tags: ["sugar", "breakfast", "cereal", "grain", "cereal", "desayuno"] },
  { name: "Agave Nectar", name_es: "Jarabe de Agave", category: "forbidden", group: "forbidden-sugars", detail: "Even higher in fructose than table sugar despite 'natural' label", detail_es: "A\u00fan m\u00e1s fructosa que el az\u00facar de mesa a pesar de ser 'natural'", tags: ["sugar", "sweetener", "agave", "endulzante"] },
  { name: "Maple Syrup", name_es: "Jarabe de Arce / Maple", category: "forbidden", group: "forbidden-sugars", detail: "High-fructose sweetener. Not safe during recovery.", detail_es: "Endulzante alto en fructosa. No seguro durante la recuperaci\u00f3n.", tags: ["sugar", "sweetener", "maple", "jarabe"] },
  { name: "Jam / Jelly", name_es: "Mermelada / Jalea", category: "forbidden", group: "forbidden-sugars", detail: "Mostly sugar. Eliminate during recovery.", detail_es: "Mayormente az\u00facar. Eliminar durante la recuperaci\u00f3n.", tags: ["sugar", "spread", "breakfast", "mermelada"] },

  // ===== FORBIDDEN: Trans Fats =====
  { name: "Margarine", name_es: "Margarina", category: "forbidden", group: "forbidden-transfats", detail: "Many contain trans fats \u2014 check labels carefully", detail_es: "Muchas contienen grasas trans \u2014 revisar etiquetas cuidadosamente", tags: ["fat", "spread", "trans fat", "grasa", "margarina"] },
  { name: "Non-Dairy Coffee Creamers", name_es: "Cremas para Caf\u00e9 No L\u00e1cteas", category: "forbidden", group: "forbidden-transfats", detail: "Often contain hydrogenated oils (trans fats)", detail_es: "Frecuentemente contienen aceites hidrogenados (grasas trans)", tags: ["dairy", "coffee", "creamer", "trans fat", "crema", "cafe"] },
  { name: "Microwave Popcorn (Butter)", name_es: "Palomitas de Microondas (Mantequilla)", category: "forbidden", group: "forbidden-transfats", detail: "Contains trans fats and artificial butter flavoring", detail_es: "Contiene grasas trans y saborizante artificial de mantequilla", tags: ["snack", "trans fat", "popcorn", "palomita", "cotufas"] },
  { name: "Commercial Baked Goods", name_es: "Productos de Panader\u00eda Comercial", category: "forbidden", group: "forbidden-transfats", detail: "Packaged cakes, cookies, crackers \u2014 usually contain trans fats", detail_es: "Pasteles, galletas, crackers empaquetados \u2014 usualmente contienen grasas trans", tags: ["snack", "baked goods", "trans fat", "crackers", "panaderia", "galleta"] },

  // ===== FORBIDDEN: Fried =====
  { name: "French Fries", name_es: "Papas Fritas", category: "forbidden", group: "forbidden-fried", detail: "Deep-fried starch \u2014 double damage to liver", detail_es: "Almid\u00f3n frito \u2014 doble da\u00f1o al h\u00edgado", tags: ["fried", "fast food", "potato", "chips", "papa frita", "patata frita"] },
  { name: "Fried Chicken", name_es: "Pollo Frito", category: "forbidden", group: "forbidden-fried", detail: "Battered and deep-fried. Have baked/grilled chicken instead.", detail_es: "Empanizado y frito. Comer pollo al horno/asado en su lugar.", tags: ["fried", "fast food", "chicken", "pollo frito"] },
  { name: "Onion Rings", name_es: "Aros de Cebolla Fritos", category: "forbidden", group: "forbidden-fried", detail: "Battered and deep-fried", detail_es: "Empanizados y fritos en aceite", tags: ["fried", "fast food", "frito"] },
  { name: "Fish and Chips", name_es: "Pescado Frito con Papas", category: "forbidden", group: "forbidden-fried", detail: "Battered fried fish negates all omega-3 benefits", detail_es: "Pescado empanizado frito anula todos los beneficios del omega-3", tags: ["fried", "fast food", "fish", "pescado frito"] },
  { name: "Chicken Nuggets", name_es: "Nuggets de Pollo", category: "forbidden", group: "forbidden-fried", detail: "Processed, battered, and fried", detail_es: "Procesados, empanizados y fritos", tags: ["fried", "fast food", "processed", "chicken", "nugget"] },
  { name: "Tempura", name_es: "Tempura", category: "forbidden", group: "forbidden-fried", detail: "Battered and deep-fried", detail_es: "Empanizado y frito en aceite", tags: ["fried", "frito"] },
  { name: "Fast Food (General)", name_es: "Comida R\u00e1pida (General)", category: "forbidden", group: "forbidden-fried", detail: "High in sodium, additives, unhealthy fats. Avoid all fast food.", detail_es: "Alto en sodio, aditivos, grasas no saludables. Evitar toda comida r\u00e1pida.", tags: ["fried", "fast food", "mcdonalds", "burger king", "wendys", "comida rapida"] },

  // ===== FORBIDDEN: Meats =====
  { name: "Bacon", name_es: "Tocino / Bacon", category: "forbidden", group: "forbidden-meats", detail: "Processed, high in saturated fat, sodium, and nitrates", detail_es: "Procesado, alto en grasa saturada, sodio y nitratos", tags: ["meat", "processed", "pork", "breakfast", "carne", "tocino"] },
  { name: "Sausages", name_es: "Salchichas / Embutidos", category: "forbidden", group: "forbidden-meats", detail: "High in nitrates, sodium, and saturated fats", detail_es: "Alto en nitratos, sodio y grasas saturadas", tags: ["meat", "processed", "carne", "salchicha", "embutido", "chorizo"] },
  { name: "Hot Dogs", name_es: "Hot Dogs / Salchichas", category: "forbidden", group: "forbidden-meats", detail: "Heavily processed meat product with preservatives", detail_es: "Producto c\u00e1rnico altamente procesado con conservadores", tags: ["meat", "processed", "fast food", "carne"] },
  { name: "Salami", name_es: "Salami", category: "forbidden", group: "forbidden-meats", detail: "Processed cured meat with preservatives", detail_es: "Carne curada procesada con conservadores", tags: ["meat", "processed", "deli", "carne", "embutido"] },
  { name: "Pepperoni", name_es: "Pepperoni", category: "forbidden", group: "forbidden-meats", detail: "Processed cured meat, high in saturated fat", detail_es: "Carne curada procesada, alta en grasa saturada", tags: ["meat", "processed", "pizza", "carne", "embutido"] },
  { name: "Bologna", name_es: "Mortadela", category: "forbidden", group: "forbidden-meats", detail: "Heavily processed deli meat", detail_es: "Carne de deli altamente procesada", tags: ["meat", "processed", "deli", "carne", "mortadela"] },
  { name: "Deli / Lunch Meats", name_es: "Carnes Fr\u00edas / Fiambres", category: "forbidden", group: "forbidden-meats", detail: "Processed with nitrates and excess sodium", detail_es: "Procesados con nitratos y exceso de sodio", tags: ["meat", "processed", "deli", "sandwich", "ham", "carne", "jamon", "fiambre"] },
  { name: "Ham", name_es: "Jam\u00f3n", category: "forbidden", group: "forbidden-meats", detail: "Processed pork, high in sodium", detail_es: "Cerdo procesado, alto en sodio", tags: ["meat", "processed", "pork", "deli", "carne", "jamon"] },
  { name: "Beef", name_es: "Res / Carne de Vaca", category: "forbidden", group: "forbidden-meats", detail: "High in saturated fat, linked to NAFLD progression and insulin resistance", detail_es: "Alta en grasa saturada, vinculada a progresi\u00f3n de EHGNA y resistencia a la insulina", tags: ["meat", "red meat", "steak", "burger", "ground beef", "carne", "res", "vaca", "bistec"] },
  { name: "Pork", name_es: "Cerdo", category: "forbidden", group: "forbidden-meats", detail: "High in saturated fat. Eliminate during recovery.", detail_es: "Alto en grasa saturada. Eliminar durante la recuperaci\u00f3n.", tags: ["meat", "red meat", "pork chops", "ribs", "carne", "cerdo", "puerco", "cochino"] },
  { name: "Lamb", name_es: "Cordero", category: "forbidden", group: "forbidden-meats", detail: "High in saturated fat", detail_es: "Alto en grasa saturada", tags: ["meat", "red meat", "carne", "cordero", "borrego"] },
  { name: "Steak", name_es: "Bistec / Filete", category: "forbidden", group: "forbidden-meats", detail: "Red meat high in saturated fat \u2014 eliminate during recovery", detail_es: "Carne roja alta en grasa saturada \u2014 eliminar durante recuperaci\u00f3n", tags: ["meat", "red meat", "beef", "carne", "bistec", "filete"] },
  { name: "Hamburger / Burger", name_es: "Hamburguesa", category: "forbidden", group: "forbidden-meats", detail: "Red meat + often fried + white bread bun", detail_es: "Carne roja + frecuentemente frita + pan blanco", tags: ["meat", "red meat", "beef", "fast food", "burger", "carne", "hamburguesa"] },
  { name: "Ribs", name_es: "Costillas", category: "forbidden", group: "forbidden-meats", detail: "Very high in saturated fat, often with sugary sauce", detail_es: "Muy alta en grasa saturada, frecuentemente con salsa azucarada", tags: ["meat", "red meat", "pork", "beef", "bbq", "carne", "costilla"] },

  // ===== FORBIDDEN: Refined Carbs =====
  { name: "White Bread", name_es: "Pan Blanco", category: "forbidden", group: "forbidden-refined", detail: "Spikes blood sugar rapidly, promotes liver fat accumulation", detail_es: "Eleva el az\u00facar en sangre r\u00e1pidamente, promueve acumulaci\u00f3n de grasa hep\u00e1tica", tags: ["grain", "carb", "bread", "refined", "pan", "blanco"] },
  { name: "White Rice", name_es: "Arroz Blanco", category: "forbidden", group: "forbidden-refined", detail: "High glycemic \u2014 use brown or wild rice instead", detail_es: "Alto \u00edndice gluc\u00e9mico \u2014 usar arroz integral o salvaje", tags: ["grain", "carb", "rice", "refined", "arroz", "blanco"] },
  { name: "Regular Pasta", name_es: "Pasta Regular", category: "forbidden", group: "forbidden-refined", detail: "Refined white flour. Use whole wheat sparingly if needed.", detail_es: "Harina blanca refinada. Usar integral con moderaci\u00f3n si es necesario.", tags: ["grain", "carb", "pasta", "noodles", "spaghetti", "refined", "fideos", "espagueti"] },
  { name: "Potato Chips", name_es: "Papas Fritas de Bolsa", category: "forbidden", group: "forbidden-refined", detail: "Fried, high sodium, refined carbs", detail_es: "Fritas, alto sodio, carbohidratos refinados", tags: ["snack", "fried", "potato", "chips", "crisps", "papa", "botana"] },
  { name: "Pretzels", name_es: "Pretzels", category: "forbidden", group: "forbidden-refined", detail: "Refined flour, high sodium", detail_es: "Harina refinada, alto sodio", tags: ["snack", "refined", "carb", "botana"] },
  { name: "Crackers (White Flour)", name_es: "Galletas Saladas (Harina Blanca)", category: "forbidden", group: "forbidden-refined", detail: "Refined carbs, often contain trans fats", detail_es: "Carbohidratos refinados, frecuentemente contienen grasas trans", tags: ["snack", "refined", "carb", "galleta", "botana"] },
  { name: "White Flour Tortillas", name_es: "Tortillas de Harina Blanca", category: "forbidden", group: "forbidden-refined", detail: "Refined flour, low nutritional value", detail_es: "Harina refinada, bajo valor nutricional", tags: ["grain", "carb", "bread", "refined", "wraps", "tortilla", "harina"] },
  { name: "Instant Oatmeal (Flavored)", name_es: "Avena Instant\u00e1nea (Saborizada)", category: "forbidden", group: "forbidden-refined", detail: "Contains added sugars \u2014 use plain steel-cut oats instead", detail_es: "Contiene az\u00facares a\u00f1adidos \u2014 usar avena cortada natural", tags: ["grain", "breakfast", "oats", "oatmeal", "sugar", "avena", "desayuno"] },
  { name: "Bagels (White)", name_es: "Bagels (Blancos)", category: "forbidden", group: "forbidden-refined", detail: "Dense refined carbohydrate, very high glycemic", detail_es: "Carbohidrato refinado denso, \u00edndice gluc\u00e9mico muy alto", tags: ["grain", "bread", "breakfast", "refined", "pan"] },
  { name: "Croissants", name_es: "Croissants / Cuernos", category: "forbidden", group: "forbidden-refined", detail: "Refined flour + butter \u2014 high in refined carbs and saturated fat", detail_es: "Harina refinada + mantequilla \u2014 alto en carbohidratos refinados y grasa saturada", tags: ["grain", "bread", "breakfast", "bakery", "pastry", "cuerno", "pan"] },
  { name: "Muffins (Commercial)", name_es: "Muffins / Panqu\u00e9s Comerciales", category: "forbidden", group: "forbidden-refined", detail: "Essentially cake \u2014 sugar, refined flour, and unhealthy fats", detail_es: "Esencialmente pastel \u2014 az\u00facar, harina refinada y grasas no saludables", tags: ["bakery", "breakfast", "dessert", "sugar", "panque", "mantecada"] },
  { name: "Pancakes / Waffles", name_es: "Hotcakes / Waffles", category: "forbidden", group: "forbidden-refined", detail: "Refined flour, usually with sugar/syrup. Avoid during recovery.", detail_es: "Harina refinada, usualmente con az\u00facar/jarabe. Evitar durante recuperaci\u00f3n.", tags: ["breakfast", "refined", "sugar", "pancakes", "waffles", "hotcakes", "desayuno"] },

  // ===== FORBIDDEN: Processed/Packaged =====
  { name: "Frozen Meals / TV Dinners", name_es: "Comidas Congeladas", category: "forbidden", group: "forbidden-processed", detail: "High sodium, preservatives, and unhealthy fats", detail_es: "Alto sodio, conservadores y grasas no saludables", tags: ["processed", "packaged", "frozen", "procesado", "congelado"] },
  { name: "Canned Soups", name_es: "Sopas Enlatadas", category: "forbidden", group: "forbidden-processed", detail: "Extremely high in sodium. Make fresh soups instead.", detail_es: "Extremadamente alto en sodio. Hacer sopas frescas en su lugar.", tags: ["processed", "packaged", "soup", "sopa", "enlatado"] },
  { name: "Frozen Pizza", name_es: "Pizza Congelada", category: "forbidden", group: "forbidden-processed", detail: "Refined dough, excess cheese, sodium, and often processed meats", detail_es: "Masa refinada, exceso de queso, sodio y frecuentemente carnes procesadas", tags: ["processed", "packaged", "pizza", "frozen", "congelado"] },
  { name: "Pizza", name_es: "Pizza", category: "forbidden", group: "forbidden-processed", detail: "Refined dough, excess cheese, high sodium. Harmful during recovery.", detail_es: "Masa refinada, exceso de queso, alto sodio. Da\u00f1ina durante la recuperaci\u00f3n.", tags: ["fast food", "cheese", "bread", "pizza"] },
  { name: "Instant Noodles / Ramen", name_es: "Fideos Instant\u00e1neos / Ramen", category: "forbidden", group: "forbidden-processed", detail: "Fried noodles, extremely high sodium, very low nutrition", detail_es: "Fideos fritos, sodio extremadamente alto, muy baja nutrici\u00f3n", tags: ["processed", "packaged", "noodles", "ramen", "cup noodles", "maruchan", "fideo", "sopa instantanea"] },
  { name: "Canned Fruit in Syrup", name_es: "Fruta Enlatada en Almíbar", category: "forbidden", group: "forbidden-processed", detail: "Added sugar negates fruit benefits completely", detail_es: "El az\u00facar a\u00f1adida anula completamente los beneficios de la fruta", tags: ["processed", "fruit", "sugar", "canned", "enlatado", "almibar"] },
  { name: "Granola Bars (Most)", name_es: "Barras de Granola (La Mayor\u00eda)", category: "forbidden", group: "forbidden-processed", detail: "Usually high in sugar and processed ingredients. Check labels.", detail_es: "Usualmente altas en az\u00facar e ingredientes procesados. Revisar etiquetas.", tags: ["snack", "processed", "sugar", "breakfast", "barra", "granola"] },
  { name: "Ketchup", name_es: "Ketchup / Catsup", category: "forbidden", group: "forbidden-processed", detail: "High in added sugar (high fructose corn syrup in most brands)", detail_es: "Alto en az\u00facar a\u00f1adida (jarabe de ma\u00edz de alta fructosa en la mayor\u00eda)", tags: ["condiment", "sauce", "sugar", "salsa", "catsup"] },
  { name: "BBQ Sauce", name_es: "Salsa BBQ / Barbacoa", category: "forbidden", group: "forbidden-processed", detail: "Very high in sugar \u2014 one of the most sugary condiments", detail_es: "Muy alta en az\u00facar \u2014 uno de los condimentos m\u00e1s azucarados", tags: ["condiment", "sauce", "sugar", "salsa", "barbacoa"] },
  { name: "Mayonnaise", name_es: "Mayonesa", category: "forbidden", group: "forbidden-processed", detail: "High in unhealthy fats and calories", detail_es: "Alta en grasas no saludables y calor\u00edas", tags: ["condiment", "sauce", "fat", "salsa", "mayonesa"] },
  { name: "Cream-Based Sauces", name_es: "Salsas a Base de Crema", category: "forbidden", group: "forbidden-processed", detail: "High saturated fat \u2014 use olive oil based sauces instead", detail_es: "Alta grasa saturada \u2014 usar salsas a base de aceite de oliva", tags: ["condiment", "sauce", "cream", "alfredo", "salsa", "crema"] },

  // ===== FORBIDDEN: Beverages =====
  { name: "Alcohol (All Types)", name_es: "Alcohol (Todos los Tipos)", category: "forbidden", group: "bev-forbidden", detail: "Must be 100% eliminated. Causes direct additional liver damage. Beer, wine, spirits \u2014 all forbidden.", detail_es: "Debe eliminarse al 100%. Causa da\u00f1o hep\u00e1tico adicional directo. Cerveza, vino, licores \u2014 todos prohibidos.", tags: ["beverage", "drink", "alcohol", "beer", "wine", "liquor", "spirits", "vodka", "whiskey", "rum", "tequila", "cocktail", "bebida", "cerveza", "vino", "licor", "ron"] },
  { name: "Beer", name_es: "Cerveza", category: "forbidden", group: "bev-forbidden", detail: "Alcohol causes direct liver damage. Zero tolerance during recovery.", detail_es: "El alcohol causa da\u00f1o hep\u00e1tico directo. Tolerancia cero durante la recuperaci\u00f3n.", tags: ["beverage", "drink", "alcohol", "bebida", "cerveza"] },
  { name: "Wine", name_es: "Vino", category: "forbidden", group: "bev-forbidden", detail: "Despite antioxidants, alcohol damage outweighs all benefits. Eliminate.", detail_es: "A pesar de los antioxidantes, el da\u00f1o del alcohol supera todos los beneficios. Eliminar.", tags: ["beverage", "drink", "alcohol", "bebida", "vino"] },
  { name: "Soda / Soft Drinks", name_es: "Refresco / Gaseosas", category: "forbidden", group: "bev-forbidden", detail: "Fructose is metabolized by the liver directly into fat. Zero tolerance.", detail_es: "La fructosa es metabolizada por el h\u00edgado directamente en grasa. Tolerancia cero.", tags: ["beverage", "drink", "sugar", "coke", "pepsi", "sprite", "fanta", "bebida", "refresco", "gaseosa", "soda"] },
  { name: "Diet Soda", name_es: "Refresco Diet / Light", category: "forbidden", group: "bev-forbidden", detail: "1 can/day increases NAFLD risk by 60%. Disrupts gut bacteria and liver.", detail_es: "1 lata/d\u00eda aumenta el riesgo de EHGNA en 60%. Altera bacterias intestinales e h\u00edgado.", tags: ["beverage", "drink", "artificial sweetener", "diet coke", "bebida", "refresco", "dietetico", "light"] },
  { name: "Fruit Juice (Even 100%)", name_es: "Jugo de Fruta (Incluso 100%)", category: "forbidden", group: "bev-forbidden", detail: "Concentrated fructose without fiber. As bad as soda for your liver.", detail_es: "Fructosa concentrada sin fibra. Tan malo como el refresco para tu h\u00edgado.", tags: ["beverage", "drink", "juice", "orange juice", "apple juice", "bebida", "jugo", "zumo"] },
  { name: "Energy Drinks", name_es: "Bebidas Energ\u00e9ticas", category: "forbidden", group: "bev-forbidden", detail: "High caffeine, sugar, and artificial additives. Very harmful.", detail_es: "Alta cafe\u00edna, az\u00facar y aditivos artificiales. Muy da\u00f1inas.", tags: ["beverage", "drink", "red bull", "monster", "caffeine", "bebida", "energetica"] },
  { name: "Sports Drinks", name_es: "Bebidas Deportivas", category: "forbidden", group: "bev-forbidden", detail: "High in sugar, unnecessary for most people", detail_es: "Altas en az\u00facar, innecesarias para la mayor\u00eda", tags: ["beverage", "drink", "gatorade", "powerade", "bebida", "deportiva"] },
  { name: "Sweetened Coffee Drinks", name_es: "Caf\u00e9 Endulzado / Frappuccinos", category: "forbidden", group: "bev-forbidden", detail: "Frappuccinos, lattes with syrup \u2014 added sugars negate all coffee benefits", detail_es: "Frappuccinos, lattes con jarabe \u2014 az\u00facares a\u00f1adidos anulan todos los beneficios del caf\u00e9", tags: ["beverage", "drink", "coffee", "starbucks", "sugar", "frappuccino", "latte", "bebida", "cafe"] },
  { name: "Milkshakes", name_es: "Malteadas / Batidos", category: "forbidden", group: "bev-forbidden", detail: "Extremely high in sugar, saturated fat, and calories", detail_es: "Extremadamente alto en az\u00facar, grasa saturada y calor\u00edas", tags: ["beverage", "drink", "dessert", "dairy", "sugar", "bebida", "malteada", "batido"] },
  { name: "Smoothie Shop Drinks", name_es: "Smoothies de Tienda", category: "forbidden", group: "bev-forbidden", detail: "Often 60-100g of sugar per drink. Make homemade with whole fruit.", detail_es: "Frecuentemente 60-100g de az\u00facar por bebida. Hacer casero con fruta entera.", tags: ["beverage", "drink", "sugar", "smoothie", "bebida"] },
  { name: "Hot Chocolate", name_es: "Chocolate Caliente", category: "forbidden", group: "bev-forbidden", detail: "High in sugar and often made with whole milk", detail_es: "Alto en az\u00facar y frecuentemente hecho con leche entera", tags: ["beverage", "drink", "chocolate", "sugar", "bebida"] },

  // ===== FORBIDDEN: Cooking Methods =====
  { name: "Deep Frying", name_es: "Fre\u00edr en Abundante Aceite", category: "forbidden", group: "cook-forbidden", detail: "Creates trans fats, adds massive calories, destroys nutrients", detail_es: "Crea grasas trans, a\u00f1ade calor\u00edas masivas, destruye nutrientes", tags: ["cooking method", "metodo de coccion", "freir"] },
  { name: "Pan Frying in Butter", name_es: "Fre\u00edr en Mantequilla", category: "forbidden", group: "cook-forbidden", detail: "Excessive saturated fat \u2014 use olive oil saut\u00e9 instead", detail_es: "Exceso de grasa saturada \u2014 usar salteado con aceite de oliva", tags: ["cooking method", "butter", "metodo de coccion", "mantequilla"] },
  { name: "Charring / Blackening", name_es: "Carbonizar / Quemar", category: "forbidden", group: "cook-forbidden", detail: "Forms harmful HCA and PAH compounds that damage the liver", detail_es: "Forma compuestos HCA y HAP da\u00f1inos que da\u00f1an el h\u00edgado", tags: ["cooking method", "metodo de coccion", "quemar", "carbonizar"] },
  { name: "Battering and Frying", name_es: "Empanizar y Fre\u00edr", category: "forbidden", group: "cook-forbidden", detail: "Refined flour coating + deep frying = double harm", detail_es: "Cobertura de harina refinada + frito = doble da\u00f1o", tags: ["cooking method", "metodo de coccion", "empanizar", "freir"] },
  { name: "Cooking with Coconut / Palm Oil", name_es: "Cocinar con Aceite de Coco / Palma", category: "forbidden", group: "cook-forbidden", detail: "Very high in saturated fat \u2014 use olive oil instead", detail_es: "Muy alto en grasa saturada \u2014 usar aceite de oliva en su lugar", tags: ["cooking method", "metodo de coccion", "aceite de coco"] },

  // ===== FORBIDDEN: Other =====
  { name: "Butter", name_es: "Mantequilla", category: "forbidden", group: "forbidden-processed", detail: "High in saturated fat. Use extra virgin olive oil instead.", detail_es: "Alta en grasa saturada. Usar aceite de oliva extra virgen en su lugar.", tags: ["fat", "dairy", "cooking", "spread", "grasa", "mantequilla"] },
  { name: "Cream Cheese", name_es: "Queso Crema", category: "forbidden", group: "forbidden-processed", detail: "High in saturated fat. Use low-fat cottage cheese instead.", detail_es: "Alto en grasa saturada. Usar reques\u00f3n bajo en grasa en su lugar.", tags: ["dairy", "cheese", "spread", "fat", "queso", "crema"] },
  { name: "Full-Fat Cheese", name_es: "Queso Entero / Graso", category: "forbidden", group: "forbidden-processed", detail: "High in saturated fat. Small amounts of feta only.", detail_es: "Alto en grasa saturada. Solo peque\u00f1as cantidades de feta.", tags: ["dairy", "cheese", "cheddar", "mozzarella", "swiss", "parmesan", "queso", "manchego", "oaxaca", "chihuahua"] },
  { name: "Coconut Oil", name_es: "Aceite de Coco", category: "forbidden", group: "forbidden-processed", detail: "Very high in saturated fat \u2014 use olive oil instead", detail_es: "Muy alto en grasa saturada \u2014 usar aceite de oliva en su lugar", tags: ["fat", "oil", "cooking", "grasa", "aceite", "coco"] },
  { name: "Lard", name_es: "Manteca de Cerdo", category: "forbidden", group: "forbidden-processed", detail: "Animal fat, very high in saturated fat", detail_es: "Grasa animal, muy alta en grasa saturada", tags: ["fat", "cooking", "pork", "grasa", "manteca"] },
  { name: "Whipped Cream", name_es: "Crema Batida", category: "forbidden", group: "forbidden-processed", detail: "High in saturated fat and sugar", detail_es: "Alta en grasa saturada y az\u00facar", tags: ["dairy", "dessert", "fat", "sugar", "crema"] },
  { name: "Sour Cream", name_es: "Crema Agria", category: "forbidden", group: "forbidden-processed", detail: "High in saturated fat. Use low-fat yogurt as substitute.", detail_es: "Alta en grasa saturada. Usar yogur bajo en grasa como sustituto.", tags: ["dairy", "condiment", "fat", "crema"] },
];

// ===== RENDER FOOD CARDS INTO GRID SECTIONS =====
function renderFoodCards() {
  const lang = currentLang;
  const gridMap = {
    "vegetables": "grid-safe-vegetables",
    "fruits": "grid-safe-fruits",
    "proteins": "grid-safe-proteins",
    "grains": "grid-safe-grains",
    "fats": "grid-safe-fats",
    "spices": "grid-safe-spices",
    "dairy": "grid-safe-dairy",
    "limited": "grid-limited",
    "forbidden-sugars": "grid-forbidden-sugars",
    "forbidden-transfats": "grid-forbidden-transfats",
    "forbidden-fried": "grid-forbidden-fried",
    "forbidden-meats": "grid-forbidden-meats",
    "forbidden-refined": "grid-forbidden-refined",
    "forbidden-processed": "grid-forbidden-processed",
    "bev-safe": "grid-bev-safe",
    "bev-forbidden": "grid-bev-forbidden",
    "cook-safe": "grid-cook-safe",
    "cook-forbidden": "grid-cook-forbidden",
  };

  // Clear all grids
  Object.values(gridMap).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = "";
  });

  foods.forEach(food => {
    const gridId = gridMap[food.group];
    if (!gridId) return;
    const grid = document.getElementById(gridId);
    if (!grid) return;

    const name = lang === "es" ? food.name_es : food.name;
    const detail = lang === "es" ? food.detail_es : food.detail;

    const card = document.createElement("div");
    card.className = `food-card ${food.category}`;
    card.innerHTML = `<span class="food-name">${name}</span><span class="food-detail">${detail}</span>`;
    grid.appendChild(card);
  });
}

// ===== TRANSLATE UI =====
function applyLanguage() {
  const lang = currentLang;
  const t = ui[lang];

  // Update all data-i18n elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // Update placeholder
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key] !== undefined) {
      el.placeholder = t[key];
    }
  });

  // Update language toggle button
  const langBtn = document.getElementById("lang-toggle");
  langBtn.textContent = t.lang_btn;
  langBtn.title = t.lang_title;

  // Update html lang
  document.documentElement.lang = lang;

  // Update page title
  document.title = lang === "es" ? "Gu\u00eda de Dieta de Recuperaci\u00f3n EHGNA" : "NAFLD Recovery Diet Guide";

  // Render food cards in the correct language
  renderFoodCards();

  // Clear search
  const searchInput = document.getElementById("food-search");
  searchInput.value = "";
  document.getElementById("search-results").classList.remove("active");
}

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.getElementById("food-search");
const searchResults = document.getElementById("search-results");

searchInput.addEventListener("input", function () {
  const query = this.value.trim().toLowerCase();
  const lang = currentLang;
  const t = ui[lang];

  if (query.length < 2) {
    searchResults.classList.remove("active");
    searchResults.innerHTML = "";
    return;
  }

  const results = foods.filter((food) => {
    const name = lang === "es" ? food.name_es : food.name;
    const detail = lang === "es" ? food.detail_es : food.detail;
    const nameMatch = name.toLowerCase().includes(query);
    const tagMatch = food.tags.some((tag) => tag.includes(query));
    const detailMatch = detail.toLowerCase().includes(query);
    // Also search the other language name for bilinguals
    const altName = lang === "es" ? food.name : food.name_es;
    const altMatch = altName.toLowerCase().includes(query);
    return nameMatch || tagMatch || detailMatch || altMatch;
  });

  // Sort: exact name matches first, then starts-with, then contains
  results.sort((a, b) => {
    const aName = (lang === "es" ? a.name_es : a.name).toLowerCase();
    const bName = (lang === "es" ? b.name_es : b.name).toLowerCase();
    const aExact = aName === query;
    const bExact = bName === query;
    const aStarts = aName.startsWith(query);
    const bStarts = bName.startsWith(query);

    if (aExact && !bExact) return -1;
    if (!aExact && bExact) return 1;
    if (aStarts && !bStarts) return -1;
    if (!aStarts && bStarts) return 1;

    const catOrder = { forbidden: 0, limited: 1, safe: 2 };
    return (catOrder[a.category] || 2) - (catOrder[b.category] || 2);
  });

  if (results.length === 0) {
    searchResults.innerHTML = `
      <div class="search-no-results">
        <strong>${t.no_results_1} "${escapeHtml(query)}"</strong>
        ${t.no_results_2}
      </div>
    `;
    searchResults.classList.add("active");
    return;
  }

  searchResults.innerHTML = results
    .slice(0, 15)
    .map((food) => {
      const name = lang === "es" ? food.name_es : food.name;
      const detail = lang === "es" ? food.detail_es : food.detail;
      return `
      <div class="search-result-item">
        <span class="result-badge ${food.category}">${t["badge_" + food.category]}</span>
        <div class="result-info">
          <div class="result-name">${highlightMatch(name, query)}</div>
          <div class="result-detail">${detail}</div>
        </div>
      </div>
    `;
    })
    .join("");

  searchResults.classList.add("active");
});

// Close search results when clicking outside
document.addEventListener("click", function (e) {
  if (!e.target.closest(".search-wrapper")) {
    searchResults.classList.remove("active");
  }
});

searchInput.addEventListener("focus", function () {
  if (this.value.trim().length >= 2 && searchResults.innerHTML) {
    searchResults.classList.add("active");
  }
});

// ===== HELPER FUNCTIONS =====
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function highlightMatch(text, query) {
  const escaped = escapeHtml(text);
  const idx = escaped.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return escaped;
  return (
    escaped.substring(0, idx) +
    "<strong>" +
    escaped.substring(idx, idx + query.length) +
    "</strong>" +
    escaped.substring(idx + query.length)
  );
}

// ===== TAB NAVIGATION =====
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const targetTab = this.dataset.tab;

    tabButtons.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    this.classList.add("active");
    document.getElementById("tab-" + targetTab).classList.add("active");
  });
});

// ===== DISCLAIMER MODAL =====
const modal = document.getElementById("disclaimer-modal");
const acceptBtn = document.getElementById("accept-disclaimer");

if (sessionStorage.getItem("disclaimer-accepted")) {
  modal.classList.add("hidden");
}

acceptBtn.addEventListener("click", function () {
  modal.classList.add("hidden");
  sessionStorage.setItem("disclaimer-accepted", "true");
});

// ===== LANGUAGE TOGGLE =====
document.getElementById("lang-toggle").addEventListener("click", function () {
  currentLang = currentLang === "en" ? "es" : "en";
  localStorage.setItem("lang", currentLang);
  applyLanguage();
});

// ===== INIT =====
applyLanguage();
