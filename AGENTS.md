# AGENTS.md

## Propósito del proyecto

Completa esta sección antes de implementar las pantallas y el modelo de datos.

- **Nombre de la app** — [TheRestaurant]
- **Objetivo** — [Qué problema resuelve]
- **Usuarios** — [Quiénes usan la app y qué pueden hacer]
- **Flujo principal** — [Qué hace el usuario desde que entra hasta completar su tarea]
- **Entidad principal** — [Qué se crea, consulta, edita o elimina]
- **Autenticación** — [Si se necesita y qué pantallas requieren sesión]
- **Plataformas** — [Android, iOS o web según el alcance]

Usa la arquitectura de `colegio` como referencia. Adapta los nombres de rutas, formularios, campos, colecciones, estilos e imágenes al propósito del nuevo proyecto.

## Base técnica

- Usa Expo, React Native, TypeScript en modo estricto y Expo Router.
- Usa Firebase Authentication si la app requiere cuentas y Cloud Firestore si requiere persistencia en la nube.
- Antes de implementar algo que toque Expo, EAS o React Native, lee la versión mayor de `expo` en `package.json` y consulta `https://docs.expo.dev/versions/v<mayor>.0.0/`. Para otros temas de Expo, usa el índice `https://docs.expo.dev/llms.txt` y abre la guía correspondiente.
- Mantén `expo-router/entry` como punto de entrada. Si configuraste `@/*` en `tsconfig.json`, úsalo para importar módulos desde `src/`.
- Si el proyecto usa npm, instala dependencias compatibles con `npx expo install <paquete>`. Si existe `bun.lock`, usa `bunx expo install <paquete>`.
- Si `android/` e `ios/` se generan con Expo, configura los cambios nativos en `app.json` y mediante plugins de configuración.

## Estructura

```text
assets/
  images/                 Imágenes propias de la app
src/
  app/
    _layout.tsx           Configuración del navegador
    index.tsx             Ruta de entrada
    login.tsx             Inicio de sesión, si aplica
    signup.tsx            Registro, si aplica
    inicio.tsx            Pantalla principal
    <entidad>.tsx         Gestión de la entidad principal, si aplica
  components/             Componentes reutilizables
  constants/              Tema y constantes compartidas
  hooks/                  Hooks reutilizables
  firebase/               Inicialización de Firebase, si aplica
    firebase.ts           Exporta auth y db según lo que use la app
  services/               Acceso a datos cuando varias pantallas lo compartan
app.json
package.json
tsconfig.json
```

Los archivos de `src/app/` forman parte del enrutamiento. Coloca componentes, hooks y lógica compartida fuera de esa carpeta. Crea cada carpeta cuando tenga un uso concreto.

## Navegación

- Define el navegador en `_layout.tsx`. `colegio` usa un Drawer. Reutilízalo si la nueva app necesita un menú lateral para acceder a sus secciones.
- Define en `index.tsx` el destino inicial según el flujo del proyecto. Si hay autenticación, considera el estado de la sesión antes de redirigir.
- Usa `Link`, `router` o `useRouter` de `expo-router` para navegar. Toma los nombres de ruta de los archivos que existan en `src/app/`.
- Si una pantalla requiere sesión, protege también su acceso por URL directa. Muestra en el menú las secciones principales del usuario y ofrece el registro desde el inicio de sesión si el flujo lo requiere.

## Firebase y gestión de datos

- Inicializa Firebase una sola vez en `src/firebase/firebase.ts` con la configuración del nuevo proyecto. Importa `auth` y `db` desde ahí.
- Si el registro requiere un perfil en Firestore, usa el UID de Firebase Authentication como ID del documento. Define cómo recuperar el flujo si se crea la cuenta y falla el guardado del perfil.
- Define los campos, tipos, identificadores y permisos de cada colección según el dominio. Por ejemplo, una app de inventario podría trabajar con `productos`, un código y campos como nombre y stock.
- Si el flujo necesita un CRUD, conserva el patrón de formulario, consulta, edición y eliminación de `colegio`. Usa nombres de acciones que indiquen qué se está gestionando.
- Valida los formularios, muestra el resultado y los errores en pantalla, y evita envíos duplicados mientras se guarda. Distingue entre un registro inexistente y un error de conexión. Pide confirmación antes de eliminar un registro.
- Define permisos de lectura y escritura mediante reglas de Firestore según los usuarios y sus roles.

## Interfaz

- Diseña primero para pantallas móviles. Usa controles accesibles, áreas táctiles cómodas y teclados acordes a cada campo.
- Usa componentes de React Native y `StyleSheet`. Reutiliza colores, tipografías y componentes cuando se repitan.
- Adapta la pantalla de inicio a la tarea más frecuente del usuario. Incluye banners o pantallas informativas cuando aporten al propósito de la app.

## Verificación

- Ejecuta `npx expo lint` y `npx tsc --noEmit` antes de cerrar una tarea. Usa `bunx` si el proyecto usa Bun.
- Prueba la ruta inicial y el flujo principal en las plataformas objetivo.
- Si hay autenticación, verifica el inicio de sesión, el registro cuando aplique y el acceso directo a una ruta protegida.
- Si hay un CRUD, verifica las operaciones habilitadas y los casos de formulario inválido, registro inexistente y error de guardado.