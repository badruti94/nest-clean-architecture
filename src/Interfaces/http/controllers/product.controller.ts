import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import {
  CreateProductDto,
  ProductResponseDto,
  UpdateProductDto,
} from 'src/Aplications/dto/product.dto';
import { ProductUseCase } from 'src/Aplications/use_case/product.usecase';
import { Roles } from 'src/Commons/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/Interfaces/guards/jwt-auth.guard';
import { RolesGuard } from 'src/Interfaces/guards/roles.guard';
import { ZodValidationPipe } from 'src/Interfaces/pipes/zod-validation.pipe';
import {
  createProductSchema,
  updateProductSchema,
} from 'src/Interfaces/validations/product.validation';

@ApiTags('Product')
@Controller('products')
export class ProductController {
  constructor(private readonly productUseCase: ProductUseCase) {}

  @Post()
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Membuat produk baru (Khusus Admin)' })
  @ApiCreatedResponse({
    description: 'Produk berhasil ditambahkan',
    type: ProductResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Validasi gagal' })
  @ApiInternalServerErrorResponse({ description: 'Ada kesalahan di server' })
  @Roles(['admin'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  @UsePipes(new ZodValidationPipe(createProductSchema))
  async createProduct(@Body() productDto: CreateProductDto) {
    return await this.productUseCase.create(productDto);
  }

  @Get()
  @ApiOperation({ summary: 'Mengambil daftar produk' })
  @ApiOkResponse({ description: 'Daftar produk berhasil diambil' })
  @ApiInternalServerErrorResponse({ description: 'Ada kesalahan di server' })
  async getProducts() {
    return await this.productUseCase.get();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Mengambil detail produk berdasarkan ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: ProductResponseDto })
  @ApiNotFoundResponse({ description: 'Produk tidak ditemukan' })
  @ApiInternalServerErrorResponse({ description: 'Ada kesalahan di server' })
  async getProductById(@Param('id', ParseIntPipe) id: number) {
    return await this.productUseCase.getById(id);
  }

  @Put(':id')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Mengubah data produk (Khusus Admin)' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: ProductResponseDto })
  @ApiNotFoundResponse({ description: 'Produk tidak ditemukan' })
  @ApiInternalServerErrorResponse({ description: 'Ada kesalahan di server' })
  async updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateProductSchema))
    productDto: UpdateProductDto,
  ) {
    return await this.productUseCase.update(id, productDto);
  }

  @Delete(':id')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Mengubah data produk (Khusus Admin)' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ description: 'Produk berhasil diubah' })
  @ApiNotFoundResponse({ description: 'Produk tidak ditemukan' })
  @ApiInternalServerErrorResponse({ description: 'Ada kesalahan di server' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.productUseCase.delete(id);
  }
}
