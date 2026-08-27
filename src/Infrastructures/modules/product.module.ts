import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductTypeOrmEntity } from 'src/Infrastructures/entities/product.entity';
import { ProductRepository } from 'src/Infrastructures/repositories/product.repository';
import { ProductUseCase } from 'src/Aplications/use_case/product.usecase';
import { AbstractProductRepository } from 'src/Domains/repositories/product.repository';
import { ProductController } from 'src/Interfaces/http/controllers/product.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ProductTypeOrmEntity])],
  controllers: [ProductController],
  providers: [
    {
      provide: AbstractProductRepository,
      useClass: ProductRepository,
    },
    ProductUseCase,
  ],
})
export class ProductModule {}
