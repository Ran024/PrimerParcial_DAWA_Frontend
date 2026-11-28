export interface Curso {
  id: number;
  nombre: string;
  descripcion: string;
  docente: string;
  activo: boolean;
}

export type CursoCrear = Omit<Curso, 'id'>;
