/* ─────────────────────────────────────────────────────────────
   VIGOLO WEB STUDIO · todo lo editable está acá.
   Para sumar un proyecto: guardá una captura de la web en img/w/ (webp, 1200x750)
   y agregá una línea en PROYECTOS:
     [archivo, 'Nombre', 'Rubro que se lee', categoría, tipo, link]
   categoría: comida | obra | muebles | moda | industria | salud | mas
   tipo:      cliente | propio | demo
   Si un sitio de GitHub Pages no está publicado, su tarjeta se oculta sola.
   ───────────────────────────────────────────────────────────── */
const CONFIG = {
  whatsapp: '5491128074105',
  email: 'vigolomarketing@gmail.com',
  mensaje: 'Hola Andy, vi tu página y quiero una web para mi negocio. Me dedico a: ',
};
const GH = 'https://vigolomarketing-tech.github.io/';
const CATEGORIAS = {
  comida: 'Comida', obra: 'Obra y oficios', muebles: 'Muebles y hogar', moda: 'Moda y accesorios',
  industria: 'Industria', salud: 'Salud y fitness', mas: 'Más rubros',
};
const PROYECTOS = [
  // Clientes
  ['pichona', 'Pichona', 'Panadería y pastelería', 'comida', 'cliente', 'https://pichonapanaderia.com'],
  ['ftz', 'Fitness Training Zone', 'Entrenamiento y suplementos', 'salud', 'cliente', 'https://fitnesstrainingzone.com'],
  ['industrial-cdm', 'Industrial CDM', 'Máquinas láser', 'industria', 'cliente', GH + 'industrial-cdm/'],
  ['tacos-ruth', 'Tacos Ruth', 'Tacos y hamburguesas', 'comida', 'cliente', 'https://tacosruth.com'],
  ['elizard', 'Elizard Deco', 'Estructuras metálicas', 'obra', 'cliente', 'https://elizarddeco.com'],
  ['electricidad', 'Vigolo Electricidad', 'Electricista', 'obra', 'cliente', GH + 'vigolo-electricidad/'],
  ['', 'Herrajes Darío', 'Herrajes para muebles', 'muebles', 'cliente', 'https://herrajesdario.com.ar'],
  // Proyectos propios o de la casa
  ['tres-panes', 'Los Tres Panes', 'Pan por mayor', 'comida', 'propio', GH + 'Los-Tres-Panes/'],
  ['huever', 'Proyecto Huever', 'Huevos por mayor', 'comida', 'propio', GH + 'Proyecto-hueverd/'],
  ['aj', 'A&J Maquinaria', 'Maquinaria industrial', 'industria', 'propio', GH + 'A-J-MAQUINARIA/'],
  ['emmas', "Emma's", 'Lencería', 'moda', 'propio', GH + 'Emma-s/'],
  // Demos
  ['leiva', 'Leiva Cristales', 'Vidriería', 'obra', 'demo', GH + 'Leiva-Cristales/'],
  ['barbara', 'Bárbara Regazzoni', 'Pastelería de autor', 'comida', 'demo', GH + 'B-rbara-Regazzoni-Pasteler-a/'],
  ['prometeo', 'Prometeo Impulsa', 'Aparatología estética', 'salud', 'demo', GH + 'Prometeo-Impulsa/'],
  ['m-case', 'M Case', 'Fundas para celular', 'moda', 'demo', GH + 'Maateocase/'],
  ['pyp', 'P&P Inoxidables', 'Acero inoxidable', 'industria', 'demo', GH + 'Pyp-inoxidables-/'],
  ['jardin-sur', 'Jardín Sur', 'Parrillas y fogoneros', 'muebles', 'demo', GH + 'Jardin-Sur-/'],
  ['high-blend', 'High Blend', 'Hamburguesería', 'comida', 'demo', GH + 'High-Blend/'],
  ['piletas-west', 'Piletas West', 'Piletas de fibra', 'obra', 'demo', GH + 'Piletas-west/'],
  ['laura-delicias', 'Laura Delicias', 'Tortas y pastelería', 'comida', 'demo', GH + 'Las-Delicias-Lau/'],
  ['gg', 'G.G. Aberturas', 'Aberturas y espejos', 'obra', 'demo', GH + 'G.G.-Aberturas/'],
  ['prorack', 'ProRack', 'Estanterías y racks', 'industria', 'demo', GH + 'PRORACK/'],
  ['indu-mariposa', 'Indu Mariposa', 'Indumentaria y cosmética', 'moda', 'demo', GH + 'Induu-Mariposa-/'],
  ['antojos', 'Antojos del Horno', 'Pastelería y cafetería', 'comida', 'demo', GH + 'Antojos-del-Horno/'],
  ['lafe', 'Lafe Constructora', 'Casas premoldeadas', 'obra', 'demo', GH + 'Lafe-Constructora/'],
  ['daiams', 'Daiams Muebles', 'Camas box', 'muebles', 'demo', GH + 'DAIAMS/'],
  ['doha', 'DOHA Store', 'Ropa urbana', 'moda', 'demo', GH + 'DOHA-STORE/'],
  ['pampeano', 'El Pampeano', 'Silos y galpones', 'industria', 'demo', GH + 'Metal-rgica-El-Pampeano/'],
  ['gim', 'GIM Adrogué', 'Gimnasio', 'salud', 'demo', GH + 'Gimnasio-club-adrogue/'],
  ['los-alamos', 'Los Álamos', 'Pizzería y rotisería', 'comida', 'demo', GH + 'Pizzeria-Los-Alamos-/'],
  ['full-service', 'Full Service', 'Aire, gas y plomería', 'obra', 'demo', GH + 'Full-service-/'],
  ['ferronova', 'Ferronova', 'Metalúrgica', 'industria', 'demo', GH + 'Ferronova/'],
  ['leon-cases', 'León Cases', 'Fundas y accesorios', 'moda', 'demo', GH + 'Leon-Cases/'],
  ['la-mereta', 'La Mereta', 'Heladería y café', 'comida', 'demo', GH + 'La-Mereta-Heladeria/'],
  ['techos-innovar', 'Techos Innovar', 'Techista', 'obra', 'demo', GH + 'Techos-Innovar/'],
  ['tecnomilo', 'TecnoMilo', 'Placards', 'muebles', 'demo', GH + 'TecnoMilo/'],
  ['plaza-esteban', 'Plaza Esteban', 'Restaurante', 'comida', 'demo', GH + 'PLAZA-ESTEBAN-/'],
  ['odonto', 'Odonto Argentina', 'Equipamiento odontológico', 'salud', 'demo', GH + 'Odontologia-Argentina-Ventas/'],
  ['cases-import', 'Cases Import', 'Fundas para iPhone', 'moda', 'demo', GH + 'Cases-Import/'],
  ['leo', 'Leo Construcciones', 'Albañilería', 'obra', 'demo', GH + 'Leo-Construcciones/'],
  ['materia-44', 'Materia 44', 'Mesas gastronómicas', 'industria', 'demo', GH + 'Materia-44/'],
  ['desingbanfield', 'Desingbanfield', 'Muebles a medida', 'muebles', 'demo', GH + 'Desingbanfield/'],
  ['style-nicole', 'Style Nicole', 'Tienda de ropa', 'moda', 'demo', GH + 'Style-Nicole/'],
  ['fd-shine', 'FD Shine', 'Productos de detailing', 'mas', 'demo', GH + 'FD-Shine/'],
  ['danilo', 'Danilo Store', 'Sonido e iluminación', 'mas', 'demo', GH + 'Danilo-Store/'],
  ['portomania', 'Portomanía', 'Portones y rejas', 'obra', 'demo', GH + 'Portomania-Aberturas/'],
  ['jr', 'JR Estructuras', 'Hierro y madera', 'muebles', 'demo', GH + 'JR-Estructuras-y-Muebles/'],
  ['lepen', 'Lepen', 'Calefactores a leña', 'muebles', 'demo', GH + 'distribuidora-calefactores-lepen/'],
  ['consultorios', 'Consultorios Bs. As.', 'Turnos médicos online', 'salud', 'demo', GH + 'Consultorios-Buenos-Aires/'],
  ['metal-tools', 'Metal Tools', 'Maquinaria', 'industria', 'demo', GH + 'Metal-Tools/'],
  ['franlai', 'FranLai', 'Tecnología', 'mas', 'demo', GH + 'FranLai-Tecnologia-/'],
  ['gabriel-lopez', 'Gabriel López', 'Muebles odontológicos', 'muebles', 'demo', GH + 'Nlamoblar-/'],
  ['roma', 'Equipamientos Roma', 'Cocinas industriales', 'industria', 'demo', GH + 'Equipamientos-Roma-/'],
  ['alisson', 'Alisson Muebles', 'Sillones y mesas', 'muebles', 'demo', GH + 'Alisson-Muebles-/'],
  ['ubeda', 'Ventilación Ubeda', 'Extractores de aire', 'industria', 'demo', GH + 'Ventilacion-Ubeda/'],
  ['sol-gutierrez', 'Sol Gutiérrez', 'Fábrica de muebles', 'muebles', 'demo', GH + 'muebles-sol-gutierrez/'],
  ['metales-sur', 'Metales Sur', 'Paneles de chapa', 'obra', 'demo', GH + 'Metales-sur/'],
  ['barberia', 'Roble & Navaja', 'Barbería', 'mas', 'demo', GH + 'vigolo-web-demos-/barberia/'],
  ['veterinaria', 'VitaVet', 'Veterinaria', 'salud', 'demo', GH + 'demo-veterinaria-/'],
  ['dental', 'Lumina Dental', 'Odontología', 'salud', 'demo', GH + 'clinica-dental-demo/'],
  ['hosteria', 'Los Coihues', 'Cabañas', 'mas', 'demo', GH + 'caba-as-hosteria/'],
  ['excursiones', 'Andes Outdoor', 'Turismo aventura', 'mas', 'demo', GH + 'excrusiones-turismo-aventura/'],
  ['inmobiliaria', 'Luma Raíces', 'Inmobiliaria', 'mas', 'demo', GH + 'demo-inmobiliaria-/'],
];
// Las que cuelgan dentro del local 3D, en orden de recorrido
// (cada una necesita además su captura de celular en img/m/)
const VIDRIERA = ['barbara', 'prometeo', 'tacos-ruth', 'leiva', 'laura-delicias', 'pyp', 'jardin-sur', 'tres-panes'];
// Las que se ven en la portada
const DESTACADAS = ['barbara', 'prometeo', 'tacos-ruth', 'leiva', 'm-case', 'pyp'];
const FOTO = (carpeta, id) => `img/${carpeta}/${id}.webp`;
