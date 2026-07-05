export interface IProducto {
  id: number;
  nombre: string;
  precioPorQuintal: number;
  stockQuintales: number;
  categoriaId: number;      // Clave foránea que une ambas tablas
  categoriaNombre?: string; // Propiedad de lectura virtual cargada en el JOIN
}
