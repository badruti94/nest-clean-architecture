import {
  CreateProductDto,
  ProductResponseDto,
  UpdateProductDto,
} from '../product.dto';

describe('Product DTO', () => {
  describe('CreateProductDto', () => {
    it('should create CreateProductDto object correctly', () => {
      // Arrange
      const payload: object = {
        name: 'Mousepad',
        description: 'Mousepad murah',
        price: 5000,
        stock: 10,
      };

      // Action
      const productDto = new CreateProductDto();
      Object.assign(productDto, payload);

      // Assert
      expect(productDto.name).toEqual('Mousepad');
      expect(productDto.description).toEqual('Mousepad murah');
      expect(productDto.price).toEqual(5000);
      expect(productDto.stock).toEqual(10);
    });
  });

  describe('UpdateProductDto', () => {
    it('should UpdateProductDto object correctly', () => {
      // Arrange
      const payload: object = {
        name: 'Mousepad edit',
        description: 'Mousepad murah',
        price: 5000,
        stock: 10,
      };

      // Action
      const productDto = new UpdateProductDto();
      Object.assign(productDto, payload);

      // Assert
      expect(productDto.name).toEqual('Mousepad edit');
      expect(productDto.description).toEqual('Mousepad murah');
      expect(productDto.price).toEqual(5000);
      expect(productDto.stock).toEqual(10);
    });
  });

  describe('ProductResponseDto', () => {
    it('should create ProductResponseDto object correctly', () => {
      // Arrange
      const payload: object = {
        id: 1,
        name: 'Mousepad edit',
        description: 'Mousepad murah',
        price: 5000,
        stock: 10,
      };

      // Action
      const productResponseDto = new ProductResponseDto();
      Object.assign(productResponseDto, payload);

      // Assert
      expect(productResponseDto.id).toEqual(1);
      expect(productResponseDto.name).toEqual('Mousepad edit');
      expect(productResponseDto.description).toEqual('Mousepad murah');
      expect(productResponseDto.price).toEqual(5000);
      expect(productResponseDto.stock).toEqual(10);
    });
  });
});
