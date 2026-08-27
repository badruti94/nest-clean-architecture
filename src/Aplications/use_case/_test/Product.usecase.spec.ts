import { AbstractProductRepository } from 'src/Domains/repositories/product.repository';
import { ProductUseCase } from '../product.usecase';
import { Test, TestingModule } from '@nestjs/testing';
import { CreateProductDto } from 'src/Aplications/dto/product.dto';
import { Product } from 'src/Domains/entities/product.entity';

describe('ProductUseCase', () => {
  const mockProductRepository = {
    create: jest.fn(),
    get: jest.fn(),
    getById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  let usecase: ProductUseCase;
  let productRepository: typeof mockProductRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductUseCase,
        {
          provide: AbstractProductRepository,
          useValue: mockProductRepository,
        },
      ],
    }).compile();

    usecase = module.get<ProductUseCase>(ProductUseCase);
    productRepository = module.get(AbstractProductRepository);
  });

  describe('create', () => {
    it('should create product', async () => {
      // Arrange
      const productDto: CreateProductDto = {
        name: 'Mouse',
        price: 5000,
        stock: 5,
      };
      const product = new Product();
      Object.assign(product, productDto);

      const productPayload: object = {
        id: 1,
        name: 'Mouse',
        price: 5000,
        stock: 5,
      };
      const productResult = new Product();
      Object.assign(productResult, productPayload);

      productRepository.create.mockResolvedValue(productResult);

      // Action
      const result = await usecase.create(productDto);

      // Assert
      expect(result).toStrictEqual(productResult);
      expect(productRepository.create).toHaveBeenCalledWith(product);
    });
  });

  describe('get', () => {
    it('should return products', async () => {
      // Arrange
      const productPayload: object = {
        id: 1,
        name: 'Mouse',
        price: 5000,
        stock: 5,
      };
      const productResult = new Product();
      Object.assign(productResult, productPayload);
      const productsResult: Product[] = [productResult];

      productRepository.get.mockResolvedValue(productsResult);

      // Action
      const result = await usecase.get();

      // Assert
      expect(result).toStrictEqual(productsResult);
      expect(productRepository.get).toHaveBeenCalled();
    });
  });

  describe('getById', () => {
    it('should return product', async () => {
      // Arrange
      const productPayload: object = {
        id: 1,
        name: 'Mouse',
        price: 5000,
        stock: 5,
      };
      const productResult = new Product();
      Object.assign(productResult, productPayload);
      productRepository.getById.mockResolvedValue(productResult);

      // Action
      const result = await usecase.getById(1);

      // Assert
      expect(result).toStrictEqual(productResult);
      expect(productRepository.getById).toHaveBeenCalledWith(1);
    });
  });

  describe('updated', () => {
    it('should return updated product', async () => {
      // Arrange
      const productDto: CreateProductDto = {
        name: 'Mouse edit',
        price: 5000,
        stock: 5,
      };
      const product = new Product();
      Object.assign(product, productDto);

      const productPayload: object = {
        id: 1,
        name: 'Mouse edit',
        price: 5000,
        stock: 5,
      };
      const productResult = new Product();
      Object.assign(productResult, productPayload);

      productRepository.update.mockResolvedValue(productResult);

      // Action
      const result = await usecase.update(1, productDto);

      // Assert
      expect(result).toStrictEqual(productResult);
    });
  });

  describe('delete', () => {
    it('should return deleted product', async () => {
      // Arrange
      const productPayload: object = {
        id: 1,
        name: 'Mouse',
        price: 5000,
        stock: 5,
      };
      const productResult = new Product();
      Object.assign(productResult, productPayload);

      productRepository.delete.mockResolvedValue(productResult);

      // Action
      const result = await usecase.delete(1);

      // Assert
      expect(result).toStrictEqual(productResult);
      expect(productRepository.delete).toHaveBeenCalledWith(1);
    });
  });
});
