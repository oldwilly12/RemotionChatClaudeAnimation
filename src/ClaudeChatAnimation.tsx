/**
 * REMOTION - Claude Chat Animation
 * 
 * Instalación:
 *   npm create video@latest
 *   (selecciona blank template, luego copia este archivo)
 * 
 * Dependencias adicionales: ninguna (solo Remotion core)
 * 
 * Uso:
 *   - Cambia MESSAGE_TEXT para personalizar el texto animado
 *   - Cambia USER_NAME para el saludo
 *   - Ajusta FPS y DURATION_IN_FRAMES según necesites
 */

import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Img,
  staticFile,
} from "remotion";

// ─── VARIABLES DE CONFIGURACIÓN ───────────────────────────────────────────────
const USER_NAME = "Willy";
const MESSAGE_TEXT = "¿Puedes ayudarme a crear un PRD?";
const TYPING_SPEED = 1; // caracteres por frame (más bajo = más lento)
// ──────────────────────────────────────────────────────────────────────────────

// Colores del tema Claude
const THEME = {
  bg: "#1a1a1a",
  surface: "#262626",
  inputBg: "#2a2a2a",
  border: "#3a3a3a",
  accent: "#E8784A",    // naranja Claude
  textPrimary: "#e8e8e8",
  textSecondary: "#8a8a8a",
  textMuted: "#555",
  keyBg: "#3a3a3a",
  keyText: "#d0d0d0",
};

const ClaudeIcon = ({ size = 40, opacity = 1, rotate = 0 }) => (
  <Img
    src={staticFile("images/Claude_logo.png")}
    width={size}
    height={size}
    style={{ opacity, transform: `rotate(${rotate}deg)`, objectFit: "contain" }}
  />
);

// Tecla individual del teclado
const Key = ({ label, wide = false, extraWide = false }) => (
  <div
    style={{
      background: THEME.keyBg,
      borderRadius: 6,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: wide || extraWide ? 11 : 13,
      fontWeight: 500,
      color: THEME.keyText,
      flex: extraWide ? 3 : wide ? 1.5 : 1,
      height: 40,
      margin: "0 2px",
      boxShadow: "0 2px 0 #111",
    }}
  >
    {label}
  </div>
);

// Fila de teclas
const KeyRow = ({ keys }) => (
  <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
    {keys.map((k, i) =>
      typeof k === "string" ? (
        <Key key={i} label={k} />
      ) : (
        <Key key={i} {...k} />
      )
    )}
  </div>
);

// Teclado completo
const Keyboard = ({ opacity }) => (
  <div
    style={{
      padding: "12px 8px 4px",
      background: "#1f1f1f",
      opacity,
    }}
  >
    {/* Sugerencias */}
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 0,
        marginBottom: 10,
        fontSize: 13,
        color: THEME.textSecondary,
      }}
    >
      <span style={{ flex: 1, textAlign: "center" }}>No</span>
      <span style={{ color: THEME.border }}>|</span>
      <span style={{ flex: 1, textAlign: "center" }}>Y</span>
      <span style={{ color: THEME.border }}>|</span>
      <span style={{ flex: 1, textAlign: "center" }}>Si</span>
    </div>

    <KeyRow keys={["Q","W","E","R","T","Y","U","I","O","P"]} />
    <KeyRow keys={["A","S","D","F","G","H","J","K","L","Ñ"]} />
    <KeyRow keys={[
      { label: "⇧", wide: true },
      "Z","X","C","V","B","N","M",
      { label: "⌫", wide: true }
    ]} />
    <KeyRow keys={[
      { label: "123", wide: true },
      { label: "😊", wide: true },
      { label: "", extraWide: true },
      { label: "↵", wide: true }
    ]} />

    {/* Barra inferior */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        paddingTop: 8,
        paddingBottom: 4,
        paddingLeft: 16,
        paddingRight: 16,
        color: THEME.textSecondary,
        fontSize: 20,
      }}
    >
      <span>🌐</span>
      <span>🎤</span>
    </div>
  </div>
);

// Barra de estado (status bar)
const StatusBar = ({ opacity }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 20px",
      height: 44,
      opacity,
    }}
  >
    <span style={{ fontSize: 15, fontWeight: 600, color: THEME.textPrimary }}>
      11:34
    </span>
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      <span style={{ fontSize: 12, color: THEME.textPrimary }}>▲▲▲▲</span>
      <span style={{ fontSize: 14, color: THEME.textPrimary }}>WiFi</span>
      <span style={{ fontSize: 12, color: THEME.textPrimary }}>🔋</span>
    </div>
  </div>
);

// Barra de navegación superior
const NavBar = ({ opacity }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 16px",
      height: 52,
      opacity,
    }}
  >
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: "50%",
        background: THEME.surface,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: THEME.textPrimary,
        fontSize: 16,
      }}
    >
      ‹
    </div>

    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: 15,
        fontWeight: 600,
        color: THEME.textPrimary,
      }}
    >
      Sonnet 4.6 <span style={{ fontSize: 11, color: THEME.textSecondary }}>∨</span>
    </div>

    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: "50%",
        background: THEME.surface,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 16,
      }}
    >
      👻
    </div>
  </div>
);

// ─── COMPONENTE PRINCIPAL ──────────────────────────────────────────────────────
export const ClaudeChatAnimation = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases de la animación:
  // 0-30:   fade in de la UI
  // 30-60:  pulso del ícono
  // 60-90:  usuario empieza a escribir (cursor aparece)
  // 90+:    texto se va escribiendo letra a letra

  const UI_FADE_DURATION = 30;
  const TYPING_START = 75;

  // Fade in general de la UI
  const uiFade = interpolate(frame, [0, UI_FADE_DURATION], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Rotación suave del asterisco
  const iconRotate = interpolate(frame, [0, 300], [0, 15], {
    extrapolateRight: "clamp",
  });

  // Bounce del ícono al inicio
  const iconScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  // Texto que se escribe: cuántos caracteres mostrar
  const charsToShow =
    frame < TYPING_START
      ? 0
      : Math.min(
          Math.floor((frame - TYPING_START) * TYPING_SPEED),
          MESSAGE_TEXT.length
        );

  const displayedText = MESSAGE_TEXT.slice(0, charsToShow);
  const isTyping = charsToShow < MESSAGE_TEXT.length && frame >= TYPING_START;

  // Cursor parpadeante
  const cursorVisible = frame >= TYPING_START && Math.floor(frame / 15) % 2 === 0;

  // Slide up del input cuando empieza a escribir
  const inputGlow =
    frame >= TYPING_START
      ? interpolate(frame, [TYPING_START, TYPING_START + 20], [0, 1], {
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        background: THEME.bg,
        fontFamily:
          "-apple-system, 'SF Pro Display', 'Helvetica Neue', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 80px",
      }}
    >
      {/* ── Vista Desktop ── */}
      <div
        style={{
          maxWidth: 800,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: uiFade,
        }}
      >
        {/* Ícono y saludo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 60,
          }}
        >
          <div
            style={{
              transform: `scale(${0.5 + iconScale * 0.5})`,
            }}
          >
            <ClaudeIcon size={64} rotate={iconRotate} />
          </div>

          <h1
            style={{
              fontSize: 48,
              fontWeight: 300,
              color: THEME.textPrimary,
              margin: 0,
              letterSpacing: "-1px",
            }}
          >
            Back at it, <span style={{ color: THEME.accent }}>{USER_NAME}</span>
          </h1>
        </div>

        {/* Campo de input */}
        <div style={{ width: "100%", marginBottom: 30 }}>
          <div
            style={{
              background: THEME.inputBg,
              borderRadius: 12,
              padding: "16px 20px",
              border: `1px solid ${
                inputGlow > 0
                  ? `rgba(232, 120, 74, ${inputGlow * 0.6})`
                  : THEME.border
              }`,
              boxShadow:
                inputGlow > 0
                  ? `0 0 ${inputGlow * 20}px rgba(232, 120, 74, ${inputGlow * 0.15})`
                  : "none",
              transition: "box-shadow 0.3s",
            }}
          >
            {/* Texto animado */}
            <div
              style={{
                minHeight: 24,
                fontSize: 16,
                color:
                  charsToShow === 0 ? THEME.textMuted : THEME.textPrimary,
                letterSpacing: "0.1px",
                lineHeight: 1.6,
              }}
            >
              {charsToShow === 0 ? (
                "Type / for skills"
              ) : (
                <>
                  {displayedText}
                  {cursorVisible && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 2,
                        height: 20,
                        background: THEME.accent,
                        marginLeft: 2,
                        borderRadius: 1,
                        verticalAlign: "middle",
                      }}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Botones de opciones */}
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            {
              label: "Learn",
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              ),
            },
            {
              label: "Code",
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6"/>
                  <polyline points="8 6 2 12 8 18"/>
                </svg>
              ),
            },
            {
              label: "Life stuff",
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                  <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                  <line x1="6" y1="1" x2="6" y2="4"/>
                  <line x1="10" y1="1" x2="10" y2="4"/>
                  <line x1="14" y1="1" x2="14" y2="4"/>
                </svg>
              ),
            },
            {
              label: "Write",
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9"/>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
              ),
            },
            {
              label: "Claude's choice",
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="2" x2="12" y2="6"/>
                  <line x1="12" y1="18" x2="12" y2="22"/>
                  <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/>
                  <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
                  <line x1="2" y1="12" x2="6" y2="12"/>
                  <line x1="18" y1="12" x2="22" y2="12"/>
                  <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/>
                  <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
                </svg>
              ),
            },
          ].map((btn) => (
            <button
              key={btn.label}
              style={{
                background: THEME.surface,
                border: `1px solid ${THEME.border}`,
                color: THEME.textSecondary,
                padding: "8px 16px",
                borderRadius: 20,
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              {btn.icon}
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── ROOT PARA REMOTION ────────────────────────────────────────────────────────
/**
 * En tu Root.jsx de Remotion, registra así:
 *
 * import { Composition } from "remotion";
 * import { ClaudeChatAnimation } from "./ClaudeChatAnimation";
 *
 * export const RemotionRoot = () => (
 *   <Composition
 *     id="ClaudeChatAnimation"
 *     component={ClaudeChatAnimation}
 *     durationInFrames={210}   // 7 segundos a 30fps
 *     fps={30}
 *     width={390}
 *     height={844}
 *   />
 * );
 */
