# 🎪 EventSpace — Plataforma de Alquiler de Espacios para Eventos

> Proyecto de desarrollo web. Plataforma estática para explorar, filtrar y consultar espacios disponibles para la realización de eventos, construida con HTML, CSS y JavaScript puro.

---

## 📋 Tabla de Contenidos

1. [Descripción del Proyecto](#descripción-del-proyecto)
2. [Alcance del Proyecto](#alcance-del-proyecto)
3. [Vistas y Páginas](#vistas-y-páginas)
4. [Design System](#design-system)
   - [Paleta de Colores](#paleta-de-colores)
   - [Tipografía](#tipografía)
   - [Iconografía](#iconografía)
5. [Componentes UI Clave](#componentes-ui-clave)
6. [Estructura del Proyecto](#estructura-del-proyecto)
7. [Tipos de Evento](#tipos-de-evento)
8. [Tecnologías](#tecnologías)

---

## 📌 Descripción del Proyecto

**EventSpace** es una plataforma web que facilita la consulta y reserva de espacios físicos para la realización de eventos de todo tipo: sociales, corporativos, culturales, académicos y más.

Los usuarios pueden explorar los espacios disponibles, filtrar por tipo de evento, revisar detalles de cada lugar y simular una solicitud de reserva, todo desde una interfaz clara, visual y fácil de usar.

---

## 🎯 Alcance del Proyecto

Este es un proyecto desarrollado con tecnologías web base. Por ello:

- ✅ Páginas estáticas con HTML, CSS y JavaScript puro
- ✅ Navegación entre vistas con múltiples archivos `.html`
- ✅ Datos de espacios simulados con arreglos/objetos en JS (sin base de datos)
- ✅ Filtros y búsqueda funcionales operando sobre los datos locales
- ✅ Formulario de reserva simulado con validación real en JS
- ❌ Sin autenticación de usuarios
- ❌ Sin backend ni base de datos real
- ❌ Sin frameworks (React, Vue, Angular)

---

## 🖥️ Vistas y Páginas

### 1. 🏠 Home / Landing Page — `index.html`
**Propósito:** Primera impresión. Presentar la plataforma e invitar al usuario a explorar espacios.

**Contiene:**
- Hero section con título, descripción y buscador principal (tipo de evento + número de personas)
- Sección de categorías de eventos (Bodas, Corporativos, Sociales, Culturales, etc.) con iconos
- Grilla de espacios destacados (cards con imagen, nombre y precio)
- Sección de "¿Por qué elegirnos?" con características clave
- Llamada a la acción secundaria: "¿Tenés un espacio? Contáctanos"
- Footer con información de contacto y navegación

---

### 2. 🔍 Explorar Espacios — `explorar.html`
**Propósito:** Permitir al usuario buscar y filtrar todos los espacios disponibles.

**Contiene:**
- Barra de búsqueda por nombre o descripción
- Panel de filtros:
  - Tipo de evento (checkbox o botones de selección)
  - Capacidad (rango con slider o select)
  - Precio máximo por hora
  - Servicios incluidos (WiFi, estacionamiento, cocina, alcohol, etc.)
- Grilla de resultados dinámica (se actualiza con JS al aplicar filtros)
- Contador de resultados encontrados
- Botón para limpiar filtros
- Mensaje de "sin resultados" cuando no hay coincidencias

---

### 3. 📍 Detalle del Espacio — `detalle.html`
**Propósito:** Mostrar toda la información de un espacio seleccionado.

**Contiene:**
- Galería de imágenes del espacio (slider con JS)
- Nombre, descripción completa y características del lugar
- Datos rápidos: capacidad, superficie (m²), ubicación, precio por hora
- Lista de servicios y amenidades incluidas (con iconos)
- Tipos de eventos permitidos (badges/etiquetas)
- Sección de reseñas simuladas (datos estáticos en JS)
- Formulario de consulta / solicitud de reserva (nombre, fecha, tipo de evento, mensaje)
- Sección de espacios similares sugeridos
- Horario maximo para hacer ruido

---

### 4. 📅 Formulario de Reserva — `reserva.html`
**Propósito:** Simular el proceso de solicitud de reserva de un espacio.

**Contiene:**
- Resumen del espacio seleccionado (nombre, imagen, precio)
- Campos del formulario:
  - Nombre completo
  - Correo electrónico
  - Fecha del evento (date picker nativo)
  - Hora de inicio y hora de fin
  - Tipo de evento
  - Número de asistentes
  - Servicios adicionales (checkboxes: decoración, sonido, catering)
  - Mensaje o requerimientos especiales
- Calculadora de precio estimado (se actualiza en tiempo real con JS)
- Botón de envío con validación de campos
- Pantalla de confirmación simulada al enviar (sin backend)

---

### 5. 📞 Contacto — `contacto.html`
**Propósito:** Canal de comunicación general con la plataforma.

**Contiene:**
- Formulario de contacto (nombre, correo, asunto, mensaje)
- Validación de campos con JS
- Información de contacto (teléfono, correo, dirección)
- Mapa embebido (Google Maps iframe)
- Mensaje de confirmación simulado al enviar

---

### 6. ❓ Preguntas Frecuentes — `faq.html`
**Propósito:** Resolver dudas comunes de los usuarios sin necesidad de contacto.

**Contiene:**
- Lista de preguntas y respuestas en formato acordeón (toggle con JS)
- Categorías: reservas, cancelaciones, tipos de evento, servicios incluidos

---

### 7. 🚫 Página 404 — `404.html`
**Propósito:** Página de error amigable cuando la ruta no existe.

**Contiene:**
- Mensaje de error con estilo acorde al diseño
- Botón para volver al inicio

---

## 🎨 Design System

### Paleta de Colores

> Referencia visual: [HueMint Palette](https://huemint.com/brand-3/#palette=2f3840-fffeee-f88d1c-794f12)

| Rol | Nombre | Hex | Uso |
|-----|--------|-----|-----|
| **Fondo principal** | Deep Slate | `#2f3840` | Fondo de página, navbar, footer, secciones oscuras |
| **Texto / Iconos** | Ivory Cream | `#fffeee` | Texto principal, iconos, elementos sobre fondos oscuros |
| **Acento principal** | Amber Orange | `#f88d1c` | Botones CTA, hovers, títulos destacados, links activos, bordes de foco |
| **Fondo de imágenes** | Warm Brown | `#794f12` | Fondo de cards con imagen, badges, placeholders de foto |

#### Uso por Componente

```
Navbar:            fondo #2f3840 | texto #fffeee | link activo/hover #f88d1c
Hero:              fondo #2f3840 | título #f88d1c | subtítulo #fffeee
Botones primarios: fondo #f88d1c | texto #2f3840 | hover: oscurecer levemente
Cards de espacios: fondo imagen #794f12 | texto #fffeee | precio #f88d1c
Footer:            fondo #2f3840 | texto #fffeee | links hover #f88d1c
Badges / etiquetas: fondo #794f12 | texto #fffeee
Inputs / campos:   borde rgba(255,254,238,0.3) | foco #f88d1c | fondo #2f3840
Texto secundario:  rgba(255, 254, 238, 0.6)
```

#### Variables CSS

```css
:root {
  --color-bg:          #2f3840;
  --color-text:        #fffeee;
  --color-accent:      #f88d1c;
  --color-image-bg:    #794f12;

  /* Variantes con opacidad */
  --color-text-muted:  rgba(255, 254, 238, 0.6);
  --color-text-subtle: rgba(255, 254, 238, 0.3);
  --color-accent-soft: rgba(248, 141, 28, 0.15);
}
```

---

### Tipografía

**Fuente principal:** [Lora](https://fonts.google.com/specimen/Lora) — Google Fonts

> Lora es una fuente Serif contemporánea con raíces en la caligrafía. Sus formas moderadas y excelente legibilidad en pantalla transmiten elegancia, calidez y confianza — ideal para una plataforma de eventos.

#### Importar en HTML

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap" rel="stylesheet">
```

#### Escala Tipográfica

```css
body {
  font-family: 'Lora', Georgia, serif;
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text);
  background-color: var(--color-bg);
}

h1 { font-size: clamp(2rem, 5vw, 3.5rem);    font-weight: 700; }
h2 { font-size: clamp(1.5rem, 3vw, 2.5rem);  font-weight: 600; }
h3 { font-size: clamp(1.2rem, 2vw, 1.75rem); font-weight: 600; }
h4 { font-size: 1.2rem;                       font-weight: 500; }
p  { font-size: 1rem;                          font-weight: 400; }

/* Títulos en color acento */
.titulo-acento   { color: var(--color-accent); }

/* Cursiva para citas y nombres de espacios */
.nombre-espacio  { font-style: italic; font-weight: 600; }

/* Labels y botones */
.btn, label      { font-weight: 600; letter-spacing: 0.03em; }

/* Texto secundario */
.texto-muted     { color: var(--color-text-muted); }
```

---

### Iconografía

- **Librería recomendada:** [Lucide Icons](https://lucide.dev/) — via CDN, sin instalación
- **Color por defecto:** `#fffeee`
- **Color activo / hover:** `#f88d1c`
- **Tamaños estándar:** 20px (inline), 24px (navegación), 32px (features), 48px (secciones vacías)

```html
<!-- Incluir antes del cierre del body -->
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
<script>lucide.createIcons();</script>

<!-- Usar en HTML -->
<i data-lucide="calendar"></i>
<i data-lucide="map-pin"></i>
<i data-lucide="users"></i>
```

---

## 🧩 Componentes UI Clave

| Componente | Descripción | Implementación JS |
|---|---|---|
| Navbar | Logo + links de navegación + link activo según página actual | `classList.add('active')` según `location.pathname` |
| SpaceCard | Tarjeta con imagen, nombre, tipo, precio y botón ver más | Función `renderCard(espacio)` que retorna HTML |
| SearchBar | Input con filtrado en tiempo real sobre el array de espacios | Evento `input` + función de filtrado |
| FilterPanel | Checkboxes y selects para cruzar múltiples filtros | Leer valores + `Array.filter()` + rerenderizar |
| ImageSlider | Galería de fotos con botones anterior/siguiente | Índice activo en variable + mostrar imagen correspondiente |
| Acordeón FAQ | Preguntas que se abren/cierran al hacer clic | Toggle de clase `active` + CSS para altura |
| PriceCalc | Calcula precio estimado según horas seleccionadas | Evento `change` en hora inicio/fin + diferencia en horas × precio |
| FormValidator | Valida campos requeridos antes de enviar | Verificar valores vacíos + mostrar mensajes de error inline |
| ConfirmModal | Modal de confirmación al enviar el formulario | Mostrar/ocultar elemento con `display` + overlay de fondo |
| ToastNotif | Notificación breve de éxito o error en pantalla | Crear elemento dinámicamente + `setTimeout` para remover |

---

## 📁 Estructura del Proyecto

```
eventspace/
│
├── index.html              # Home / Landing
├── explorar.html           # Listado y filtrado de espacios
├── detalle.html            # Detalle de un espacio
├── reserva.html            # Formulario de reserva
├── contacto.html           # Contacto
├── faq.html                # Preguntas frecuentes
├── 404.html                # Página de error
│
├── css/
│   ├── variables.css       # Variables de color y tipografía
│   ├── global.css          # Reset y estilos base
│   ├── components.css      # Cards, botones, inputs, badges, modals
│   └── pages/
│       ├── home.css
│       ├── explorar.css
│       ├── detalle.css
│       └── reserva.css
│
├── js/
│   ├── data/
│   │   └── espacios.js     # Array con los objetos de datos de cada espacio
│   ├── components/
│   │   ├── navbar.js       # Marcar link activo según página
│   │   ├── cards.js        # Función renderizadora de SpaceCards
│   │   ├── slider.js       # Lógica de galería de imágenes
│   │   ├── filtros.js      # Búsqueda y filtrado del listado
│   │   ├── calculadora.js  # Calculadora de precio estimado
│   │   └── formulario.js   # Validación y confirmación simulada
│   └── pages/
│       ├── home.js         # Lógica específica del home
│       ├── explorar.js     # Inicializa filtros y cards del listado
│       ├── detalle.js      # Carga el espacio desde URL param + renderiza
│       └── reserva.js      # Lógica del formulario de reserva
│
└── assets/
    ├── images/
    │   ├── espacios/       # Fotos de los espacios
    │   └── ui/             # Imágenes de fondo, hero, etc.
    └── icons/              # SVGs propios si los hubiera
```

#### Ejemplo de estructura de datos en `espacios.js`

```js
const espacios = [
  {
    id: 1,
    nombre: "Salón El Ámbar",
    descripcion: "Espacio versátil con vista al jardín, ideal para eventos íntimos y corporativos.",
    tipo: ["corporativo", "social"],
    capacidad: 80,
    precioHora: 120000,
    superficie: 150,
    ubicacion: "Medellín, Antioquia",
    servicios: ["WiFi", "Estacionamiento", "Cocina", "Aire acondicionado"],
    imagenes: ["assets/images/espacios/amber-1.jpg", "assets/images/espacios/amber-2.jpg"],
    calificacion: 4.7,
    reseñas: [
      { autor: "Laura M.", comentario: "Excelente espacio, muy bien ubicado.", estrellas: 5 },
      { autor: "Carlos R.", comentario: "Perfectas instalaciones para nuestra reunión.", estrellas: 4 }
    ]
  }
  // ... más espacios
];
```

---

## 🎭 Tipos de Evento

Los espacios se clasifican por tipo de evento. Esto afecta los filtros, badges y sugerencias mostradas:

| Tipo | Ícono (Lucide) | Características relevantes |
|---|---|---|
| 🎊 Social / Fiesta | `party-popper` | Pista de baile, barra, decoración |
| 💍 Boda | `heart` | Jardín, terraza, aforo amplio |
| 🏢 Corporativo | `briefcase` | Proyector, WiFi, sala de reunión |
| 🎓 Académico | `graduation-cap` | Auditorio, sillas tipo conferencia |
| 🎨 Cultural / Arte | `palette` | Iluminación especial, paredes blancas |
| 🍽️ Gastronómico | `utensils` | Cocina equipada, zona de degustación |
| 🎤 Show / Concierto | `mic` | Escenario, sistema de sonido |

---

## 🛠️ Tecnologías

| Área | Tecnología |
|---|---|
| **Estructura** | HTML5 semántico |
| **Estilos** | CSS3 con variables, Flexbox y Grid |
| **Interactividad** | JavaScript ES6+ (vanilla, sin frameworks) |
| **Fuentes** | Google Fonts — Lora |
| **Iconos** | Lucide Icons (via CDN) |
| **Mapa** | Google Maps (iframe embed) |


---

## Integrantes
  - Darley Ramirez
  - Jose Jesus Vargas
  
---
