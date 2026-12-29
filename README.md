# Robert González | Portfolio

Portfolio personal, en español e inglés.

- `/`: servicios para negocios.
- `/solicitar`: encuesta para pedir un proyecto.
- `/panel`: solicitudes recibidas (privado, con contraseña).
- `/portafolio`: experiencia, proyectos y CV, para quien contrata.

**En línea:** [robertgonzalez.lat](https://www.robertgonzalez.lat)

## Stack

React 18, TypeScript, Vite, Tailwind CSS y shadcn/ui.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:8080
npm test
npm run build
```

## Estructura

```
design/personaje/    Capas del personaje, para animarlo
portafolio/          HTML de /portafolio, con su propia vista previa al compartir
public/              Favicon, robots.txt e imagen para compartir
src/
  app/               App y sus pruebas
  assets/            Imágenes, logos de clientes y CV
  components/
    common/          Piezas reutilizables (logo, botón de CV)
    layout/          Navegación y pie
    ui/              Componentes de shadcn/ui
  content/           Datos: contacto, servicios, proyectos y stack
  contexts/          Idioma y servicio elegido
  features/          Una carpeta por sección de la página
  hooks/  lib/       Utilidades
  i18n/              Textos en español e inglés
  pages/             Rutas
  styles/            Estilos globales y colores de marca
```

## Cambios frecuentes

- **CV:** deja un PDF en `src/assets/cv/`. El botón pasa solo de "Pedir mi CV" a "Descargar CV".
- **Personaje animado:** deja el archivo en `src/assets/avatar/`; sustituye al dibujo de la portada.
- **Logos de clientes:** déjalos en `src/assets/clients/`; la barra los detecta sola.
- **Encuesta (`/solicitar`):** preguntas en `src/content/request.ts` y textos en `src/i18n/`. Para recibirlas, mira Panel de solicitudes.
- **Tabla comparativa:** `compare` en `src/i18n/es.ts` y `en.ts`.
- **WhatsApp y enlaces:** `src/content/profile.ts`.
- **Textos:** `src/i18n/es.ts` y `src/i18n/en.ts`.
- **Proyectos de la portada:** `src/content/projects.ts`.
- **Portafolio (`/portafolio`):** datos en `src/content/portfolio.ts` y textos en `portfolio`, dentro de `src/i18n/`.

## Panel de solicitudes

La encuesta guarda cada solicitud en Supabase y `/panel` las muestra. Para conectarlo:

1. Crea un proyecto en supabase.com.
2. En **SQL Editor**, pega y ejecuta `supabase/solicitudes.sql`.
3. En **Authentication > Users > Add user**, crea tu usuario con correo y contraseña.
4. En **SQL Editor**, date permiso con tu correo:
   `insert into public.admins select id from auth.users where email = 'TU_CORREO';`
5. En **Authentication**, desactiva el registro de usuarios nuevos.
6. Copia `.env.example` como `.env.local` y pega la URL y la clave *publishable*. En Vercel, agrega las mismas dos variables.

Para ver el panel con datos de ejemplo, sin conectar nada: `npm run dev` y abre `/panel?demo`.

Opcional: con una clave de web3forms.com en `formKey` (`src/content/profile.ts`), cada solicitud también avisa por correo.
