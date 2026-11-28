import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Curso, CursoCrear } from '../models/curso';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="panel form-panel">
      <div class="panel-heading">
        <div>
          <span class="eyebrow">{{ cursoEnEdicion ? 'ACTUALIZACIÓN' : 'REGISTRO' }}</span>
          <h2>{{ cursoEnEdicion ? 'Editar curso' : 'Registrar curso' }}</h2>
          <p>{{ cursoEnEdicion ? 'Modifica los datos del curso seleccionado.' : 'Completa los datos para agregar un curso.' }}</p>
        </div>
      </div>

      <form (ngSubmit)="guardar()" #cursoForm="ngForm">
        <div class="mb-3">
          <label for="nombre" class="form-label">Nombre del curso</label>
          <input id="nombre" class="form-control" name="nombre" [(ngModel)]="formulario.nombre" required maxlength="100" placeholder="Ej. Desarrollo Web">
        </div>
        <div class="mb-3">
          <label for="docente" class="form-label">Docente</label>
          <input id="docente" class="form-control" name="docente" [(ngModel)]="formulario.docente" required maxlength="100" placeholder="Nombre del docente">
        </div>
        <div class="mb-3">
          <label for="descripcion" class="form-label">Descripción</label>
          <textarea id="descripcion" class="form-control" name="descripcion" [(ngModel)]="formulario.descripcion" rows="3" placeholder="Descripción breve del curso"></textarea>
        </div>
        <div class="mb-4">
          <label for="activo" class="form-label">Estado del curso</label>
          <select id="activo" class="form-select" name="activo" [(ngModel)]="formulario.activo">
            <option [ngValue]="true">Activo</option>
            <option [ngValue]="false">Inactivo</option>
          </select>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-primary flex-grow-1" type="submit" [disabled]="!cursoForm.valid">
            {{ cursoEnEdicion ? 'Guardar cambios' : 'Agregar curso' }}
          </button>
          <button *ngIf="cursoEnEdicion" class="btn btn-outline-secondary" type="button" (click)="cancelarEdicion.emit()">Cancelar</button>
        </div>
      </form>
    </section>
  `
})
export class CourseFormComponent {
  @Input() cursoEnEdicion: Curso | null = null;
  @Output() guardarCurso = new EventEmitter<CursoCrear>();
  @Output() cancelarEdicion = new EventEmitter<void>();

  formulario: CursoCrear = this.formularioVacio();

  ngOnChanges(): void {
    this.formulario = this.cursoEnEdicion
      ? {
          nombre: this.cursoEnEdicion.nombre,
          descripcion: this.cursoEnEdicion.descripcion ?? '',
          docente: this.cursoEnEdicion.docente,
          activo: this.cursoEnEdicion.activo
        }
      : this.formularioVacio();
  }

  guardar(): void {
    this.guardarCurso.emit({ ...this.formulario });
    if (!this.cursoEnEdicion) this.formulario = this.formularioVacio();
  }

  private formularioVacio(): CursoCrear {
    return { nombre: '', descripcion: '', docente: '', activo: true };
  }
}
