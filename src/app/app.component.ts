import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Curso, CursoCrear } from './models/curso';
import { CursoService } from './services/curso.service';
import { HeaderComponent } from './components/header.component';
import { FooterComponent } from './components/footer.component';
import { CourseListComponent } from './components/course-list.component';
import { CourseFormComponent } from './components/course-form.component';
import { CourseDetailComponent } from './components/course-detail.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent, CourseListComponent, CourseFormComponent, CourseDetailComponent],
  template: `
    <app-header></app-header>

    <main class="container page-content">
      <section class="intro">
        <div>
          <span class="eyebrow">PANEL DE ADMINISTRACIÓN</span>
          <h2>Administración de cursos</h2>
          <p>Consulta y gestiona los cursos registrados en el sistema.</p>
        </div>
        <div class="total-box">
          <span>Total de cursos</span>
          <strong>{{ cursos.length }}</strong>
        </div>
      </section>

      <div *ngIf="mensaje" class="alert alert-success alert-dismissible">
        {{ mensaje }}
        <button type="button" class="btn-close" aria-label="Cerrar" (click)="mensaje = ''"></button>
      </div>
      <div *ngIf="errorGeneral" class="alert alert-danger">{{ errorGeneral }}</div>

      <div class="content-layout">
        <app-course-list
          [cursos]="cursos"
          [cargando]="cargando"
          [error]="errorLista"
          (seleccionar)="verDetalle($event)">
        </app-course-list>

        <app-course-form
          [cursoEnEdicion]="cursoEnEdicion"
          (guardarCurso)="guardar($event)"
          (cancelarEdicion)="cancelarEdicion()">
        </app-course-form>
      </div>
    </main>

    <app-course-detail
      [curso]="cursoSeleccionado"
      (cerrar)="cursoSeleccionado = null"
      (editar)="prepararEdicion($event)"
      (eliminar)="eliminar($event)">
    </app-course-detail>

    <app-footer></app-footer>
  `
})
export class AppComponent implements OnInit {
  private readonly cursoService = inject(CursoService);

  cursos: Curso[] = [];
  cursoSeleccionado: Curso | null = null;
  cursoEnEdicion: Curso | null = null;
  cargando = false;
  errorLista = '';
  errorGeneral = '';
  mensaje = '';

  ngOnInit(): void {
    this.cargarCursos();
  }

  cargarCursos(): void {
    this.cargando = true;
    this.errorLista = '';
    this.cursoService.obtenerTodos().subscribe({
      next: (data) => { this.cursos = data; this.cargando = false; },
      error: (err) => {
        this.errorLista = 'No fue posible consultar la API. Verifica que el backend esté ejecutándose y que la URL/CORS estén configurados.';
        this.cargando = false;
        console.error(err);
      }
    });
  }

  verDetalle(curso: Curso): void {
    this.cursoService.obtenerPorId(curso.id).subscribe({
      next: (detalle) => this.cursoSeleccionado = detalle,
      error: (err) => { this.errorGeneral = 'No se pudo obtener el detalle del curso.'; console.error(err); }
    });
  }

  guardar(datos: CursoCrear): void {
    this.errorGeneral = '';
    this.mensaje = '';
    if (this.cursoEnEdicion) {
      const id = this.cursoEnEdicion.id;
      this.cursoService.actualizar(id, datos).subscribe({
        next: () => {
          this.mensaje = 'Curso actualizado correctamente.';
          this.cursoEnEdicion = null;
          this.cursoSeleccionado = null;
          this.cargarCursos();
        },
        error: (err) => { this.errorGeneral = 'No se pudo actualizar el curso.'; console.error(err); }
      });
    } else {
      this.cursoService.agregar(datos).subscribe({
        next: () => {
          this.mensaje = 'Curso registrado correctamente.';
          this.cargarCursos();
        },
        error: (err) => { this.errorGeneral = 'No se pudo registrar el curso.'; console.error(err); }
      });
    }
  }

  prepararEdicion(curso: Curso): void {
    this.cursoEnEdicion = curso;
    this.cursoSeleccionado = null;
  }

  cancelarEdicion(): void {
    this.cursoEnEdicion = null;
  }

  eliminar(curso: Curso): void {
    if (!confirm(`¿Deseas eliminar el curso "${curso.nombre}"?`)) return;
    this.cursoService.eliminar(curso.id).subscribe({
      next: () => { this.mensaje = 'Curso eliminado correctamente.'; this.cargarCursos(); },
      error: (err) => { this.errorGeneral = 'No se pudo eliminar el curso.'; console.error(err); }
    });
  }
}
