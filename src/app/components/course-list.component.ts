import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Curso } from '../models/curso';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <div class="list-heading">
        <div>
          <span class="eyebrow">CATÁLOGO</span>
          <h2>Cursos registrados</h2>
          <p>Selecciona una tarjeta para consultar sus datos.</p>
        </div>
        <span class="count-pill">{{ cursos.length }} cursos</span>
      </div>

      <div *ngIf="cargando" class="state-message">Cargando cursos...</div>
      <div *ngIf="!cargando && error" class="alert alert-danger">{{ error }}</div>
      <div *ngIf="!cargando && !error && cursos.length === 0" class="state-message">
        No hay cursos registrados en la API.
      </div>

      <div class="course-grid" *ngIf="!cargando && !error && cursos.length > 0">
        <article class="course-card" *ngFor="let curso of cursos" (click)="seleccionar.emit(curso)" tabindex="0" (keydown.enter)="seleccionar.emit(curso)">
          <div class="card-topline">
            <span class="course-id">CURSO #{{ curso.id }}</span>
            <span class="status" [class.status-active]="curso.activo" [class.status-inactive]="!curso.activo">
              {{ curso.activo ? 'Activo' : 'Inactivo' }}
            </span>
          </div>
          <h3>{{ curso.nombre }}</h3>
          <p class="teacher">{{ curso.docente }}</p>
          <div class="card-bottom">
            <span>Ver detalles</span>
            <span aria-hidden="true">↗</span>
          </div>
        </article>
      </div>
    </section>
  `
})
export class CourseListComponent {
  @Input() cursos: Curso[] = [];
  @Input() cargando = false;
  @Input() error = '';
  @Output() seleccionar = new EventEmitter<Curso>();
}
