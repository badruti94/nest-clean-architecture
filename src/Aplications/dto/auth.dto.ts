import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ description: 'Nama Pengguna', example: 'Maudy Sukaiga' })
  name: string;

  @ApiProperty({ description: 'Email Pengguna', example: 'maudy@test.id' })
  email: string;

  @ApiProperty({ description: 'Password Pengguna', example: 'password1' })
  password: string;
}

export class LoginDto {
  @ApiProperty({ description: 'Email Pengguna', example: 'maudy@test.id' })
  email: string;

  @ApiProperty({ description: 'Password Pengguna', example: 'password1' })
  password: string;
}

export class LoginResponseDto {
  @ApiProperty({ description: 'Email Pengguna', example: 'maudy@test.id' })
  name: string;

  @ApiProperty({ description: 'Password Pengguna', example: 'password' })
  email: string;

  @ApiProperty({ description: 'Role Pengguna', example: 'user' })
  role: string;

  @ApiProperty({
    description: 'Token Akses untuk mengakses route khusus',
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEuInJvbGUiOiJhZG1pbiIsIalhdCI6MTc4NzgxMjD3MCwiZXhwIjoxNzg3ODE2MjcwfQ.MX2Xf8UR4BGmhWh2u2J-6JlzYlMROWjsYq_JOHSD2H8',
  })
  token: string;

  @ApiProperty({
    description: 'Token untuk mendapatkan token akses tanpa login ulang',
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInJvbGUiOiJhZG1pbiIsImlhdAI6MTc4NzhuMjczNSwiZXhwIjoxNzh4NDE3NTM1fQ.9liwKyjOj1Aa1muzf3niWicpywd7TFiUNIoWLn0GXXU',
  })
  refreshToken: string;

  constructor(payload: LoginResponseDto) {
    this.name = payload.name;
    this.email = payload.email;
    this.role = payload.role;
    this.token = payload.token;
    this.refreshToken = payload.refreshToken;
  }
}

export class RefreshDto {
  @ApiProperty({
    description: 'Token untuk mendapatkan token akses tanpa login ulang',
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInJvbGUiOiJhZG1pbiIsImlhdAI6MTc4NzhuMjczNSwiZXhwIjoxNzh4NDE3NTM1fQ.9liwKyjOj1Aa1muzf3niWicpywd7TFiUNIoWLn0GXXU',
  })
  refreshToken: string;
}

export class VerifyRegisterDto {
  @ApiProperty({ description: 'Email Pengguna', example: 'maudy@test.id' })
  email: string;

  @ApiProperty({
    description: 'OTP yang telah dikirimkan ke email pengguna',
    example: '432878',
  })
  otp: string;
}

export class VerifyRegisterResponseDto {
  @ApiProperty({ description: 'Email Pengguna', example: 'maudy@test.id' })
  name: string;

  @ApiProperty({ description: 'Password Pengguna', example: 'password' })
  email: string;

  @ApiProperty({ description: 'Role Pengguna', example: 'user' })
  role: string;

  constructor(payload: VerifyRegisterResponseDto) {
    this.name = payload.name;
    this.email = payload.email;
    this.role = payload.role;
  }
}

export class RegisterResponseDto {
  @ApiProperty({
    description: 'Pesan pengiriman OTP',
    example: 'OTP Sent. Please check email',
  })
  message: string;
}

export class RefreshResponseDto {
  @ApiProperty({
    description: 'Token Akses untuk mengakses route khusus',
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEuInJvbGUiOiJhZG1pbiIsIalhdCI6MTc4NzgxMjD3MCwiZXhwIjoxNzg3ODE2MjcwfQ.MX2Xf8UR4BGmhWh2u2J-6JlzYlMROWjsYq_JOHSD2H8',
  })
  token: string;
}
