import { ProductUseCase } from 'src/Aplications/use_case/product.usecase';
import { ProductController } from '../product.controller';
import { Test, TestingModule } from '@nestjs/testing';
import { CreateProductDto } from 'src/Aplications/dto/product.dto';
import { Product } from 'src/Domains/entities/product.entity';

describe('ProductController', () => {
  const mockProductUseCase = {
    create: jest.fn(),
    get: jest.fn(),
    getById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  let controller: ProductController;
  let usecase: typeof mockProductUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductController],
      providers: [
        {
          provide: ProductUseCase,
          useValue: mockProductUseCase,
        },
      ],
    }).compile();

    controller = module.get<ProductController>(ProductController);
    usecase = module.get(ProductUseCase);
  });

  describe('POST /products', () => {
    it('should call productUseCase.create', async () => {
      // Arrange
      const productDto: CreateProductDto = {
        name: 'Mousepad',
        price: 5000,
        stock: 5,
      };

      const productPayload: object = {
        id: 1,
        name: 'Mousepad',
        price: 5000,
        stock: 5,
      };
      const product = new Product();
      Object.assign(product, productPayload);

      usecase.create.mockResolvedValue(product);

      // Action
      const result = await controller.createProduct(productDto);

      // Assert
      expect(result).toStrictEqual(product);
    });
  });

  describe('GET /products', () => {
    it('should return products', async () => {
      // Arrange
      const productPayload: object = {
        id: 1,
        name: 'Mouse',
        price: 5000,
        stock: 5,
      };
      const product = new Product();
      Object.assign(product, productPayload);
      const products: Product[] = [product];

      usecase.get.mockResolvedValue(products);

      // Action
      const result = await controller.getProducts();

      // Assert
      expect(result).toStrictEqual(products);
    });
  });

  describe('GET /products/:id', () => {
    it('should return product', async () => {
      // Arrange
      const productPayload: object = {
        id: 1,
        name: 'Mouse',
        price: 5000,
        stock: 5,
      };
      const product = new Product();
      Object.assign(product, productPayload);

      usecase.getById.mockResolvedValue(product);

      // Action
      const result = await controller.getProductById(1);

      // Assert
      expect(result).toStrictEqual(product);
    });
  });

  describe('PUT /products/:id', () => {
    it('should return updated product', async () => {
      // Arrange
      const productDto: CreateProductDto = {
        name: 'Mousepad edit',
        price: 5000,
        stock: 5,
      };

      const productPayload: object = {
        id: 1,
        name: 'Mousepad edit',
        price: 5000,
        stock: 5,
      };
      const product = new Product();
      Object.assign(product, productPayload);

      usecase.update.mockResolvedValue(product);

      // Action
      const result = await controller.updateProduct(1, productDto);

      // Assert
      expect(result).toStrictEqual(product);
    });
  });

  describe('DELETE /products/:id', () => {
    it('should call productUseCase.delete', async () => {
      const productPayload: object = {
        id: 1,
        name: 'Mousepad',
        price: 5000,
        stock: 5,
      };
      const product = new Product();
      Object.assign(product, productPayload);

      usecase.delete.mockResolvedValue(product);

      // Action
      const result = await controller.delete(1);

      // Assert
      expect(result).toStrictEqual(product);
    });
  });
});
