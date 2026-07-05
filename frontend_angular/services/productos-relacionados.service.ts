import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { ICategoria } from '../interfaces/icategoria';
import { IProducto } from '../interfaces/iproducto';

@Injectable({
  providedIn: 'root'
})
export class ProductosRelacionadosService {
  private apiUrl = 'https://localhost:7124/api'; // Dirección base referencial del backend .NET C#

  // Datos mock en memoria para demostración interactiva sin servidor activo
  private categoriasMock: ICategoria[] = [
    { id: 1, nombre: 'Cereales', descripcion: 'Granos secos como maíz, trigo y cebada' },
    { id: 2, nombre: 'Tubérculos', descripcion: 'Raíces y papas de consumo masivo' },
    { id: 3, nombre: 'Leguminosas', descripcion: 'Fréjol, arvejas y lentejas' }
  ];

  private productosMock: IProducto[] = [
    { id: 101, nombre: 'Maíz Amarillo Seco', precioPorQuintal: 16.50, stockQuintales: 450, categoriaId: 1 },
    { id: 102, nombre: 'Papa Súper Chola', precioPorQuintal: 22.00, stockQuintales: 180, categoriaId: 2 },
    { id: 103, nombre: 'Cebada en Grano', precioPorQuintal: 14.20, stockQuintales: 320, categoriaId: 1 },
    { id: 104, nombre: 'Fréjol Canario', precioPorQuintal: 48.00, stockQuintales: 150, categoriaId: 3 }
  ];

  constructor(private http: HttpClient) {}

  // ==========================================
  // PROCEDIMIENTOS CRUD PARA CATEGORÍAS (Padre)
  // ==========================================
  getCategorias(): Observable<ICategoria[]> {
    // Intenta consumir el backend .NET; si falla o no está activo, retorna el mock en memoria
    return this.http.get<ICategoria[]>(`${this.apiUrl}/Categorias`).pipe(
      catchError(() => of(this.categoriasMock))
    );
  }

  saveCategoria(categoria: ICategoria): Observable<ICategoria> {
    if (categoria.id === 0) {
      // Create (Insert)
      return this.http.post<ICategoria>(`${this.apiUrl}/Categorias`, categoria).pipe(
        catchError(() => {
          categoria.id = this.categoriasMock.length > 0 ? Math.max(...this.categoriasMock.map(c => c.id)) + 1 : 1;
          this.categoriasMock.push(categoria);
          return of(categoria);
        })
      );
    } else {
      // Update
      return this.http.put<ICategoria>(`${this.apiUrl}/Categorias/${categoria.id}`, categoria).pipe(
        catchError(() => {
          const index = this.categoriasMock.findIndex(c => c.id === categoria.id);
          if (index !== -1) this.categoriasMock[index] = categoria;
          return of(categoria);
        })
      );
    }
  }

  deleteCategoria(id: number): Observable<boolean> {
    return this.http.delete<any>(`${this.apiUrl}/Categorias/${id}`).pipe(
      map(() => true),
      catchError(() => {
        this.categoriasMock = this.categoriasMock.filter(c => c.id !== id);
        // Cascading Delete simulado: Eliminar productos huérfanos
        this.productosMock = this.productosMock.filter(p => p.categoriaId !== id);
        return of(true);
      })
    );
  }

  // ==========================================
  // PROCEDIMIENTOS CRUD PARA PRODUCTOS (Hijo relacionado)
  // ==========================================
  getProductos(): Observable<IProducto[]> {
    return this.http.get<IProducto[]>(`${this.apiUrl}/Productos`).pipe(
      map(prods => this.rellenarNombresCategoria(prods)),
      catchError(() => {
        return of(this.rellenarNombresCategoria(this.productosMock));
      })
    );
  }

  saveProducto(producto: IProducto): Observable<IProducto> {
    if (producto.id === 0) {
      // Create (Insert)
      return this.http.post<IProducto>(`${this.apiUrl}/Productos`, producto).pipe(
        catchError(() => {
          producto.id = this.productosMock.length > 0 ? Math.max(...this.productosMock.map(p => p.id)) + 1 : 101;
          this.productosMock.push(producto);
          return of(producto);
        })
      );
    } else {
      // Update
      return this.http.put<IProducto>(`${this.apiUrl}/Productos/${producto.id}`, producto).pipe(
        catchError(() => {
          const index = this.productosMock.findIndex(p => p.id === producto.id);
          if (index !== -1) this.productosMock[index] = producto;
          return of(producto);
        })
      );
    }
  }

  deleteProducto(id: number): Observable<boolean> {
    return this.http.delete<any>(`${this.apiUrl}/Productos/${id}`).pipe(
      map(() => true),
      catchError(() => {
        this.productosMock = this.productosMock.filter(p => p.id !== id);
        return of(true);
      })
    );
  }

  // Helper metodológico: Simulación local del SQL JOIN del Backend
  private rellenarNombresCategoria(productos: IProducto[]): IProducto[] {
    return productos.map(p => {
      const cat = this.categoriasMock.find(c => c.id === p.categoriaId);
      return {
        ...p,
        categoriaNombre: cat ? cat.nombre : 'Sin Categoría'
      };
    });
  }
}
