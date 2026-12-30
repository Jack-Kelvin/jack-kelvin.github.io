// ============================================================
//  DATOS DE LA PÁGINA - CARDENAS GROUP S.A.C.
//  Cambia solo lo que está entre comillas ' ' y guarda.
//  No borres las comillas, las comas ni los corchetes.
//  Si dejas un dato vacío (''), la página no lo muestra.
//  Si el texto lleva comilla simple, escríbela así: \'
// ============================================================
const DATOS = {

  // ---------- CONTACTO ----------
  whatsapp:  '51917252936',   // 51 y los 9 dígitos, sin espacios ni signo +
  correo:    'groupcardenasjk@gmail.com',
  direccion: 'Andahuaylas, Apurímac',

  // ---------- PORTADA ----------
  portada: 'Estudios, obras y supervisión para entidades públicas, empresas y familias. Cuéntanos qué necesitas construir y te preparamos una propuesta.',

  // ---------- SOBRE MÍ ----------
  nombre:       'Kelvin Jack Cárdenas Berrocal',
  cargo:        'Responsable de Cardenas Group S.A.C.',
  foto:         'foto.webp',   // copia la foto en esta carpeta y escribe su nombre: 'foto.jpg'
  perfil:       'Ingeniero civil titulado por la Universidad Nacional de San Cristóbal de Huamanga. Aplico la programación y el software técnico al trabajo de ingeniería: conecto el diseño, el análisis estructural, los costos y la información tomada con dron, para reducir tareas repetitivas y entregar resultados más ordenados y precisos.',   // dos o tres oraciones de presentación
  profesion:    'Ingeniero Civil (título de 2026)',
  formacion:    'Universidad Nacional de San Cristóbal de Huamanga',

  // ---------- HERRAMIENTAS (sección Sobre mí) ----------
  // Para quitar una, borra su línea completa. Los íconos están en la carpeta iconos.
  herramientas: [
    { nombre: 'Python', icono: 'iconos/python.webp' },
    { nombre: 'Jupyter', icono: 'iconos/jupyter.webp' },
    { nombre: 'VS Code', icono: 'iconos/vscode.webp' },
    { nombre: 'Google Colab', icono: 'iconos/colab.webp' },
    { nombre: 'Anaconda', icono: 'iconos/anaconda.webp' },
    { nombre: 'GitHub', icono: 'iconos/github.webp' },
    { nombre: 'ETABS', icono: 'iconos/etabs.webp' },
    { nombre: 'SAP2000', icono: 'iconos/sap2000.webp' },
    { nombre: 'SAFE', icono: 'iconos/safe.webp' },
    { nombre: 'Revit', icono: 'iconos/revit.webp' },
    { nombre: 'AutoCAD', icono: 'iconos/autocad.webp' },
    { nombre: 'Excel', icono: 'iconos/excel.webp' },
    { nombre: 'LaTeX', icono: 'iconos/latex.webp' },
    { nombre: 'Agisoft Metashape', icono: 'iconos/metashape.webp' },
    { nombre: 'Global Mapper', icono: 'iconos/globalmapper.webp' },
    { nombre: 'MATLAB', icono: 'iconos/matlab.webp' },
    { nombre: 'Civil 3D', icono: 'iconos/civil3d.webp' },
    { nombre: 'SketchUp', icono: 'iconos/sketchup.webp' },
    { nombre: 'Robot Structural', icono: 'iconos/robot.webp' },
    { nombre: 'ArcGIS', icono: 'iconos/arcgis.webp' },
    { nombre: 'QGIS', icono: 'iconos/qgis.webp' },
    { nombre: 'HEC-RAS', icono: 'iconos/hecras.webp' },
    { nombre: 'S10', icono: 'iconos/s10.webp' },
    { nombre: 'Delphin', icono: 'iconos/delphin.webp' },
    { nombre: 'Mathcad', icono: 'iconos/mathcad.webp' },
    { nombre: 'Word', icono: 'iconos/word.webp' },
    { nombre: 'Illustrator', icono: 'iconos/illustrator.webp' },
  ],

  // ---------- LA EMPRESA ----------
  empresa: 'Somos una empresa peruana de ingeniería. Acompañamos cada proyecto desde los primeros estudios hasta el cierre de la obra, con documentos claros y trato directo.',
  ruc:     '',
  gerente: '',
  inicio:  '',
  zona:    '',

  // ---------- SERVICIOS ----------
  // Para agregar uno, copia un bloque { ... }, completo con su coma final.
  servicios: [
    { nombre: 'Expedientes técnicos',
      texto: 'Memoria, planos, metrados, presupuesto y cronograma para sustentar tu proyecto.',
      recibes: 'Memoria descriptiva, planos, metrados, presupuesto y cronograma.',
      necesitamos: 'Documentos del terreno y la idea del proyecto.' },
    { nombre: 'Ejecución de obras',
      texto: 'Edificaciones, vías, saneamiento y obras de infraestructura.',
      recibes: 'La obra construida, con su registro de avance y calidad.',
      necesitamos: 'Planos o expediente aprobado y acceso al lugar.' },
    { nombre: 'Supervisión de obras',
      texto: 'Control de calidad, plazos y avance, con informes claros.',
      recibes: 'Informes periódicos de avance, calidad y plazos.',
      necesitamos: 'Contrato, expediente y cronograma de la obra.' },
    { nombre: 'Topografía',
      texto: 'Levantamiento del terreno, curvas de nivel y replanteo.',
      recibes: 'Plano topográfico, curvas de nivel y puntos de control.',
      necesitamos: 'Ubicación, límites del terreno y permiso de ingreso.' },
    { nombre: 'Diseño de estructuras',
      texto: 'Cálculo y planos para viviendas, edificios y puentes.',
      recibes: 'Memoria de cálculo y planos estructurales.',
      necesitamos: 'Planos de arquitectura y estudio de suelos.' },
    { nombre: 'Liquidación de obras',
      texto: 'Cierre técnico y financiero con la documentación ordenada.',
      recibes: 'Expediente de liquidación técnica y financiera.',
      necesitamos: 'Valorizaciones, cuaderno de obra y comprobantes.' },
  ],

  // ---------- SOFTWARE ----------
  software: [
    { uso: 'Planos y modelos',        nombre: 'AutoCAD, Revit y SketchUp',      texto: 'Dibujo de planos y modelo digital del edificio.' },
    { uso: 'Vías y terreno',          nombre: 'Civil 3D',                       texto: 'Curvas de nivel, trazo de carreteras y movimiento de tierras.' },
    { uso: 'Estructuras',             nombre: 'ETABS, SAP2000 y Robot',         texto: 'Análisis de edificios ante peso propio, uso y sismo.' },
    { uso: 'Costos',                  nombre: 'S10, Delphin y Excel',           texto: 'Presupuesto, análisis de precios y lista de insumos.' },
    { uso: 'Mapas y fotogrametría',   nombre: 'Agisoft Metashape, ArcGIS y QGIS', texto: 'De las fotos aéreas al modelo y los mapas del terreno.' },
    { uso: 'Ríos y drenaje',          nombre: 'HEC-RAS',                        texto: 'Simulación del nivel de agua y zonas de inundación.' },
    { uso: 'Cálculo y programación',  nombre: 'Python, Matlab y Mathcad',       texto: 'Cálculos técnicos ordenados y automatización de tareas.' },
  ],

  // ---------- PROYECTOS ----------
  // Copia la foto o el video en esta carpeta y escribe su nombre.
  // Con foto:  foto: 'obra1.jpg'
  // Con video: video: 'obra1.mp4' y en foto la imagen que se ve antes de darle play
  proyectos: [
    { nombre: 'Excavación para edificación', lugar: '', anio: '', servicio: '', foto: 'video-excavacion.webp',  video: 'video-excavacion.mp4' },
    { nombre: 'Cimentación de edificación',  lugar: '', anio: '', servicio: '', foto: 'video-cimentacion.webp', video: 'video-cimentacion.mp4' },
    { nombre: 'Vuelo sobre zona urbana',     lugar: '', anio: '', servicio: '', foto: 'video-ciudad.webp',      video: 'video-ciudad.mp4' },
  ],

  // ---------- FONDOS ----------
  // Imagen o video que se ve detrás de cada sección.
  // El video es opcional; la foto se ve mientras carga.
  fondos: {
    inicio:        { foto: 'video-obra.webp',        video: 'video-obra.mp4' },
    nosotros:      { foto: 'dron.webp' },
    ingenieria:    { foto: 'video-ciudad.webp',      video: 'video-ciudad.mp4' },
    software:      { foto: 'dron.webp' },
    proyectos:     { foto: 'video-excavacion.webp',  video: 'video-excavacion.mp4' },
    investigacion: { foto: 'puente.webp' },
    lab:           { foto: 'video-cimentacion.webp', video: 'video-cimentacion.mp4' },
    contacto:      { foto: 'puente.webp' },
  },

  // true = borrador: muestra "Por confirmar" en los datos vacíos
  // false = versión pública: oculta los datos vacíos
  preliminar: false,
};
