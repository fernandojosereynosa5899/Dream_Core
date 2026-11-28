import type { EntityId } from '../state/types';

export interface BestiaryEntry {
  id: EntityId;
  code: string;
  name: string;
  classification: string;
  requiredLucidity: number;
  summary: string;
  behavior: string;
  classifiedNote: string;
}

export const BESTIARY_ENTRIES: BestiaryEntry[] = [
  {
    id: 'observer',
    code: 'ENT-001',
    name: 'El Observador',
    classification: 'VIGILANTE OCULAR / HUMANOIDE RETRO',
    requiredLucidity: 15,
    summary:
      'Silueta humanoide desaturada cuya cabeza ha sido reemplazada por un globo ocular hipertrofiado de iris cian.',
    behavior:
      'Sigue el cursor con inercia orgánica y parpadea de forma asimétrica. Mantener la mirada fija sobre su pupila provoca dilatación agresiva y distorsión espacial.',
    classifiedNote:
      'Registro 03:14 — La retina del Observador refleja habitaciones que no existen en el archivo actual. No sostener contacto visual por más de 2.5 segundos.',
  },
  {
    id: 'crt_head',
    code: 'ENT-002',
    name: 'Cabeza de TV (CRT)',
    classification: 'RECEPTOR DE ESTÁTICA / EMISOR MNEMÓNICO',
    requiredLucidity: 22,
    summary:
      'Entidad con monitor de tubo de rayos catódicos sintonizado perpetuamente en un canal inexistente de 1999.',
    behavior:
      'Emite ruido blanco procedural constante e intercepta pensamientos del sujeto mediante frases crípticas superpuestas sobre la estática.',
    classifiedNote:
      'Las transmisiones ocurren exactamente a las 03:14 AM aunque el reloj del sistema esté desconectado. Hacer clic altera la frecuencia portadora.',
  },
  {
    id: 'winged_eyes',
    code: 'ENT-003',
    name: 'Los Ojos Alados',
    classification: 'SERAFINES LIMINALES / ENJAMBRE',
    requiredLucidity: 30,
    summary:
      'Globo ocular flotante flanqueado por alas de grabado surrealista en tinta, suspendido en las capas superiores de cada escenario.',
    behavior:
      'Orbitan en silencio los horizontes imposibles. Al ser tocados se disuelven en partículas luminosas, elevando la lucidez del soñador.',
    classifiedNote:
      'Son fragmentos de memoria lúcida. Disolverlos permite recordar dónde estaban las puertas antes de que el pasillo cambiara.',
  },
  {
    id: 'shadow_smiler',
    code: 'ENT-004',
    name: 'El Smiler de las Sombras',
    classification: 'DEPREDADOR DE INACTIVIDAD / UMBRAL',
    requiredLucidity: 40,
    summary:
      'Manifestación fosforescente compuesta únicamente por ojos vacíos y una sonrisa dentada que emerge desde los bordes oscuros.',
    behavior:
      'Permanece latente mientras el sujeto se mueve. Si el cursor permanece inmóvil más de 10 segundos, avanza desde la periferia y huye violentamente al menor movimiento.',
    classifiedNote:
      'No tolera la presencia consciente. Si logras verlo completo antes de moverte, tu huella queda guardada en localStorage.',
  },
  {
    id: 'seraph',
    code: 'ENT-005',
    name: 'El Serafín del Obelisco',
    classification: 'ANOMALÍA CELESTIAL / OPHANIM',
    requiredLucidity: 45,
    summary:
      'Ojo central colosal rodeado de anillos contrarrotatorios de alas grabadas y múltiples ojos secundarios parpadeantes.',
    behavior:
      'Desciende únicamente cuando el soñador insiste sobre el obelisco blanco o los hongos vigilantes, tiñendo el firmamento de magenta.',
    classifiedNote:
      'Be not afraid / No tengas miedo. Su coro armónico resuena en la memoria incluso tras cambiar de nivel.',
  },
  {
    id: 'hanging_maw',
    code: 'ENT-006',
    name: 'La Fauce Colgante',
    classification: 'ORGANISMO VISCERAL / MEATCORE',
    requiredLucidity: 50,
    summary:
      'Anillo de tejido palpitante coronado de dientes óseos con cuatro globos oculares vigilando desde el fondo de la garganta.',
    behavior:
      'Habita la Cámara Visceral y se manifiesta también en otros niveles cuando la anomalía supera el 65%.',
    classifiedNote:
      'Su latido está sincronizado con el ritmo cardíaco del soñador. No toques el altar del centro si temes despertar dentro de la carne.',
  },
  {
    id: 'corrupt_crawler',
    code: 'ENT-007',
    name: 'El Parásito 404',
    classification: 'ERROR DE MEMORIA / ARÁCNIDO HTML',
    requiredLucidity: 55,
    summary:
      'Silueta hexápoda nerviosa cuya cabeza es una caja wireframe de error HTTP 404 que se convulsiona sobre la rejilla.',
    behavior:
      'Ronda la Página Rota de 1998 y brota en cualquier escenario cuando la anomalía supera el 55%.',
    classifiedNote:
      'Nació de los enlaces muertos que nunca nadie volvió a abrir después de medianoche.',
  },
];

export const SURREAL_PHRASES: string[] = [
  'Ya estuviste aquí en 1999, pero la puerta no tenía sombra.',
  'El agua del Nivel 37 recuerda el sonido de tu respiración.',
  '03:14 — alguien dejó encendido el cielo después de cerrar.',
  'Si despiertas, no mires el reflejo del azulejo húmedo.',
  'Las escaleras suben hacia un verano que nunca ocurrió.',
  'No cambies de pestaña; el pasillo cuenta los segundos que te vas.',
  'Todos los televisores apagados siguen transmitiendo tu nombre.',
  'Esta habitación solo existe mientras alguien la está grabando.',
  '¿Recuerdas cómo llegar a casa desde aquí?',
  'Las puertas cambiaron de número mientras parpadeabas.',
  'No te quedes quieto demasiado tiempo en la oscuridad.',
  'El casete terminó hace horas, pero la cinta sigue girando.',
  'La luz fluorescente tararea una canción de tu infancia.',
  'Tus pasos suenan detrás de ti con un segundo de retraso.',
  'Nadie construyó estas columnas; simplemente crecieron bajo el agua.',
  'Hay un ojo detrás del cristal esperando que vuelvas.',
];

export const CRT_PHRASES: string[] = [
  '¿Recuerdas cómo llegar a casa?',
  'No mires atrás',
  'SEÑAL 03:14 PERDIDA',
  'NO DESPIERTES',
  'TE ESTÁ MIRANDO',
  'NIVEL 37 SIN SALIDA',
  'CINTA DAÑADA 1999',
];
