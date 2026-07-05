import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Producto } from '../../productos/entities/producto.entity';

@Entity('categorias')
export class Categoria {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 150 })
  nombre!: string;

  @Column({ length: 255, nullable: true })
  descripcion?: string;

  @OneToMany(() => Producto, (producto) => producto.categoria)
  productos!: Producto[];
}
