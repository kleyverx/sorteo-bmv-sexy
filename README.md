# 🎁 Gran Rifa & Contador Aleatorio Interactivo

Aplicación web moderna y reactiva diseñada en **React + TypeScript + Tailwind CSS**, inspirada en el diseño visual de la imagen promocional ("GRAN RIFA"), con soporte completo para dispositivos móviles y pantallas de escritorio.

---

## ✨ Características Principales

- 🎨 **Diseño y Colores Fieles**: Paleta carmesí/magenta vibrante (`#ce124b`, `#9b0833`), acentos azul eléctrico (`#00d2ff`), textos con sombras 3D y brillo neón.
- 🔤 **Tipografías**:
  - **Delight**: Utilizada en subtítulos cursivos ("BMV Sexy") y títulos de celebración.
  - **Acumin Pro / Wide**: Utilizada en el cuerpo, números de la cuadrícula, controles y mensajes.
- 🎰 **Sorteo y Ruleta 100% Aleatoria**:
  - Animación de barrido con desaceleración progresiva tipo ruleta.
  - Iluminación en tiempo real de cada número al pasar.
  - Táchado/marcado de números sorteados con franja neón.
- 🎊 **Efectos de Confeti (@magicui/confetti + canvas-confetti)**:
  - Disparo automático de confeti, fuegos artificiales y cañones laterales al salir el ganador.
- 🔊 **Efectos de Sonido (Web Audio API)**:
  - Ticks mecánicos dinámicos durante el giro.
  - Fanfarria de victoria triunfal al revelar el ganador.
  - Sin dependencias de archivos de audio externos.
- ⚙️ **Panel de Ajustes**:
  - Modificar cantidad de números (por defecto 30, o cualquier cantidad).
  - Modo lista personalizada (ingresar nombres de participantes o números específicos).
  - Ajustar velocidad y duración del suspenso (2s a 10s).
  - Exclusión automática de números ya premiados.
  - Personalizar títulos y mensaje inferior.
- 🏆 **Historial de Ganadores**:
  - Registro de ganadores con hora exacta.
  - Botón para copiar resultados y compartir en WhatsApp/Instagram.
- 📱 **100% Responsive**: Optimizado para verse como una historia de Instagram en móvil y como app de escritorio.

---

## 🚀 Despliegue en Vercel

Este proyecto ya incluye el archivo `vercel.json` configurado para Vite.

### Opción 1: Desplegar desde GitHub / Vercel Dashboard
1. Sube este repositorio a tu cuenta de GitHub.
2. Ingresa a [vercel.com](https://vercel.com) y selecciona **"Add New Project"**.
3. Importa el repositorio. Vercel detectará automáticamente Vite y ejecutará:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Presiona **"Deploy"** y tu sorteo estará online en segundos.

### Opción 2: Desplegar mediante Vercel CLI
```bash
npm i -g vercel
vercel
```

---

## 💻 Ejecución en Local

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Iniciar servidor de desarrollo:
   ```bash
   npm run dev
   ```

3. Compilar para producción:
   ```bash
   npm run build
   ```
