/* ====== ✏️ ARCHIVO DE CONTENIDO — editá solo este archivo ======
   Tipos: letter · gallery · music · video · memory · quote · list · challenge · message
   Ver README.md para el detalle de cada campo. */
const CONFIG = {
  welcome: "Para vos, Angeles",
  title: "Nuestro pequeño diciembre",
  intro: "Veinticuatro puertas, una por día. Abrí una cada día y recorda un pedacito de nuestra historia.",
  year: null,            // null = año actual
  unlockAll: false,      // true = todo abierto (para probar). También sirve agregar ?preview a la URL
  ambientMusic: "",      // ej: "assets/music/ambiente.mp3" (vacío = sin música)
  finale: { title: "Feliz Navidad, mi amor", text: "Gracias por ser mi lugar favorito, hoy y todos los días.", signature: "Tuyo, siempre" }
};

const DAYS = [
  { day:1, type:"letter", title:"Un poema para comenzar",
    text:[
      "«Mi lugar favorito».",
      "No sé en qué momento te volviste\nuna parte tan grande de mi vida,\nni cuándo tu nombre comenzó\na sentirse como una melodía.",
      "Pero sé que, entre tantas personas,\nentre tantos caminos por recorrer,\ntuve la suerte de encontrarte\ny descubrir otra forma de querer.",
      "No sos solamente alguien que amo,\nsos mucho más de lo que puedo explicar,\nsos ese pensamiento que aparece\nincluso cuando no te intento recordar.",
      "Y si alguna vez me faltan las palabras,\nsi no encuentro la forma de expresar\ntodo lo que significás para mí,\nes porque hay sentimientos imposibles de nombrar.",
      "No sé qué nos tenga preparado el tiempo,\nni cuántas vueltas dará el destino,\npero hay algo que tengo muy claro\nqué bonito fue encontrarte en mi camino."
    ], signature:"Fran." },
  { day:2, type:"gallery", title:"Recuerdos",
    images:[
      {src:"assets/img/WhatsApp%20Image%202026-12-02%20at%2006.52.43.jpeg", caption:"La primera foto que te envie jeje"},
      {src:"assets/img/WhatsApp%20Image%202026-12-02%20at%2006.43.20.jpeg", caption:"Y una cartita del dia de la novia"}
    ] },
  { day:3, type:"music", title:"Te dedico esta cancion", song:" Loco (Tu Forma De Ser)", artist:"Los autenticos Decadentes",
    src:"assets/music/loco-tu-forma-de-ser-official-audio.mp3", note:"Te dedico esta cancion porque tu forma de ser me volvio loco, lo que vos lo ves como un problema o redflag, a mi me encanta y me hace enamorarme mucho mas de vos." },
  { day:4, type:"video", title:"Un mensaje en movimiento", youtube:"", src:"assets/video.mp4", note:"Poné un ID de YouTube o un archivo mp4." },
  { day:5, type:"memory", title:"Aquella tarde", date:"14 de marzo de 2023",
    text:"Contá acá una anécdota. Lo que sentiste, lo que dijimos, lo que nunca voy a olvidar." },
  { day:6, type:"quote", title:"Una frase para vos", text:"Una frase que te recuerde a ella.", author:"Quien la dijo" },
  { day:7, type:"list", title:"Cosas que amo de vos", items:["Tu risa cuando te sorprendo","La manera en que cuidás a los demás","Cómo tarareás cuando cocinás"] },
  { day:8, type:"challenge", title:"Un plan para dos", text:"Esta semana tenemos una misión.",
    steps:["Elegir una película que ninguno haya visto","Preparar algo rico para comer","Verla abrazados, sin celular"] },
  { day:9, type:"message", title:"Un secreto", button:"Tocá para descubrirlo", text:"Te quiero más de lo que te puedo escribir." }
  // …seguí agregando hasta el día 24 copiando cualquiera de los bloques de arriba.
];
