import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="app-header">
      <div class="container header-inner">
        <div class="brand-mark">GC</div>
        <div>
          <h1>Gestión de Cursos</h1>
          <p>Administración académica de cursos</p>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .app-header { background: #172554; color: #fff; padding: 1.35rem 0; }
    .header-inner { display:flex; align-items:center; gap:1rem; }
    .brand-mark { width:48px; height:48px; display:grid; place-items:center; border-radius:14px; background:#2563eb; font-weight:800; letter-spacing:.04em; }
    h1 { margin:0; font-size:1.45rem; font-weight:750; }
    p { margin:.2rem 0 0; color:#cbd5e1; font-size:.92rem; }
  `]
})
export class HeaderComponent {}
