import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosRelacionadosService } from '../services/productos-relacionados.service';
import { ICategoria } from '../interfaces/icategoria';
import { IProducto } from '../interfaces/iproducto';

@Component({
  selector: 'app-mantenimiento-relacionado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mantenimiento-relacionado.component.html',
  styleUrls: ['./mantenimiento-relacionado.component.css']
})
export class MantenimientoRelacionadoComponent implements OnInit {
  categorias: ICategoria[] = [];
  productos: IProducto[] = [];

  // Modelos de formulario
  categoriaModel: ICategoria = { id: 0, nombre: '', descripcion: '' };
  productoModel: IProducto = { id: 0, nombre: '', precioPorQuintal: 0, stockQuintales: 0, categoriaId: 0 };

  // Controladores de UI
  modoEditarCategoria = false;
  modoEditarProducto = false;

  constructor(private service: ProductosRelacionadosService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    // 1. Cargar Categorías (Padre)
    this.service.getCategorias().subscribe(cats => {
      this.categorias = cats;
      // 2. Cargar Productos (Hijo)
      this.service.getProductos().subscribe(prods => {
        this.productos = prods;
      });
    });
  }

  // ==========================================
  // OPERACIONES CRUD: CATEGORÍAS (PADRE)
  // ==========================================
  guardarCategoria(): void {
    if (!this.categoriaModel.nombre.trim()) return;

    this.service.saveCategoria(this.categoriaModel).subscribe(() => {
      this.cancelarCategoria();
      this.cargarDatos();
    });
  }

  seleccionarCategoria(cat: ICategoria): void {
    this.categoriaModel = { ...cat };
    this.modoEditarCategoria = true;
  }

  eliminarCategoria(id: number): void {
    if (confirm('¿Está seguro de eliminar esta categoría? Los productos asociados se desvincularán o eliminarán.')) {
      this.service.deleteCategoria(id).subscribe(() => {
        this.cargarDatos();
      });
    }
  }

  cancelarCategoria(): void {
    this.categoriaModel = { id: 0, nombre: '', descripcion: '' };
    this.modoEditarCategoria = false;
  }

  // ==========================================
  // OPERACIONES CRUD: PRODUCTOS (HIJO RELACIONADO)
  // ==========================================
  guardarProducto(): void {
    if (!this.productoModel.nombre.trim() || this.productoModel.categoriaId === 0) {
      alert('Debe rellenar el nombre del producto y seleccionar una categoría válida.');
      return;
    }

    this.service.saveProducto(this.productoModel).subscribe(() => {
      this.cancelarProducto();
      this.cargarDatos();
    });
  }

  seleccionarProducto(prod: IProducto): void {
    this.productoModel = { ...prod };
    this.modoEditarProducto = true;
  }

  eliminarProducto(id: number): void {
    if (confirm('¿Está seguro de eliminar este producto/cultivo?')) {
      this.service.deleteProducto(id).subscribe(() => {
        this.cargarDatos();
      });
    }
  }

  cancelarProducto(): void {
    this.productoModel = { id: 0, nombre: '', precioPorQuintal: 0, stockQuintales: 0, categoriaId: 0 };
    this.modoEditarProducto = false;
  }
}
