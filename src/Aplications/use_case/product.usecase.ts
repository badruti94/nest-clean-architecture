import { AbstractProductRepository } from 'src/Domains/repositories/product.repository';
import { CreateProductDto, UpdateProductDto } from '../dto/product.dto';
import { Product } from 'src/Domains/entities/product.entity';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductUseCase {
  constructor(private readonly productRepository: AbstractProductRepository) {}

  async create(productDto: CreateProductDto): Promise<Product> {
    const product = new Product();
    Object.assign(product, productDto);

    return await this.productRepository.create(product);
  }

  async get(): Promise<Product[]> {
    return await this.productRepository.get();
  }

  async getById(id: number) {
    return await this.productRepository.getById(id);
  }

  async update(id: number, productDto: UpdateProductDto) {
    const product = new Product();
    Object.assign(product, productDto);

    return await this.productRepository.update(id, product);
  }

  async delete(id: number) {
    return await this.productRepository.delete(id);
  }
}
