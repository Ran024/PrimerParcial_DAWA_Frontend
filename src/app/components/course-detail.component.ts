import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Curso } from '../models/curso';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="detail-backdrop" *ngIf="curso">
      <article class="detail-card">
        <button type="button" class="close-button" aria-label="Cerrar detalle" (click)="cerrar.emit()">×</button>
        <span class="eyebrow">DETALLE DEL CURSO · #{{ curso.id }}</span>
        <h2>{{ curso.nombre }}</h2>
        <p class="detail-description">{{ curso.descripcion || 'Sin descripción registrada.' }}</p>
        <div class="detail-row"><span>Docente</span><strong>{{ curso.docente }}</strong></div>
        <div class="detail-row"><span>Estado</span><strong [class.text-success]="curso.activo" [class.text-secondary]="!curso.activo">{{ curso.activo ? 'Activo' : 'Inactivo' }}</strong></div>
        <div class="detail-note">
          <strong>Información del registro</strong>
          <p>Este detalle muestra únicamente la información del curso recibida desde la API.</p>
        </div>
        <div class="d-flex gap-2 mt-4">
          <button class="btn btn-primary flex-grow-1" (click)="editar.emit(curso)">Editar curso</button>
          <button class="btn btn-outline-danger" (click)="eliminar.emit(curso)">Eliminar</button>
          <button class="btn btn-outline-secondary" (click)="cerrar.emit()">Cerrar</button>
        </div>
      </article>
    </section>
  `
})
export class CourseDetailComponent {
  @Input() curso: Curso | null = null;
  @Output() cerrar = new EventEmitter<void>();
  @Output() editar = new EventEmitter<Curso>();
  @Output() eliminar = new EventEmitter<Curso>();
}
