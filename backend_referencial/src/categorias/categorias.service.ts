import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity';
import { CreateCategoriaDto } from './dto/create-categoria.dto';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly repo: Repository<Categoria>,
  ) {}

  async create(dto: CreateCategoriaDto): Promise<Categoria> {
    const cat = this.repo.create(dto);
    return this.repo.save(cat);
  }

  async findAll(): Promise<Categoria[]> {
    return this.repo.find({ relations: ['productos'] });
  }

  async findOne(id: number): Promise<Categoria> {
    const cat = await this.repo.findOne({ where: { id }, relations: ['productos'] });
    if (!cat) throw new NotFoundException('Categoria no encontrada');
    return cat;
  }

  async update(id: number, dto: Partial<CreateCategoriaDto>): Promise<Categoria> {
    const cat = await this.findOne(id);
    Object.assign(cat, dto);
    return this.repo.save(cat);
  }

  async remove(id: number): Promise<{ message: string }> {
    const cat = await this.findOne(id);
    await this.repo.remove(cat);
    return { message: 'Categoria eliminada con exito' };
  }
}
