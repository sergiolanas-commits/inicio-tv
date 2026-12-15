/* Inicio — configuración de ejemplo. Copia este archivo y cámbialo a tu gusto.
   ES5 a propósito: el Chromium de las teles Tizen antiguas no entiende sintaxis moderna. */
(function () {
  'use strict';

  window.INICIO_CONFIG = {
    // Ciudad que se muestra junto al clima y sus coordenadas (búscalas en https://open-meteo.com).
    city: 'Ciudad de México',
    lat: 19.4326,
    lon: -99.1332,
    use12h: true,        // false = reloj de 24 horas
    idleMinutes: 3,      // minutos sin tocar el control antes de pasar a modo ambiente

    // Apps del dock, en orden.
    // match: fragmentos (en minúsculas) para encontrar la app instalada por su nombre; avoid: fragmentos a ignorar.
    // exact: nombres exactos; ids: IDs de Samsung que se prueban en orden si la tele no deja leer la lista de apps.
    // module: nombre de un módulo de TizenBrew (por ejemplo TizenTube).
    apps: [
      { label: 'TizenTube', sub: 'Sin anuncios', module: 'tizentube', letter: 'T', color: '#e62117' },
      { label: 'Netflix',   match: ['netflix'], ids: ['3201907018807', '11101200001', 'RN1MCdNq8t.Netflix'], letter: 'N', color: '#e50914' },
      { label: 'Disney+',   match: ['disney'], ids: ['3201901017640', '3202009021709', '3202204027038', 'MCmYXNxgcu.DisneyPlus'], letter: 'D', color: '#1f4fd1' },
      { label: 'Prime Video', match: ['prime video', 'amazon prime'], ids: ['3201910019365', '3201512006785', 'evKhCgZelL.AmazonIgnitionLauncher2'], letter: 'P', color: '#1aa3ff' },
      { label: 'Apple TV',  match: ['apple tv'], avoid: ['music'], ids: ['3201807016597'], letter: 'A', color: '#3a3a3c' },
      { label: 'HBO Max',   match: ['hbo max', 'max'], exact: ['max', 'hbo max', 'hbomax'], ids: ['3202301029760', '3201601007230'], letter: 'H', color: '#5b2bd8' },
      { label: 'Apple Music', match: ['apple music'], ids: ['3201908019041', '3201908019022'], letter: '♪', color: '#fa2d48' },
      { label: 'ViX',       match: ['vix'], ids: [], letter: 'V', color: '#ff6b00' }
    ]
  };

  // Perfiles de la pantalla «¿Quién está viendo?».
  // widget (opcional): 'series' = recomendaciones de series · 'nba' = marcadores de la NBA.
  // teams: equipos favoritos para el widget 'nba' (abreviaturas de ESPN, por ejemplo LAL, BOS, NY, MIA).
  window.INICIO_PROFILES = [
    { name: 'Perfil 1', widget: 'series',
      grad: 'linear-gradient(135deg,#ff8fc7 0%,#ec4899 50%,#a21caf 100%)', accent: 'rgba(244,114,182,.85)',
      blobs: ['rgba(236,72,153,.60)', 'rgba(192,38,211,.48)', 'rgba(251,113,133,.42)'] },
    { name: 'Perfil 2', widget: 'nba', teams: ['LAL', 'BOS'],
      grad: 'linear-gradient(135deg,#7dd3fc 0%,#3b82f6 50%,#1e3a8a 100%)', accent: 'rgba(96,165,250,.85)',
      blobs: ['rgba(59,130,246,.60)', 'rgba(37,99,235,.48)', 'rgba(14,165,233,.42)'] },
    { name: 'Perfil 3',
      grad: 'linear-gradient(135deg,#bef264 0%,#22c55e 50%,#065f46 100%)', accent: 'rgba(74,222,128,.85)',
      blobs: ['rgba(34,197,94,.55)', 'rgba(16,185,129,.45)', 'rgba(132,204,22,.38)'] }
  ];
})();
