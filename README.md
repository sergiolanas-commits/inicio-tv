# Inicio

Pantalla de inicio sencilla para teles **Samsung con Tizen** (modelos 2018 en adelante), que corre como módulo de **[TizenBrew](https://github.com/reisxd/TizenBrew)**.

Al prender la tele muestra un «¿Quién está viendo?» con perfiles, y después una pantalla con reloj grande, clima, un widget según el perfil y un dock con tus apps de streaming. Todo se maneja con las flechas y el botón OK del control.

![Pantalla de inicio con reloj, clima, widget de series y dock de apps](docs/captura-inicio.jpg)

![Pantalla para elegir perfil](docs/captura-perfiles.jpg)

*Capturas con datos de ejemplo.*

## Qué hace

- **Perfiles** con su propio color y un widget opcional. El último perfil elegido queda guardado.
- **Reloj y fecha** en español, con formato de 12 o 24 horas.
- **Clima** de [Open-Meteo](https://open-meteo.com) (no necesita llave).
- **Widgets por perfil:**
  - `series`: recomendaciones de series que rotan solas; con OK abre la plataforma donde está.
  - `nba`: marcadores de la NBA de ayer, hoy y mañana (datos públicos de ESPN), con tus equipos favoritos primero.
- **Dock de apps**: Netflix, Disney+, Prime Video, Apple TV, HBO Max, Apple Music, ViX y TizenTube. Usa el ícono real de la app cuando la tele lo permite y marca las que no están instaladas.
- **Modo ambiente**: después de unos minutos sin usar el control, la pantalla se atenúa.

## Requisitos

- Tele Samsung con Tizen 3.0 o más nueva (modelos 2017 en adelante; Inicio está probado en 2018+).
- Una computadora (Windows, Mac o Linux) conectada **a la misma red wifi** que la tele. Solo se usa una vez, para instalar.
- Una cuenta de GitHub, solo si quieres poner tus propios perfiles (para hacer tu copia).

## Instalación paso a paso

La instalación tiene dos partes: primero se instala **TizenBrew** en la tele (una sola vez) y luego, desde TizenBrew, se agrega **Inicio**. Más detalle de la primera parte en la [guía oficial de TizenBrew](https://github.com/reisxd/TizenBrew/blob/main/docs/README.md).

### Parte 1 · Instalar TizenBrew en la tele

1. **Averigua la IP de tu computadora.**
   - Windows: abre «Símbolo del sistema», escribe `ipconfig` y busca «Dirección IPv4» (por ejemplo `192.168.1.20`).
   - Mac: Configuración del Sistema → Wi-Fi → Detalles → Dirección IP.
2. **Activa el modo desarrollador en la tele.**
   1. Abre **Apps** en la tele.
   2. Con el control, escribe `12345` (en los números del control o en el teclado de la pantalla).
   3. En la ventana *Developer mode*, cámbialo a **On** y en **Host PC IP** pon la IP de tu computadora.
   4. Dale **OK** y **apaga y prende la tele** (mejor desconectarla unos segundos).
3. **Descarga TizenBrew Installer** para tu sistema desde [sus versiones publicadas](https://github.com/reisxd/TizenBrewInstaller/releases/latest).
   - En Mac o Linux quizá tengas que darle permiso: en la Terminal, `chmod +x` seguido del nombre del archivo. En Mac, si dice que no se puede abrir, ve a Configuración del Sistema → Privacidad y seguridad → «Abrir de todos modos».
4. **Abre el instalador**, elige tu tele y presiona **Install TizenBrew**.
   - Si tu tele trae **Tizen 7 o más nuevo** (modelos 2023+), te pedirá entrar con tu cuenta Samsung para crear un certificado. Sigue las instrucciones de la pantalla.
5. Al terminar, la app **TizenBrew** aparece en las apps de la tele.

### Parte 2 · Agregar Inicio

1. *(Opcional, para tus propios perfiles)* Haz un **fork** de este repositorio en tu cuenta de GitHub y edita `app/config.js` (ver «Configuración»). Si te saltas este paso, verás los perfiles de ejemplo.
2. En la tele abre **TizenBrew** y entra al **gestor de módulos** (*Module Manager*).
3. Elige **Añadir módulo GitHub** (*Add GitHub Module*).
4. Escribe `sergiolanas-commits/inicio-tv`, o `tu-usuario/inicio-tv` si hiciste tu fork, y confirma.
5. Abre **Inicio** desde la lista de módulos de TizenBrew. La primera vez que abras una app desde Inicio, la tele puede pedir permiso para «Inicio»: elige **Permitir**.
6. *(Opcional)* En los ajustes de TizenBrew, en **AutoLaunch**, elige Inicio para que se abra solo al entrar a TizenBrew.

### Cómo funciona por dentro

Inicio incluye un pequeño servicio (`service.js`) que TizenBrew corre en la tele en `127.0.0.1:8099`. Sirve para listar las apps instaladas, mostrar sus íconos y abrirlas. Si no está disponible, Inicio intenta abrir las apps por el canal de control remoto de la tele.

### Si algo falla

- **El instalador no encuentra la tele:** revisa que la computadora y la tele estén en la misma red y que la IP del paso 2 sea la de la computadora.
- **Una app dice «No instalada»:** instálala desde la tienda de Samsung o quítala de `apps` en `config.js`.
- **El clima dice «sin conexión»:** revisa el internet de la tele.

## Configuración

Todo lo personal vive en **`app/config.js`**. No hace falta tocar nada más.

### Ciudad del clima

```js
city: 'Ciudad de México',
lat: 19.4326,
lon: -99.1332,
```

Cambia el nombre y las coordenadas por las de tu ciudad.

### Perfiles

```js
window.INICIO_PROFILES = [
  { name: 'Perfil 1', widget: 'series', grad: '…', accent: '…', blobs: ['…', '…', '…'] },
  { name: 'Perfil 2', widget: 'nba', teams: ['LAL', 'BOS'], grad: '…', accent: '…', blobs: ['…', '…', '…'] },
  { name: 'Perfil 3', grad: '…', accent: '…', blobs: ['…', '…', '…'] }
];
```

| Campo | Para qué sirve |
| --- | --- |
| `name` | Nombre que aparece en la pantalla y en el saludo. |
| `widget` | Opcional: `'series'`, `'nba'` o nada (sin widget). |
| `teams` | Solo para `nba`: equipos favoritos con su abreviatura de ESPN (`LAL`, `BOS`, `GS`, `NY`, `MIA`…). |
| `grad` | Degradado del círculo del perfil. |
| `accent` | Color del borde de la app seleccionada. |
| `blobs` | Tres colores para el fondo animado. |

Puedes agregar o quitar perfiles; la pantalla se ajusta sola.

### Apps del dock

La lista `apps` define qué apps aparecen y en qué orden. Cada app se busca por nombre (`match`) entre las instaladas; si la tele no deja leer la lista, se prueban los IDs de Samsung de `ids` en orden. Para un módulo de TizenBrew usa `module` con parte de su nombre.

## Control remoto

| Botón | Acción |
| --- | --- |
| ◀ ▶ | Elegir app, perfil o tarjeta del widget |
| OK | Abrir |
| ▲ | Ir al widget y luego al perfil |
| ▼ | Regresar al dock |
| Regresar | Salir de Inicio |

## Desarrollo

El código está en ES5 a propósito: el navegador de las teles Tizen de 2018 es un Chromium antiguo. Puedes abrir `app/index.html` en cualquier navegador para ver el diseño (sin la tele, las apps no se abren).

## Licencia

[MIT](LICENSE)
