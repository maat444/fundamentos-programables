# ⚡ Guía de Inicio Rápido

## Para Windows

### Opción 1: Doble clic (más fácil)
1. Navega a la carpeta `fundamentosp`
2. Haz doble clic en `start-server.bat`
3. Se abrirá automáticamente en tu navegador

### Opción 2: PowerShell
```powershell
cd c:\Users\Usuario\Desktop\fundamentosp
python -m http.server 8000
```
Luego abre: http://localhost:8000

### Opción 3: Abrir directamente
1. Ve a la carpeta `fundamentosp`
2. Haz clic derecho en `index.html`
3. Selecciona "Abrir con" → Tu navegador favorito

---

## Para Mac/Linux

### Opción 1: Script automático
```bash
cd ~/Desktop/fundamentosp
chmod +x start-server.sh
./start-server.sh
```

### Opción 2: Terminal manual
```bash
cd ~/Desktop/fundamentosp
python3 -m http.server 8000
```
Luego abre: http://localhost:8000

---

## En VS Code

1. Abre la carpeta `fundamentosp` en VS Code
2. Instala la extensión "Live Server" (Ritwick Dey)
3. Haz clic derecho en `index.html` → "Open with Live Server"
4. ¡Listo!

---

## En GitHub Pages

1. Crea un repositorio en GitHub
2. Sube los archivos
3. Ve a Settings → Pages → Select Branch `main`
4. Tu sitio estará en: `https://tu-usuario.github.io/fundamentosp`

---

**¿Problemas?**
- Asegúrate de tener Python instalado
- Intenta en un navegador diferente
- Verifica que no haya otro servidor en el puerto 8000

¡Disfruta aprendiendo! 🚀
