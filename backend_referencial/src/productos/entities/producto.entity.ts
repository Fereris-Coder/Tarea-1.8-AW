import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Categoria } from '../../categorias/entities/categoria.entity';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 150 })
  nombre!: string;

  @Column({ length: 255, nullable: true })
  descripcion?: string;

  @Column('decimal', { precision: 10, scale: 2 })
  precio!: number;

  @Column('int')
  stock!: number;

  @Column()
  categoriaId!: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.productos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'categoriaId' })
  categoria!: Categoria;
}
