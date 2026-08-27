import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from '../auth.controller';
import { AuthUseCase } from 'src/Aplications/use_case/auth.usecase';
import {
  LoginDto,
  LoginResponseDto,
  RefreshDto,
  RegisterDto,
  VerifyRegisterDto,
  VerifyRegisterResponseDto,
} from 'src/Aplications/dto/auth.dto';

describe('AuthController', () => {
  const mockAuthUseCase = {
    register: jest.fn(),
    verifyRegister: jest.fn(),
    login: jest.fn(),
    refresh: jest.fn(),
  };

  let controller: AuthController;
  let usecase: typeof mockAuthUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthUseCase,
          useValue: mockAuthUseCase,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    usecase = module.get(AuthUseCase);
  });

  describe('POST /auth/register', () => {
    it('should register user', async () => {
      // Arrange
      const registerDto: RegisterDto = {
        name: 'Maudy Sukaiga',
        email: 'maudy@test.id',
        password: 'password1',
      };

      usecase.register.mockResolvedValue({ message: 'OTP Sent' });

      // Action
      const result = await controller.register(registerDto);

      // Assert
      expect(result).toStrictEqual({ message: 'OTP Sent' });
    });
  });

  describe('POST /auth/register/verify', () => {
    it('should verify register', async () => {
      // Arrange
      const verifyRegister: VerifyRegisterDto = {
        email: 'maudy@test.id',
        otp: '878778',
      };

      const verifyRegisterResponseDto: VerifyRegisterResponseDto = {
        name: 'Maudy Sukaiga',
        email: 'maudy@test.id',
        role: 'user',
      };

      usecase.verifyRegister.mockResolvedValue(verifyRegisterResponseDto);

      // Action
      const result = await controller.verifyRegister(verifyRegister);

      // Assert
      expect(result).toStrictEqual(verifyRegisterResponseDto);
    });
  });

  describe('POST /auth/login', () => {
    it('should return token and refreshToken', async () => {
      // Arrange
      const loginDto: LoginDto = {
        email: 'maudy@test.id',
        password: 'password1',
      };

      const loginResponseDto: LoginResponseDto = {
        name: 'Maudy Sukaiga',
        email: 'maudy@test.id',
        role: 'user',
        token: 'token.aiu',
        refreshToken: 'refreshToken.aiu',
      };

      usecase.login.mockResolvedValue(loginResponseDto);

      // Action
      const result = await controller.login(loginDto);

      // Assert
      expect(result).toStrictEqual(loginResponseDto);
    });
  });

  describe('POST /auth/refresh', () => {
    it('should return token', () => {
      // Arrange
      const refreshDto: RefreshDto = {
        refreshToken: 'refreshToken.aiu',
      };

      usecase.refresh.mockReturnValue({ token: 'token.aiu' });

      // Action
      const result = controller.refresh(refreshDto);

      // Assert
      expect(result).toStrictEqual({ token: 'token.aiu' });
    });
  });
});
