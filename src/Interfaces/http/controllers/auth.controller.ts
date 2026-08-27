import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UsePipes,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import {
  LoginDto,
  LoginResponseDto,
  RefreshDto,
  RefreshResponseDto,
  RegisterDto,
  RegisterResponseDto,
  VerifyRegisterDto,
  VerifyRegisterResponseDto,
} from 'src/Aplications/dto/auth.dto';
import { AuthUseCase } from 'src/Aplications/use_case/auth.usecase';
import { ZodValidationPipe } from 'src/Interfaces/pipes/zod-validation.pipe';
import {
  loginSchema,
  refreshSchema,
  registerSchema,
  verifyRegisterSchema,
} from 'src/Interfaces/validations/auth.validation';

@Controller('auth')
export class AuthController {
  constructor(private readonly authUseCase: AuthUseCase) {}

  @Post('register')
  @ApiOperation({ summary: 'Melakukan registrasi pengguna baru' })
  @ApiOkResponse({
    description: 'Kode OTP dikirimkan',
    type: RegisterResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Validasi gagal' })
  @ApiInternalServerErrorResponse({ description: 'Ada kesalahan di server' })
  @UsePipes(new ZodValidationPipe(registerSchema))
  @HttpCode(HttpStatus.OK)
  async register(@Body() registerDto: RegisterDto) {
    return await this.authUseCase.register(registerDto);
  }

  @Post('register/verify')
  @ApiOperation({ summary: 'Verifikasi register' })
  @ApiCreatedResponse({
    description: 'Pengguna berhasil dibuat',
    type: VerifyRegisterResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Validasi gagal' })
  @ApiInternalServerErrorResponse({ description: 'Ada kesalahan di server' })
  @UsePipes(new ZodValidationPipe(verifyRegisterSchema))
  async verifyRegister(@Body() verifyRegister: VerifyRegisterDto) {
    return await this.authUseCase.verifyRegister(verifyRegister);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login Pengguna' })
  @ApiOkResponse({
    description: 'Pengguna berhasil login',
    type: LoginResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Validasi gagal' })
  @ApiInternalServerErrorResponse({ description: 'Ada kesalahan di server' })
  @UsePipes(new ZodValidationPipe(loginSchema))
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto) {
    return await this.authUseCase.login(loginDto);
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Mendapatkan Token Akses' })
  @ApiOkResponse({
    description: 'Token baru telah berhasil dibuat',
    type: RefreshResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Validasi gagal' })
  @ApiInternalServerErrorResponse({ description: 'Ada kesalahan di server' })
  @UsePipes(new ZodValidationPipe(refreshSchema))
  @HttpCode(HttpStatus.OK)
  refresh(@Body() refreshDto: RefreshDto) {
    return this.authUseCase.refresh(refreshDto);
  }
}
