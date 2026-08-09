# AGENTS.md - Notas para Desarrollo con IA

## Estado Actual del Proyecto (Julio 2026)

**MVP completado** con funcionalidad básica operativa. El usuario ha probado la app y menciona que "quedan muchas cosas que pulir pero es una buena base".

### Lo que funciona:
- Flujo completo: Inicio → Setup → Juego
- 3 categorías: Purgatorio, Lujuria, Limbo
- Cartas de ejemplo (5 por categoría)
- Animación flip 3D de carta
- Efecto humo híbrido mejorado (nube central densa + partículas + destellos, color morado #9333ea)
- Efecto fuego morado (#9333ea) en el fondo de pantalla de juego (llamas + partículas + brillo, versión intensificada)
- Nombre del jugador en turno, borde de carta y efecto humo unificados en morado (#9333ea)
- Animación de primera carta al inicio
- Estado persistente en localStorage (por dispositivo/navegador)
- Pantalla inicio detecta partida guardada: ofrece "Continuar" o "Nueva partida"
- Botón "Limpiar todo" en setup para empezar de cero
- Modales propios en lugar de alert()/confirm() del navegador
- Responsive mobile-first

## Decisiones Técnicas Clave

### Stack
- **Next.js 14+ con App Router** (no Pages Router)
- **TypeScript estricto**
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **Zustand** para estado global (con middleware `persist`)
- **clsx + tailwind-merge** para utilidades de clases

### Arquitectura de Datos
- Cartas estáticas en `data/cards.ts` (fácil de editar)
- Categorías en `data/categories.ts`
- Campo `isMixer` en Category para "Limbo" (mezcla todas las cartas)
- Campos `locked` y `price` en Category preparados para micropagos futuros

### Lógica del Juego
- Cartas aleatorias sin repetir (Set de usedCardIds)
- Selector de categorías excluyente: solo se puede elegir una de las tres dificultades
- Filtrado por categoría y género del jugador actual
- Template variables: `{{nombre}}` se reemplaza dinámicamente
- Turnos rotativos: currentPlayerIndex % players.length
- Al terminar partida se guardan jugadores y categoría para "Nueva Ronda"
- Botón "Limpiar todo" es el único que borra jugadores y categoría

### Animaciones
- **CardFlip:** rotación acumulativa de 1080deg (3 vueltas) con easing ease-out
- **SmokeEffect:** 22 partículas durante el giro de carta
- Secuencia: humo → giro 3 vueltas (rápido al inicio, lento al final) → humo disipa

## Cosas a Pulir (Feedback del Usuario)

El usuario no especificó exactamente qué pulir, pero áreas probables:

1. **UX/UI:**
   - Mejorar diseño visual general
   - Añadir más microinteracciones
   - Mejorar feedback visual/sonoro
   - Animaciones más fluidas

2. **Gameplay:**
   - Mejor gestión cuando se acaban las cartas
   - Opción de "saltar" carta sin penalización
   - Timer opcional por carta
   - Sonidos ambientales

3. **Técnico:**
   - Gestos táctiles (swipe para siguiente carta)
   - Optimizar performance en móviles low-end
   - Testing de edge cases
   - Accesibilidad (a11y)

## Próximos Pasos Priorizados

### Corto Plazo (Mejoras inmediatas)
1. Preguntar al usuario qué cosas específicas quiere pulir
2. Añadir más cartas de ejemplo (actualmente solo 5 por categoría)
3. Mejorar la pantalla de "fin de partida"
4. Añadir opción de "reiniciar con mismos jugadores"

### Medio Plazo (Panel Admin)
1. Crear ruta `/admin` protegida
2. CRUD de cartas con formulario
3. CRUD de categorías custom
4. Persistencia en localStorage o migrar a DB

### Largo Plazo (Micropagos)
1. Sistema de autenticación (NextAuth.js recomendado)
2. Base de datos (Prisma + PostgreSQL o Supabase)
3. Stripe Checkout para micropagos
4. Migrar cartas de archivos TS a DB
5. Categorías premium con campo `locked: true`

## Comandos Útiles

```bash
# Desarrollo
npm run dev              # http://localhost:3000

# Build
npm run build            # Build de producción
npm run start            # Servidor de producción

# Calidad
npm run lint             # ESLint

# Despliegue
vercel                   # Deploy a Vercel
```

## Notas sobre la Arquitectura

### Estructura de Archivos
- **Sin `src/` directory:** Todo en la raíz (preferencia de create-next-app)
- **App Router:** Usar `app/` para rutas, no `pages/`
- **Componentes:** Organizados por feature (home, players, game)
- **UI components:** Reutilizables en `components/ui/`

### Estado Global
- Zustand store en `store/gameStore.ts`
- Persistencia automática en localStorage (key: 'melicias-game')
- Acciones: addPlayer, removePlayer, startGame, nextCard, resetGame

### Tipos TypeScript
- Definidos en `types/index.ts`
- `Gender`: 'male' | 'female' | 'other'
- `GamePhase`: 'idle' | 'playing' | 'finished'
- `Card.genderSpecific`: opcional, filtra carta por género

### Estilos
- Tema oscuro por defecto (bg-gray-950)
- Colores de categorías definidos en `data/categories.ts`
- Animaciones CSS en `app/globals.css`
- Touch targets mínimo 44px (mobile-first)

## Problemas Conocidos

1. **Viewport warning:** Ya solucionado moviendo viewport a export separado en layout.tsx
2. **Efecto humo:** Mejorado con nube central densa, partículas variadas y destellos. Usa color de categoría actual.
3. **Cartas limitadas:** Solo hay 10 cartas de ejemplo, el usuario debe añadir más
4. **Sin validación de edad:** El juego tiene contenido adulto pero no verifica edad
5. **Sin modo offline:** Requiere conexión inicial (aunque es estático)

## Futuro: Micropagos

### Arquitectura prevista:
```typescript
// En types/index.ts
interface Category {
  id: string;
  name: string;
  locked?: boolean;      // true = requiere pago
  price?: number;        // precio en céntimos (ej: 99 = 0.99€)
}

// Flujo:
// 1. Usuario ve categoría bloqueada
// 2. Click → Stripe Checkout
// 3. Webhook confirma pago
// 4. Categoría desbloqueada en DB
// 5. Usuario puede seleccionar esa categoría
```

### Tecnologías recomendadas:
- **Auth:** NextAuth.js (más flexible) o Clerk (más fácil)
- **Pagos:** Stripe Checkout (micropagos)
- **DB:** Prisma + PostgreSQL (auto-hosted) o Supabase (managed)
- **Hosting:** Vercel (frontend) + Railway/Render (backend si es necesario)

## Testing

Actualmente sin tests. Recomendaciones:
- **Unit tests:** Vitest para lógica del juego (`lib/game.ts`)
- **Component tests:** React Testing Library para componentes
- **E2E tests:** Playwright para flujos completos
- **Visual regression:** Chromatic o Percy

## Performance

- **Bundle size:** Optimizado con Next.js (code splitting automático)
- **Imágenes:** No hay imágenes actualmente (solo emojis)
- **Animaciones:** Framer Motion es pesado pero necesario para el efecto
- **localStorage:** Estado persistido, cuidado con datos grandes

## Accesibilidad (a11y)

Estado actual:
- ✅ Labels en inputs
- ✅ ARIA labels en botones de iconos
- ⚠️ Falta: navegación por teclado completa
- ⚠️ Falta: screen reader support para animaciones
- ⚠️ Falta: contraste WCAG AAA en algunos colores

## SEO

Estado actual:
- ✅ Metadata básica en layout.tsx
- ⚠️ Falta: Open Graph tags para compartir
- ⚠️ Falta: sitemap.xml
- ⚠️ Falta: robots.txt
- ⚠️ Falta: structured data (JSON-LD)

## Seguridad

- ✅ No hay secrets en código
- ⚠️ Falta: rate limiting (cuando haya backend)
- ⚠️ Falta: validación de edad para contenido adulto
- ⚠️ Falta: CSP headers

## Notas para el Futuro Yo

1. **El usuario quiere:** Juego mobile-first, fácil de usar, con efecto "wow" en las animaciones
2. **Prioridad:** Pulir UX antes de añadir features nuevas
3. **Monetización:** Micropagos por categoría premium (no suscripción)
4. **Despliegue:** Vercel es la opción preferida (gratis y fácil)
5. **Escalabilidad:** Empezar simple (archivos TS) y migrar a DB cuando sea necesario

## Recursos Útiles

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Zustand Docs](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Stripe Checkout Docs](https://stripe.com/docs/checkout)

---

**Última actualización:** Julio 2026
**Versión:** MVP v1.0
