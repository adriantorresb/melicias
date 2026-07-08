# Melicias 🎴

El juego de cartas que pondrá a prueba tus límites.

## Descripción

Melicias es un juego de cartas web (party game) donde los jugadores se pasan el dispositivo por turnos. Cada jugador roba una carta aleatoria y debe completar el reto o responder la pregunta.

### Categorías

- **Purgatorio** 🟢 - Nivel light, preguntas suaves para calentar
- **Lujuria** 🔴 - Nivel picante, subiendo la temperatura
- **Limbo** 🟣 - Mezcla todas las cartas de todas las categorías

## Stack Tecnológico

- **Framework:** Next.js 14+ (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Animaciones:** Framer Motion
- **Estado:** Zustand (con persistencia en localStorage)
- **Iconos:** Lucide React

## Instalación

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar servidor de producción
npm run start

# Lint
npm run lint
```

## Estructura del Proyecto

```
melicias/
├── app/
│   ├── layout.tsx          # Layout global con metadata
│   ├── page.tsx            # Página de inicio
│   ├── globals.css         # Estilos globales + animaciones humo
│   ├── setup/
│   │   └── page.tsx        # Formulario de jugadores
│   └── game/
│       └── page.tsx        # Pantalla de juego
│
├── components/
│   ├── ui/                 # Componentes reutilizables (Button, Input, Select)
│   ├── home/               # Componentes de la página de inicio
│   ├── players/            # Formulario y lista de jugadores
│   └── game/               # Carta, efecto humo, controles
│
├── data/
│   ├── categories.ts       # Definición de categorías
│   └── cards.ts            # Cartas estáticas por categoría
│
├── types/
│   └── index.ts            # Tipos TypeScript
│
├── store/
│   └── gameStore.ts        # Zustand store (estado de partida)
│
└── lib/
    ├── utils.ts            # Utilidades (cn para clases)
    └── game.ts             # Lógica del juego
```

## Cómo Añadir Cartas

Edita el archivo `data/cards.ts`:

```typescript
{
  id: 'purg-006',              // ID único (categoría-número)
  categoryId: 'purgatorio',    // Categoría: purgatorio, lujuria
  text: 'Tu pregunta aquí',    // Texto de la carta
  genderSpecific: 'male',      // Opcional: male, female, o undefined para todos
}
```

### Variables de Template

Usa `{{nombre}}` en el texto para personalizar con el nombre del jugador actual:

```typescript
{
  id: 'luj-006',
  categoryId: 'lujuria',
  text: '{{nombre}}, describe tu cita ideal',
}
```

## Flujo del Juego

1. **Inicio:** Pantalla de bienvenida con instrucciones
2. **Setup:** Añadir jugadores (nombre + género) y seleccionar categorías
3. **Juego:** Turnos rotativos con cartas aleatorias
4. **Fin:** Cuando se acaban las cartas o el usuario termina la partida

## Características Implementadas

- ✅ Formulario de jugadores con validación
- ✅ Selector de categorías con colores temáticos
- ✅ Cartas aleatorias sin repetir
- ✅ Animación flip 3D de carta
- ✅ Efecto humo híbrido (CSS + partículas)
- ✅ Turnos rotativos entre jugadores
- ✅ Filtrado de cartas por género
- ✅ Estado persistente en localStorage
- ✅ Diseño responsive mobile-first
- ✅ Preparado para futuro sistema de micropagos

## Roadmap (Post-MVP)

- [ ] Panel de administración para gestionar cartas
- [ ] Sistema de autenticación (NextAuth.js o Clerk)
- [ ] Micropagos con Stripe para desbloquear niveles premium
- [ ] Base de datos (Prisma + PostgreSQL o Supabase)
- [ ] Estadísticas de partidas
- [ ] Cartas personalizadas por usuario
- [ ] Modo online multijugador
- [ ] PWA (instalable en móvil)
- [ ] Compartir partida en redes sociales

## Despliegue

El proyecto está preparado para desplegarse en Vercel:

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

## Licencia

Privado - Todos los derechos reservados

## Contacto

Proyecto desarrollado para uso personal.
