import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriasModule } from './categorias/categorias.module';
import { ProductosModule } from './productos/productos.module';
import { Categoria } from './categorias/entities/categoria.entity';
import { Producto } from './productos/entities/producto.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root', // Coherencia con MAMP/WAMP/XAMPP del profesor
      database: 'SextoApiCultivos',
      entities: [Categoria, Producto],
      synchronize: true, // Crea tablas automaticamente en desarrollo
    }),
    CategoriasModule,
    ProductosModule,
  ],
})
export class AppModule {}
