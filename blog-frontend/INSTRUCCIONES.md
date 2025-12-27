# 📋 INSTRUCCIONES PASO A PASO

## 🗂️ Estructura de Carpetas

```
blog-frontend/
│
├── public/                 # Archivos estáticos
│   └── blog.svg           # Icono del sitio
│
├── src/                    # Código fuente
│   ├── api/               # Llamadas al backend
│   │   └── index.ts
│   │
│   ├── components/        # Componentes reutilizables
│   │   ├── Navbar.tsx
│   │   └── PostCard.tsx
│   │
│   ├── context/           # Contexto de React
│   │   └── AuthContext.tsx
│   │
│   ├── hooks/             # Custom hooks (vacío por ahora)
│   │
│   ├── pages/             # Páginas de la aplicación
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── PostDetailPage.tsx
│   │   ├── CreatePostPage.tsx
│   │   └── AuthorsPage.tsx
│   │
│   ├── types/             # Tipos TypeScript
│   │   └── index.ts
│   │
│   ├── App.tsx            # Componente principal
│   ├── main.tsx           # Punto de entrada
│   └── index.css          # Estilos globales
│
├── index.html             # HTML principal
├── package.json           # Dependencias
├── vite.config.ts         # Configuración de Vite
├── tailwind.config.js     # Configuración de Tailwind
├── tsconfig.json          # Configuración de TypeScript
└── postcss.config.js      # Configuración de PostCSS
```

---

## 🚀 PASOS PARA EJECUTAR

### PASO 1: Extraer el ZIP
Extrae el archivo `blog-frontend.zip` en cualquier carpeta de tu computadora.

### PASO 2: Abrir Terminal/CMD
- **Windows**: Abre CMD o PowerShell
- **Mac/Linux**: Abre Terminal

### PASO 3: Navegar a la carpeta
```bash
cd ruta/donde/extrajiste/blog-frontend
```

Por ejemplo:
```bash
# Windows
cd C:\Users\TuUsuario\Downloads\blog-frontend

# Mac/Linux
cd ~/Downloads/blog-frontend
```

### PASO 4: Instalar dependencias
```bash
npm install
```

Espera a que termine (puede tomar 1-2 minutos).

### PASO 5: Verificar la URL del Backend
Abre el archivo `vite.config.ts` y verifica que la URL sea correcta:

```typescript
const BACKEND_URL = 'https://localhost:7291'  // ← Cambia esto si es diferente
```

Si tu backend usa otro puerto (ej: 5000), cámbialo:
```typescript
const BACKEND_URL = 'https://localhost:5000'
```

### PASO 6: Iniciar el Backend
**¡IMPORTANTE!** Antes de iniciar el frontend, asegúrate de que tu backend esté corriendo.

En otra terminal, ve a tu carpeta del backend y ejecuta:
```bash
cd BlogApp
dotnet run
```

Deberías ver algo como:
```
Now listening on: https://localhost:7291
```

### PASO 7: Iniciar el Frontend
En la terminal del frontend, ejecuta:
```bash
npm run dev
```

Deberías ver:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### PASO 8: Abrir en el navegador
Abre tu navegador y ve a:
```
http://localhost:5173
```

---

## 🔧 SOLUCIÓN DE PROBLEMAS

### ❌ "npm: command not found"
Necesitas instalar Node.js:
1. Ve a https://nodejs.org
2. Descarga la versión LTS
3. Instálalo y reinicia la terminal

### ❌ "Error al cargar posts" o pantalla en blanco
Tu backend no está corriendo. Asegúrate de:
1. Ejecutar `dotnet run` en la carpeta del backend
2. Verificar que la URL en `vite.config.ts` sea correcta

### ❌ "CORS error" en la consola
Tu backend necesita permitir CORS. Verifica que en `Program.cs` tengas:
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

### ❌ "Cannot find module..." al hacer npm install
Borra la carpeta node_modules y vuelve a instalar:
```bash
rm -rf node_modules
npm install
```

---

## 📱 FLUJO DE USO

1. **Ver Posts**: La página principal muestra todos los posts
2. **Registrarse**: Click en "Registrarse" → Llena el formulario
3. **Iniciar Sesión**: Click en "Iniciar Sesión" → Ingresa credenciales
4. **Crear Autor** (Admin): Ve a "Autores" → "Nuevo Autor"
5. **Crear Post**: Click en "Crear Post" → Llena el formulario
6. **Comentar**: Entra a un post → Escribe un comentario

---

## 🎨 PERSONALIZACIÓN

### Cambiar colores
Edita `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#3b82f6',  // Color principal
    600: '#2563eb',
    700: '#1d4ed8',
  }
}
```

### Cambiar puerto del frontend
Edita `vite.config.ts`:
```typescript
server: {
  port: 3000,  // Cambia a otro puerto
}
```

---

¡Listo! Si sigues estos pasos, el frontend debería funcionar correctamente. 🎉
