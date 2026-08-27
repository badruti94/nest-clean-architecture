import { InjectRepository } from '@nestjs/typeorm';
import { AbstractProductRepository } from 'src/Domains/repositories/product.repository';
import { ProductTypeOrmEntity } from '../entities/product.entity';
import { Repository } from 'typeorm';
import { Product } from 'src/Domains/entities/product.entity';
import { Injectable, NotFoundException } from '@nestjs/common';
import { entityToDomainArray } from 'src/Commons/helpers/repository.helper';

@Injectable()
export class ProductRepository extends AbstractProductRepository {
  constructor(
    @InjectRepository(ProductTypeOrmEntity)
    private readonly productModel: Repository<ProductTypeOrmEntity>,
  ) {
    super();
  }

  async create(product: Product): Promise<Product> {
    const productEntity = new ProductTypeOrmEntity();
    Object.assign(productEntity, product);
    const saved = await this.productModel.save(productEntity);
    return Object.assign(new Product(), saved);
  }

  async get(): Promise<Product[]> {
    const productEntites = await this.productModel.find();
    return entityToDomainArray(productEntites, Product);
  }

  async getById(id: number): Promise<Product | null> {
    const productEntity = await this.productModel.findOneBy({ id });
    return Object.assign(new Product(), productEntity);
  }

  async update(id: number, product: Product): Promise<Product | null> {
    const productEntity = new ProductTypeOrmEntity();
    Object.assign(productEntity, product);
    const updated = await this.productModel.update(id, productEntity);

    if (!updated.affected)
      throw new NotFoundException('produk tidak ditemukan');

    return await this.getById(id);
  }

  async delete(id: number): Promise<Product | null> {
    const productEntity = await this.getById(id);
    const deleted = await this.productModel.delete({ id });
    if (!deleted.affected)
      throw new NotFoundException('produk tidak ditemukan');

    return productEntity;
  }
}
