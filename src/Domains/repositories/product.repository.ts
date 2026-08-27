import { Product } from '../entities/product.entity';

export abstract class AbstractProductRepository {
  abstract create(product: Product): Promise<Product>;
  abstract get(): Promise<Product[]>;
  abstract update(id: number, product: Product): Promise<Product | null>;
  abstract getById(id: number): Promise<Product | null>;
  abstract delete(id: number): Promise<Product | null>;
}
