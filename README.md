# dovmikesoul-codigo-barras-js

Una biblioteca ligera, rápida y sin dependencias para generar códigos de barras (Code 39) en formato SVG en JavaScript.

## Instalación

```bash
npm install dovmikesoul-codigo-barras-js
```

## Uso

```javascript
// En un entorno Node.js o con un empaquetador como Webpack/Vite
const { generateCode39SVG } = require('dovmikesoul-codigo-barras-js');

// Generar el código de barras (devuelve un string SVG)
const svgString = generateCode39SVG('NPM 123');

console.log(svgString); // Imprime el contenido <svg>...</svg>

/*
  Ejemplo de uso con ES Modules (por ejemplo, en un proyecto con Vite como Laravel)
  En tu archivo principal de JavaScript (ej. resources/js/app.js)
*/
import { generateCode39SVG } from 'dovmikesoul-codigo-barras-js';

// Para hacerlo accesible globalmente (opcional, útil para scripts en vistas Blade)
window.generateCode39SVG = generateCode39SVG;

// Uso dentro de tu archivo JS
const svg = generateCode39SVG('NPM 123');
console.log(svg); // Imprime el contenido <svg>...</svg>
```
### Opciones de personalización

Puedes pasar un segundo argumento de configuración a la función:

```javascript
const svgString = generateCode39SVG('PERSONALIZADO', {
    width: 2,               // Ancho base de las barras (px)
    height: 80,             // Alto de las barras (px)
    color: '#000000',       // Color del código de barras
    background: '#ffffff',  // Color de fondo (usa 'transparent' para omitirlo)
    showText: true,         // Mostrar texto en la base
    padding: 15             // Espacio exterior de seguridad
});
```

## Caracteres soportados (Code 39)
- Letras MAYÚSCULAS: `A-Z`
- Números: `0-9`
- Caracteres especiales: `-`, `.`, ` `, `$`, `/`, `+`, `%`

## Licencia

MIT
