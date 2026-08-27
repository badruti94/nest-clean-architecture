import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { AbstractUserRepository } from 'src/Domains/repositories/user.repository';
import {
  LoginDto,
  LoginResponseDto,
  RefreshDto,
  RegisterDto,
  VerifyRegisterResponseDto,
  VerifyRegisterDto,
} from '../dto/auth.dto';
import { User } from 'src/Domains/entities/user.entity';
import { PasswordHash } from '../security/password-hash';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import type { StringValue } from 'ms';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { generateOtp } from 'src/Commons/helpers/generator.helper';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AuthUseCase {
  constructor(
    private readonly userRepository: AbstractUserRepository,
    private readonly passwordHash: PasswordHash,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    @Inject('OTP_SERVICE') private readonly client: ClientProxy,
  ) {}

  generateToken(user: User) {
    return this.jwtService.sign({ sub: user.id, role: user.role });
  }
  genererateRefreshToken(user: User) {
    return this.jwtService.sign(
      { sub: user.id, role: user.role },
      {
        secret: this.configService.get<string>('REFRESH_TOKEN_SECRET'),
        expiresIn: this.configService.get<StringValue>(
          'REFRESH_TOKEN_EXPIRES_IN',
          '7d',
        ),
      },
    );
  }

  async register(registerDto: RegisterDto) {
    const user = new User();
    Object.assign(user, registerDto);

    await this.userRepository.verifyUserByEmail(registerDto.email);
    user.password = this.passwordHash.hash(user.password);
    user.role = 'user';

    const otp = generateOtp();
    await this.cacheManager.set(
      `otp:register:${user.email}`,
      {
        user,
        otp,
      },
      5 * 60 * 1000,
    );

    this.client.emit('otp.email', { email: user.email, otp });
    return { message: 'OTP Sent. Please check email' };
  }

  async login(loginDto: LoginDto) {
    const user = await this.userRepository.getByEmail(loginDto.email);
    this.passwordHash.compare(loginDto.password, user.password);

    const token = this.generateToken(user);
    const refreshToken = this.genererateRefreshToken(user);

    const loginReponseDto = new LoginResponseDto({
      ...user,
      token,
      refreshToken,
    });
    return loginReponseDto;
  }

  refresh(refreshDto: RefreshDto) {
    let payload: { sub: string; role: string };
    try {
      const secret = this.configService.get<string>('REFRESH_TOKEN_SECRET');
      payload = this.jwtService.verify(refreshDto.refreshToken, {
        secret,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Invalid refresh token';
      throw new UnauthorizedException('Invalid refresh token', errorMessage);
    }
    const token = this.jwtService.sign({
      sub: payload.sub,
      role: payload.role,
    });
    return { token };
  }

  async verifyRegister(verifyRegisterDto: VerifyRegisterDto) {
    const data = await this.cacheManager.get<{ user: User; otp: string }>(
      `otp:register:${verifyRegisterDto.email}`,
    );
    if (data?.otp !== verifyRegisterDto.otp)
      throw new UnauthorizedException('wrong otp');
    await this.cacheManager.del(`otp:register:${verifyRegisterDto.email}`);

    const user = await this.userRepository.create(data.user);
    return new VerifyRegisterResponseDto(user);
  }
}
