import { Controller, Post, Req, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { LoginDTO } from './dto/login.dto';
import type { RegisterDTO } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  register(@Req() req: any, @Body() body: RegisterDTO) {
    return this.authService.register(body);
  }

  @Post('/login')
  login(@Req() req: any, @Body() body: LoginDTO) {
    const email = body.email;
    const password = body.password;
    return this.authService.login(email, password);
  }
}
