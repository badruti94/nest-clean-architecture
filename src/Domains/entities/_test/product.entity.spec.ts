import { Product } from '../product.entity';

describe('Product', () => {
  it('should create Product object correctly', () => {
    // Arrange
    const payload: object = {
      id: 1,
      name: 'Mousepad',
      description: 'Mousepad murah',
      price: 5000,
      stock: 10,
    };

    // Action
    const product = new Product();
    Object.assign(product, payload);

    // Assert
    expect(product.id).toEqual(1);
    expect(product.name).toEqual('Mousepad');
    expect(product.description).toEqual('Mousepad murah');
    expect(product.price).toEqual(5000);
    expect(product.stock).toEqual(10);
  });
});
