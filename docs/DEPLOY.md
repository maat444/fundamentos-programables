# Desplegar en GitHub Pages

Esta es una guía paso a paso para desplegar tu sitio de Fundamentos de Programación en GitHub Pages.

## Opción 1: Usando GitHub Web Interface (Más Fácil)

### Paso 1: Crear un repositorio
1. Ve a [GitHub.com](https://github.com)
2. Inicia sesión con tu cuenta
3. Haz clic en "New repository"
4. Nombre: `fundamentosp` (o el que prefieras)
5. Descripción: "Documentación web sobre fundamentos de programación"
6. Selecciona "Public"
7. Haz clic en "Create repository"

### Paso 2: Subir los archivos
1. En tu nuevo repositorio, haz clic en "Add file" → "Upload files"
2. Arrastra y suelta todos los archivos de la carpeta `fundamentosp`
3. Escribe un mensaje: "Contenido inicial"
4. Haz clic en "Commit changes"

### Paso 3: Activar GitHub Pages
1. Ve a Settings → Pages
2. En "Source", selecciona:
   - Branch: `main`
   - Folder: `/ (root)`
3. Haz clic en "Save"
4. Espera 1-2 minutos

### Paso 4: ¡Acceder!
Tu sitio estará disponible en:
```
https://tu-usuario.github.io/fundamentosp
```

---

## Opción 2: Usando Git en Terminal (Para Avanzados)

### Paso 1: Preparar Git
```bash
cd c:\Users\Usuario\Desktop\fundamentosp

git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

### Paso 2: Inicializar repositorio local
```bash
git init
git add .
git commit -m "Contenido inicial"
```

### Paso 3: Conectar con GitHub
1. Crea un repositorio en GitHub (ver Opción 1, Paso 1)
2. Copia la URL del repositorio (HTTPS)
3. En terminal:
```bash
git remote add origin https://github.com/tu-usuario/fundamentosp.git
git branch -M main
git push -u origin main
```

### Paso 4: Configurar Pages
1. Ve a Settings → Pages en tu repositorio
2. Selecciona `main` como source
3. Espera 1-2 minutos
4. Tu sitio estará en: `https://tu-usuario.github.io/fundamentosp`

---

## Opción 3: Usar GitHub Desktop (Visual)

### Paso 1: Instalar
1. Descarga [GitHub Desktop](https://desktop.github.com)
2. Instala y abre

### Paso 2: Crear repositorio
1. File → New Repository
2. Name: `fundamentosp`
3. Path: `c:\Users\Usuario\Desktop\fundamentosp`
4. Create Repository

### Paso 3: Publicar
1. Haz clic en "Publish repository"
2. Asegúrate de que "Keep this code private" esté desmarked
3. Haz clic en "Publish Repository"

### Paso 4: Hacer commit
1. Escribe en "Summary": "Contenido inicial"
2. Haz clic en "Commit to main"
3. Haz clic en "Push origin"

### Paso 5: Activar Pages
1. Ve a tu repositorio en GitHub.com
2. Settings → Pages
3. Source: `main`
4. ¡Listo!

---

## Después de Desplegar

### Hacer cambios
1. Modifica los archivos localmente
2. En terminal o GitHub Desktop, haz commit
3. Push a GitHub
4. Los cambios aparecerán en el sitio en 1-2 minutos

### Dominio personalizado (Opcional)
1. Ve a Settings → Pages
2. En "Custom domain", ingresa tu dominio
3. Sigue las instrucciones de DNS
4. ¡Tu sitio estará en tu dominio personalizado!

### HTTPS
GitHub Pages automáticamente proporciona HTTPS gratuitamente.

---

## Consejos

- ✅ Usa siempre URLs relativas en los archivos
- ✅ Mantén la carpeta raíz limpia
- ✅ Crea commits regularmente
- ✅ Escribe mensajes descriptivos
- ✅ Revisa cambios antes de hacer commit

---

## Problemas Comunes

**"El sitio no aparece después de 5 minutos"**
- Verifica que los archivos se hayan subido correctamente
- Comprueba que `index.html` esté en la raíz

**"Me dice 404"**
- Asegúrate de que source sea `main` en Pages
- Verifica que `index.html` exista

**"Los estilos no se cargan"**
- Los links a CSS/JS deben ser relativos: `assets/styles.css`
- No uses rutas absolutas comenzando con `/`

---

## Documentación Oficial

Para más detalles, consulta:
- [GitHub Pages Documentation](https://docs.github.com/es/pages)
- [Configurar tu sitio de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

---

**¡Tu sitio estará en línea en minutos!** 🚀
