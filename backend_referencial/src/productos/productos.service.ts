import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly repo: Repository<Producto>,
  ) {}

  async create(dto: CreateProductoDto): Promise<Producto> {
    const prod = this.repo.create(dto);
    return this.repo.save(prod);
  }

  async findAll(): Promise<Producto[]> {
    return this.repo.find({ relations: ['categoria'] });
  }

  async findOne(id: number): Promise<Producto> {
    const prod = await this.repo.findOne({ where: { id }, relations: ['categoria'] });
    if (!prod) throw new NotFoundException('Producto no encontrado');
    return prod;
  }

  async update(id: number, dto: Partial<CreateProductoDto>): Promise<Producto> {
    const prod = await this.findOne(id);
    Object.assign(prod, dto);
    return this.repo.save(prod);
  }

  async remove(id: number): Promise<{ message: string }> {
    const prod = await this.findOne(id);
    await this.repo.remove(prod);
    return { message: 'Producto eliminado con exito' };
  }
}
