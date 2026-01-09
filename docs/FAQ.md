# Preguntas Frecuentes (FAQ)

## Sobre el Sitio

### ¿Cuándo fue creado?
Enero de 2026. Es un proyecto actualizado y contemporáneo.

### ¿Quién lo creó?
Fue creado por **DivHead** en colaboración con **Maat444**.

### ¿Puedo usarlo para enseñar?
¡Sí! Es completamente libre bajo licencia MIT. Puedes compartirlo, modificarlo y usarlo en clase.

### ¿Es completamente gratuito?
Sí, 100% gratuito. No hay publicidad, no hay pagos, no hay trampas.

---

## Uso y Acceso

### ¿Cómo accedo al sitio?
**Opción 1 (Fácil):** Descarga los archivos y abre `index.html` en tu navegador

**Opción 2 (Con servidor):** Ejecuta `start-server.bat` (Windows) o `start-server.sh` (Mac/Linux)

**Opción 3 (GitHub Pages):** Sube el repositorio a GitHub y activa Pages

### ¿Necesito conexión a internet?
No. El sitio funciona completamente offline. Solo necesitas descargar los archivos una vez.

### ¿Puedo imprimirlo?
Sí. Usa el botón "Imprimir" en la esquina inferior derecha o Ctrl+P. La visualización se optimiza para impresión.

### ¿Puedo exportar a PDF?
Sí. Imprime a PDF: Archivo → Imprimir → Guardar como PDF

### ¿Funciona en dispositivos móviles?
Perfectamente. El sitio es fully responsive y se ve bien en cualquier tamaño de pantalla.

---

## Contenido

### ¿Cuánto tiempo tarda leerlo todo?
Aproximadamente 3-4 horas de lectura completa. Pero puedes leerlo en varias sesiones.

### ¿Es solo teoría o hay ejercicios?
Actualmente es teoría y ejemplos. Para ejercicios, se recomienda plataformas como:
- LeetCode
- CodeWars
- HackerRank
- Ejercism

### ¿Cuál es el nivel de dificultad?
Principiante a Intermedio. Es especialmente útil si sabes lo básico pero quieres entender más profundamente.

### ¿Enseña algún lenguaje específico?
No. Es agnóstico de lenguaje. Enseña conceptos que funcionan en Python, JavaScript, Java, C++, etc.

### ¿Hay ejemplos en múltiples lenguajes?
Sí. Por ejemplo, el algoritmo de encontrar el número mayor se muestra en Python, JavaScript y Java.

### ¿Está completamente en español?
Sí, 100% en español.

---

## Técnico

### ¿Qué tecnologías usa?
- HTML5
- CSS3 (sin frameworks, 100% custom)
- JavaScript vanilla (sin librerías)
- Nada de backend, base de datos ni APIs externas

### ¿Por qué no usa un framework?
Porque:
1. Es más rápido y liviano
2. No tiene dependencias externas
3. Funciona en cualquier navegador
4. Es más fácil desplegar en GitHub Pages
5. El código fuente es legible y educativo

### ¿Cómo es tan rápido sin dependencias?
Porque no necesita:
- Compilación
- Build process
- Descarga de librerías
- Archivos adicionales

Todo está en 3 archivos: HTML, CSS, JavaScript.

### ¿El código es minificado?
No. Es legible y bien documentado, ideal para aprender.

Si necesitas minificar para producción, puedes usar herramientas online gratis.

### ¿Tiene tracking o analytics?
No. No colecciona datos, no tiene cookies, no rastreable.

### ¿Es seguro?
Sí. No tiene vulnerabilidades conocidas, no hace requests externos, no tiene dependencias con vulnerabilidades.

---

## Personalización

### ¿Puedo cambiar los colores?
¡Claro! Edita el archivo `assets/styles.css` y cambia las variables CSS al inicio:

```css
:root {
    --primary-color: #6366f1;  /* Cambia este color */
    --secondary-color: #8b5cf6;
    /* ... */
}
```

### ¿Puedo agregar mi propio contenido?
Sí. Edita `index.html` y agrega nuevas secciones. El sitio está bien comentado para guiarte.

### ¿Puedo cambiar el logo o nombre?
Sí. Busca "Fundamentos.Pro" y cámbialo donde sea necesario. El logo es un SVG inline.

### ¿Cómo agregar nuevas funcionalidades JavaScript?
Edita `assets/script.js` y agrega tus funciones. El archivo está bien organizado con comentarios.

---

## Despliegue

### ¿Cómo subo el sitio a internet?
Tienes varias opciones:

**Mejor opción: GitHub Pages**
1. Crea un repositorio en GitHub
2. Sube los archivos
3. Va a Settings → Pages
4. Selecciona la rama `main`
5. ¡Listo! Tu sitio está en https://tu-usuario.github.io/fundamentosp

Ver: [DEPLOY.md](DEPLOY.md)

### ¿Cuesta dinero?
Nada con GitHub Pages. Es completamente gratuito.

Si quieres un dominio personalizado, eso sí cuesta (típicamente $10-15 al año).

### ¿Cuál es mi URL en GitHub Pages?
`https://tu-usuario.github.io/fundamentosp`

Reemplaza "tu-usuario" con tu nombre de usuario de GitHub.

### ¿Cómo actualizo el sitio?
Simplemente:
1. Edita los archivos locales
2. Haz commit y push a GitHub
3. Los cambios aparecerán en 1-2 minutos

---

## Contribuciones

### ¿Puedo contribuir?
¡Sí! Ver [CONTRIBUTING.md](CONTRIBUTING.md)

### ¿Qué tipo de contribuciones aceptan?
- Correcciones de errores
- Mejoras en el contenido
- Correcciones de ortografía
- Ejemplos adicionales
- Mejoras de diseño
- Nuevos módulos
- Traducciones (para el futuro)

### ¿Cómo reporto un error?
Abre un [Issue](https://github.com/DivHead/fundamentosp/issues) describiendo claramente el error.

### ¿Mi Pull Request será aceptado?
Depende de:
- Si mejora el proyecto
- Si está bien documentado
- Si no introduce bugs
- Si es coherente con el estilo existente

Los maintainers lo revisarán dentro de 7 días.

---

## Soporte

### ¿Dónde puedo hacer preguntas?
1. **Sobre contenido:** Abre un [Issue](https://github.com/DivHead/fundamentosp/issues)
2. **Sobre técnica:** Abre un [Discussion](https://github.com/DivHead/fundamentosp/discussions)
3. **Sugerencias:** Abre una [Discussion](https://github.com/DivHead/fundamentosp/discussions)

### ¿Hay un canal de Discord?
Actualmente no, pero puedes seguir el repositorio para actualizaciones.

### ¿Cómo contacto a los autores?
A través de GitHub:
- [@DivHead](https://github.com/DivHead)
- [@Maat444](https://github.com/Maat444)

---

## Licencia y Legalidad

### ¿Bajo qué licencia está?
MIT License. Básicamente:
- ✅ Puedes usar libremente
- ✅ Puedes modificar
- ✅ Puedes distribuir
- ✅ Puedes usar comercialmente
- ❌ Pero das crédito
- ❌ Sin garantía

Ver [LICENSE](LICENSE)

### ¿Puedo usar comercialmente?
Sí, totalmente. Solo respeta la licencia MIT (incluye el aviso de copyright).

### ¿Debo dar crédito?
Sí. Si lo usas, menciona que está basado en "Fundamentos de Programación" de DivHead & Maat444.

---

## Problemas Técnicos

### El sitio se ve raro en mi navegador
- Intenta con Chrome, Firefox o Safari últimas versiones
- Limpia el caché (Ctrl+Shift+Delete)
- Actualiza la página (Ctrl+F5)

### Los estilos no se cargan
- Verifica que `assets/styles.css` exista en la carpeta
- Abre la consola del navegador (F12) para ver errores
- Comprueba los permisos de archivo

### Los botones no funcionan
- Asegúrate que `assets/script.js` esté en la carpeta
- Abre F12 → Console para ver errores
- Intenta en otro navegador

### No puedo iniciar el servidor
- Verifica que tengas Python instalado
- En terminal: `python --version`
- Si no tienes Python, descárgalo de python.org

### GitHub Pages muestra 404
- Espera 2 minutos después de hacer push
- Verifica que `index.html` esté en la raíz
- En Settings → Pages, asegúrate que la rama esté activa

---

## Lo Que Viene

### ¿Hay planes para el futuro?
Sí, posibles mejoras:
- Búsqueda en la página
- Tabla de contenidos interactiva
- Ejercicios prácticos
- Sistema de quiz
- Tracking de progreso
- Modo offline con PWA

### ¿Cuándo se actualizará?
Regularmente. Síguelo en GitHub para cambios.

### ¿Puedo sugerir una característica?
¡Claro! Abre un [Discussion](https://github.com/DivHead/fundamentosp/discussions) con tu idea.

---

## Más Preguntas

Si tu pregunta no aparece aquí:

1. Busca en [Issues](https://github.com/DivHead/fundamentosp/issues)
2. Pregunta en [Discussions](https://github.com/DivHead/fundamentosp/discussions)
3. Contacta directamente a los autores

---

**¡Gracias por tu interés en Fundamentos de Programación!** 🚀

*¿Te fue útil este FAQ? Ayuda compartiendo el proyecto con otros.*
