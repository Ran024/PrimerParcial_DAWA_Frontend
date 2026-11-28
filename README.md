# Gestión de Cursos — Frontend Angular

Frontend de gestión de cursos basado en los requisitos del PDF del proyecto integrador. Está limitado a operaciones propias de cursos: consultar, ver detalle, registrar, actualizar y eliminar.

## Requisitos

- Node.js 24
- npm
- Backend ASP.NET Core Web API ejecutándose

Este proyecto usa Angular 20 con componentes standalone. La versión está fijada en `package.json` mediante rangos `^20.3.0`.

## 1. Abrir el proyecto

Descomprime el ZIP y abre la carpeta `gestion-cursos-angular` en Visual Studio Code.

En la terminal, dentro de esa carpeta, ejecuta:

```bash
npm install
```

## 2. Configurar la dirección de la API

Abre `src/environments/environment.ts` y reemplaza el puerto de ejemplo por el puerto HTTPS real que muestra la terminal al ejecutar el backend con `dotnet run`.

```ts
apiUrl: 'https://localhost:7000/api/cursos'
```

No cambies `/api/cursos`; solo reemplaza `7000` por el puerto real. Si tu backend está usando HTTP, coloca la dirección HTTP correspondiente.

## 3. Habilitar CORS en el backend

Como el navegador bloquea por seguridad las peticiones entre puertos distintos, agrega una política CORS en `Program.cs` del backend. Antes de `var app = builder.Build();`:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularLocal", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

Después de `var app = builder.Build();` y antes de `app.UseAuthorization();`:

```csharp
app.UseCors("AngularLocal");
```

Si Angular se abre desde otro origen/puerto, ajusta `WithOrigins` al origen exacto que muestra el navegador. No uses `AllowAnyOrigin` como solución permanente.

## 4. Ejecutar

Primero inicia el backend desde su carpeta con:

```bash
dotnet run
```

Luego, en la terminal del frontend:

```bash
npm start
```

Abre `http://localhost:4200`.

## Funcionalidades incluidas

- Encabezado con el nombre del sistema y subtítulo.
- Listado de cursos desde `GET /api/cursos`.
- Tarjetas con ID, nombre, docente y estado.
- Al hacer clic en una tarjeta se consulta `GET /api/cursos/{id}` y se abre el detalle con `*ngIf`.
- Formulario con `ngModel` para nombre, docente, descripción y estado.
- Registro con `POST /api/cursos`.
- Actualización con `PUT /api/cursos/{id}`.
- Eliminación con `DELETE /api/cursos/{id}` desde el detalle.
- Pie de página informativo.
- Uso visible de `*ngFor`, `*ngIf`, interpolación, `(click)` y Bootstrap.

## Relación con el PDF

El PDF exige encabezado, lista de cursos, formulario, pie de página, componentes, interpolación, `*ngFor`, `*ngIf`, `(click)`, `ngModel` y Bootstrap. Este frontend incluye esos puntos.

El consumo real mediante `HttpClient` no es obligatorio según el alcance del PDF; se incorpora aquí porque se solicitó expresamente conectar Angular con la API ya desarrollada. No se agregan módulos ajenos a la gestión de cursos como usuarios, login, pagos, reportes o categorías independientes.

## Nota sobre los datos

La interfaz no inventa cursos ni mantiene una lista de prueba: los datos se obtienen de la API. Como el backend utiliza una lista en memoria, los cambios se conservan mientras el backend siga ejecutándose y se reinician al detenerlo.
