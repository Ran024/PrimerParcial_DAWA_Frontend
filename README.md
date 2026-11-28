
http://localhost:4200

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



