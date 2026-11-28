import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <div class="container">
        Sistema web de gestión de cursos · Proyecto integrador del primer parcial
      </div>
    </footer>
  `,
  styles: [`
    .site-footer { margin-top:4rem; padding:1.4rem 0; border-top:1px solid #e2e8f0; color:#64748b; text-align:center; font-size:.88rem; }
  `]
})
export class FooterComponent {}
