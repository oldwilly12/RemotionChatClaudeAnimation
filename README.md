# Remotion video — Claude Chat Animation

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

Animación de una interfaz de chat con Claude, creada con Remotion. Simula un usuario escribiendo un mensaje en la app de Claude.

---

## Guía de inicio rápido

### 1. Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm (incluido con Node.js)

### 2. Instalación

Clona el repositorio y luego instala las dependencias:

```console
git clone <url-del-repositorio>
cd <nombre-de-la-carpeta>
npm install
```

### 3. Iniciar el preview

```console
npm run dev
```

Esto abre el Remotion Studio en tu navegador donde puedes ver y previsualizar la animación en tiempo real.

---

## Personalizar la animación

Todas las variables de configuración están al inicio del archivo `src/ClaudeChatAnimation.tsx`, en la sección marcada como **VARIABLES DE CONFIGURACIÓN** (línea ~27):

```ts
// ─── VARIABLES DE CONFIGURACIÓN ───────────────────────────────────────────────
const USER_NAME = "Willy";               // Nombre que aparece en el saludo
const MESSAGE_TEXT = "¿Puedes ayudarme a crear un PRD?"; // Texto que se escribe
const TYPING_SPEED = 1;                  // Velocidad de escritura: caracteres por frame
// ──────────────────────────────────────────────────────────────────────────────
```

| Variable | Descripción | Ejemplo |
|---|---|---|
| `USER_NAME` | Nombre en el saludo "Back at it, ..." | `"Ana"` |
| `MESSAGE_TEXT` | Mensaje que se escribe animado | `"Escribe un correo profesional"` |
| `TYPING_SPEED` | Velocidad de escritura en caracteres por frame. Valores bajos = más lento, valores altos = más rápido | `0.5` (lento) / `3` (rápido) |

### Ajustar duración y FPS

La duración y los FPS se configuran en `src/Root.tsx` dentro del componente `<Composition>`:

```tsx
<Composition
  id="ClaudeChatAnimation"
  component={ClaudeChatAnimation}
  durationInFrames={210}  // Total de frames (210 frames ÷ 30fps = 7 segundos)
  fps={30}                // Frames por segundo
  width={390}             // Ancho del video (px)
  height={844}            // Alto del video (px)
/>
```

---

## Comandos

**Instalar dependencias**

```console
npm install
```

**Iniciar preview**

```console
npm run dev
```

**Exportar el video**

```console
npx remotion render
```

**Actualizar Remotion**

```console
npx remotion upgrade
```

---

## Docs

Aprende más en la [página de fundamentos de Remotion](https://www.remotion.dev/docs/the-fundamentals).

## Help

Ayuda en el [servidor de Discord de Remotion](https://discord.gg/6VzzNDwUwV).

## Issues

¿Encontraste un problema con Remotion? [Reporta un issue aquí](https://github.com/remotion-dev/remotion/issues/new).

## License

Para algunas entidades se requiere una licencia comercial. [Lee los términos aquí](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
