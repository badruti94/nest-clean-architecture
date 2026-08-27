import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ description: 'Nama', example: 'Mechanical Keyboard Wireless' })
  name: string;

  @ApiProperty({
    description: 'Deskripsi Produk',
    example: 'Keyboard mechanical 75% RGB',
  })
  description?: string | undefined;

  @ApiProperty({ description: 'Harga produk dalam IDR', example: 850000 })
  price: number;

  @ApiProperty({ description: 'Jumlah stok barang', example: 15 })
  stock: number;
}

export class UpdateProductDto implements Partial<CreateProductDto> {
  @ApiProperty({ description: 'Nama', example: 'Mechanical Keyboard Wireless' })
  name?: string | undefined;

  @ApiProperty({
    description: 'Deskripsi Produk',
    example: 'Keyboard mechanical 75% RGB',
  })
  description?: string | undefined;

  @ApiProperty({ description: 'Harga produk dalam IDR', example: 850000 })
  price?: number | undefined;

  @ApiProperty({ description: 'Jumlah stok barang', example: 15 })
  stock?: number | undefined;
}

export class ProductResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Mechanical Keyboard Wireless' })
  name: string;

  @ApiProperty({ example: 'Keyboard mechanical 75% RGB' })
  description?: string | undefined;

  @ApiProperty({ example: 850000 })
  price: number;

  @ApiProperty({ example: 15 })
  stock: number;
}
