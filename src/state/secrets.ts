import type { SecretId } from './types';

export interface SecretMeta {
  id: SecretId;
  code: string;
  title: string;
  hint: string;
  unlockedDesc: string;
}

export const SECRET_LIST: SecretMeta[] = [
  {
    id: 'dream_within_dream',
    code: 'ARG-01',
    title: 'Sueño Dentro del Sueño',
    hint: 'La cama solitaria sobre el césped de 1999 parece demasiado cómoda.',
    unlockedDesc: 'Te acostaste en la pradera y despertaste bajo la luz negra del Salón Arcade UV (1998).',
  },
  {
    id: 'be_not_afraid',
    code: 'ARG-02',
    title: 'No Tengas Miedo',
    hint: 'El obelisco blanco o los hongos con ojos responden a quien insiste tres veces.',
    unlockedDesc: 'El cielo se tiñó de magenta y El Serafín del Obelisco descendió sobre el horizonte.',
  },
  {
    id: 'cursed_zapping',
    code: 'ARG-03',
    title: 'Zapping Maldito',
    hint: 'Cambia todos los canales directamente en la pantalla de Cabeza de TV.',
    unlockedDesc: 'Sintonizaste las 4 frecuencias de 1999 y descubriste el código portador 0314.',
  },
  {
    id: 'dont_look_inside',
    code: 'ARG-04',
    title: 'No Mires Adentro',
    hint: 'En el Pasillo de Ojos, alguien espía por una puerta lateral entreabierta.',
    unlockedDesc: 'Al tocar el ojo oculto, los muros cerraron sus párpados y la electricidad colapsó.',
  },
  {
    id: 'webcore_98',
    code: 'ARG-05',
    title: 'Colapso Webcore 98',
    hint: 'Teclea 0314 (o usa el campo Código ARG en Controles) o busca el CD en el Arcade.',
    unlockedDesc: 'Sobreviviste a la cascada de ventanas del sistema 98 y estabilizaste la realidad.',
  },
  {
    id: 'wake_attempt',
    code: 'ARG-06',
    title: 'Intento de Despertar',
    hint: 'Escribe DESPIERTA en el teclado o en Código ARG para intentar salir del sueño.',
    unlockedDesc: 'ERROR 03:14 — Confirmaste que no existe salida fuera de la cinta.',
  },
  {
    id: 'broken_hyperlink',
    code: 'ARG-07',
    title: 'Enlace Roto 404',
    hint: 'En la sala 404 // Página Rota, toca el hipervínculo /salir.html que sangra.',
    unlockedDesc: 'El servidor de 1998 devolvió 404 y el Parásito 404 despertó entre los escombros HTML.',
  },
  {
    id: 'visceral_pulse',
    code: 'ARG-08',
    title: 'Latido del Abismo',
    hint: 'En la Cámara Visceral (Meatcore), toca el altar palpitante del centro.',
    unlockedDesc: 'Despertaste el pulso vivo de las paredes y la Fauce Colgante descendió de la carne.',
  },
];

export const SECRET_MAP: Record<SecretId, SecretMeta> = Object.fromEntries(
  SECRET_LIST.map((s) => [s.id, s])
) as Record<SecretId, SecretMeta>;
