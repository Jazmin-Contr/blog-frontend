# 🚀 Blog Frontend

Frontend moderno para el BlogApp Backend desarrollado con React, TypeScript y Tailwind CSS.

## 📋 Requisitos

- Node.js 18+
- npm o yarn
- Backend corriendo en `https://localhost:7291`

## ⚡ Instalación

```bash
# Instalar dependencias
npm install

# Iniciar en desarrollo
npm run dev
```

El frontend estará disponible en: `http://localhost:5173`

## 🔧 Configuración

### Proxy (vite.config.ts)

El proxy está configurado para redirigir `/api` a tu backend:

```typescript
proxy: {
  '/api': {
    target: 'https://localhost:7291',
    changeOrigin: true,
    secure: false
  }
}
```

Si tu backend corre en otro puerto/URL, modifica el `target`.

## 🔐 Endpoints Conectados

| Función | Método | Endpoint |
|---------|--------|----------|
| Login | POST | `/api/Auth/login` |
| Registro | POST | `/api/Auth/register` |
| Perfil | GET | `/api/Auth/profile` |
| Listar Posts | GET | `/api/Posts` |
| Ver Post | GET | `/api/Posts/{id}` |
| Crear Post | POST | `/api/Posts` |
| Editar Post | PUT | `/api/Posts/{id}` |
| Eliminar Post | DELETE | `/api/Posts/{id}` |
| Comentarios por Post | GET | `/api/Comments/post/{postId}` |
| Crear Comentario | POST | `/api/Comments` |
| Eliminar Comentario | DELETE | `/api/Comments/{id}` |
| Listar Autores | GET | `/api/Authors` |
| Crear Autor | POST | `/api/Authors` |
| Eliminar Autor | DELETE | `/api/Authors/{id}` |

## 📱 Funcionalidades

### Públicas (sin login)
- ✅ Ver todos los posts
- ✅ Filtrar por categoría
- ✅ Buscar posts
- ✅ Ver detalle de post
- ✅ Ver comentarios
- ✅ Crear comentarios (anónimos)

### Usuario Autenticado
- ✅ Login / Registro
- ✅ Crear posts
- ✅ Editar posts propios

### Admin
- ✅ Eliminar cualquier post
- ✅ Gestionar autores (CRUD)
- ✅ Eliminar comentarios
- ✅ Aprobar comentarios

## 🎨 Tecnologías

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Tailwind CSS** - Estilos
- **React Router** - Navegación
- **React Query** - Estado del servidor
- **React Hot Toast** - Notificaciones
- **Lucide React** - Iconos
- **Vite** - Build Tool

## 📁 Estructura

```
src/
├── api/           # Llamadas al backend
├── components/    # Componentes reutilizables
├── context/       # Context de React (Auth)
├── hooks/         # Custom hooks
├── pages/         # Páginas/Vistas
├── types/         # Tipos TypeScript
├── App.tsx        # Componente principal
└── main.tsx       # Entry point
```

## 🧪 Pruebas

1. Asegúrate de que el backend esté corriendo
2. Registra un usuario o usa uno existente
3. Crea un autor (necesario para crear posts)
4. Crea tu primer post
5. Comenta en posts

## ⚠️ Solución de Problemas

### Error de CORS
Verifica que el backend tenga configurado CORS para `http://localhost:5173`

### Error de Certificado SSL
El proxy usa `secure: false` para certificados autofirmados

### "No hay autores"
Debes crear al menos un autor antes de crear posts (solo Admin)

## 📦 Build para Producción

```bash
npm run build
```

Los archivos se generan en `/dist`

---

¡Listo para usar! 🎉
