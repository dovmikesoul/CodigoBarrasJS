const { generateCode39SVG } = require('../src/index.js');
const fs = require('fs');
const path = require('path');

try {
    // 1. Probar generación con texto válido
    const svg = generateCode39SVG('HOLA 123');
    if (!svg.includes('<svg')) {
        throw new Error("El SVG no se generó correctamente.");
    }
    if (!svg.includes('HOLA 123')) {
        throw new Error("El texto no está presente en el SVG.");
    }
    console.log('✅ Prueba 1: Generación exitosa de SVG.');

    // Guardar para inspección visual
    const testOutputPath = path.join(__dirname, 'test_output.svg');
    fs.writeFileSync(testOutputPath, svg);
    console.log(`SVG de prueba guardado en: ${testOutputPath}`);

    // 2. Probar manejo de errores
    try {
        generateCode39SVG('hola_mundo!');
        throw new Error("Debería haber fallado por caracteres inválidos.");
    } catch (e) {
        if (e.message.includes('Carácter no válido')) {
            console.log('✅ Prueba 2: Detección correcta de caracteres inválidos.');
        } else {
            throw e;
        }
    }

    // 3. Probar opciones
    const customSvg = generateCode39SVG('TEST', {
        color: '#FF0000',
        background: 'transparent',
        showText: false
    });
    
    if (customSvg.includes('#FF0000') && !customSvg.includes('TEST</text>')) {
        console.log('✅ Prueba 3: Opciones personalizadas aplicadas correctamente.');
    } else {
        throw new Error("Opciones no aplicadas correctamente.");
    }

    console.log('\n¡Todas las pruebas pasaron satisfactoriamente!');

} catch (error) {
    console.error('❌ Error en las pruebas:', error);
    process.exit(1);
}
