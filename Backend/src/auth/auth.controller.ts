import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { UserLoginData } from './dtos/userlogin.dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'User login to receive JWT access token' })
  @ApiBody({
    description: 'User login request body',
    schema: {
      example: {
        username: 'k3rn3lpanic',
        password: 'brooo',
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Returned JWT token.',
    schema: {
      example: { access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
    },
  })
  async login(@Body() body: UserLoginData) {
    return this.authService.login(body);
  }
}
