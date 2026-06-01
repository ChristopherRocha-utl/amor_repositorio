# 💙 Dedicatoria Sonic para Hilary Fabiana

Una página web interactiva y visual hecha con cariño, dedicada a Hilary Fabiana. Diseño temático Sonic con galería de imágenes, videos Sonadow y música de fondo.

## 🎮 Características

- **Diseño Sonic Temático**: Colores vibrantes, anillos dorados y Green Hill Zone
- **Interactividad**:
  - Spin Dash para acelerar
  - Recolector de anillos animado
  - Frases personalizadas reveladoras
  - Modo nocturno
- **Galería Visual**: Imágenes Sonic en grid con efectos hover
- **Videos Sonadow**: Reproductor de videos FANDUB integrado
- **Música de Fondo**: Sonic Marble Zone OST listo para reproducir
- **Sprite Animado**: CSS-only Sonic silhouette o fanart switch
- **Totalmente Responsive**: Funciona en móvil, tablet y desktop

## 📁 Estructura de Archivos

```
regalo 17 de junio/
├── index.html              # Página principal
├── css/
│   └── diseño.css         # Estilos completos
├── js/
│   └── formulacion.js     # Lógica interactiva
├── images/
│   ├── bckground.jpg      # Fondo de página
│   ├── d9fre0k-...gif     # GIF animado Sonic
│   ├── OIP.jpg - OIP(12).jpg
│   ├── knuckles_...png
│   ├── DIA DE PLAYA FANDUB Latino Sonadow.mp4
│   ├── REMEDIO PARA CALMARSE FANDUB.mp4
│   └── Sonic The Hedgehog OST - Marble Zone.mp3
└── README.md              # Este archivo
```

## 🚀 Despliegue en GitHub Pages

### Paso 1: Crear un repositorio en GitHub
1. Ve a [github.com](https://github.com) y crea una nueva cuenta si no tienes
2. Crea un nuevo repositorio llamado: `regalo-sonix` (o el nombre que prefieras)
3. Marca "Public" para que sea visible
4. No añadas README.md aún (nosotros tenemos uno)

### Paso 2: Subir los archivos
**Opción A: Usar Git en Terminal**
```bash
cd "c:\Users\alero\Downloads\regalo 17 de junio"
git init
git add .
git commit -m "Dedicatoria Sonic para Hilary 💙"
git remote add origin https://github.com/tuusuario/regalo-sonix.git
git branch -M main
git push -u origin main
```

**Opción B: Subir directamente desde GitHub Web**
1. En tu repositorio, haz clic en "Add file" → "Upload files"
2. Sube todos los archivos manteniendo la estructura de carpetas
3. Escribe un mensaje de commit
4. Haz clic en "Commit changes"

### Paso 3: Habilitar GitHub Pages
1. Ve a Settings → Pages (o Settings → General → GitHub Pages)
2. En "Source", selecciona: `main branch`
3. Tu página estará disponible en: `https://tuusuario.github.io/regalo-sonix`

## 🎨 Personalización

### Cambiar Nombre
- Edita `index.html` línea con `Hilary Fabiana` a tu gusto
- Actualiza el título en `<title>`

### Modificar Frases
- Abre `js/formulacion.js`
- Edita el array `reveals`:
```javascript
const reveals = [
  'Tu frase aquí',
  'Otra frase',
  'Y otra más'
];
```

### Cambiar Colores
- Abre `css/diseño.css`
- Edita las variables en `:root` (líneas 1-14)

## 🔧 Requisitos Locales
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (VS Code recomendado)
- Git (si usas terminal)

## 🎬 Notas Técnicas
- Los videos MP4 deben estar en `images/`
- La música OST se reproduce automáticamente cuando se presiona el botón
- Los GIFs se animan al mostrar fanart
- El fondo cambia dinámicamente con tema día/noche

## 💝 Dedicatoria
Hecha con amor para Hilary Fabiana. Que disfrutes esta experiencia interactiva y recuerdes que cada detalle aquí representa lo mucho que te quiero.

---

**Última actualización**: 31 de Mayo, 2026 ⚡
