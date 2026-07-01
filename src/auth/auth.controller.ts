import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginDTO } from './dto/login';
import { RegisterDto } from './dto/register';
import { AuthGuard } from './guard/auth.guard';
import type { Request } from 'express';
import { RolesGuard } from './guard/roles.guard';
import { Roles } from './decorator/roles.decorator';
import { Role } from './decorator/Roles';
import { Auth } from './decorator/auth.decorators';

interface RequestWithUser extends Request {
  user: { email: string; role: string };
}

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    login(@Body() loginDto:loginDTO) {
        return this.authService.login(loginDto);
    }
    @Post('register')
    register(@Body() registerDto: RegisterDto) {
        return this.authService.register(registerDto);
    }
    @Get("prueba")
    @Auth(Role.ADMIN)
    prueba(@Req() req: RequestWithUser) {
        return this.authService.Prueba(req.user);
    }
}
