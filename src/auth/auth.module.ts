import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsuarioModule } from 'src/usuario/usuario.module';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants/jwtConstants';

@Module({
  imports: [UsuarioModule, JwtModule.register({
    global: true,
    secret: jwtConstants.secret,
    signOptions: { expiresIn: "1h" },//el signoption es para que el token expire en una hora
  }),],//las configuraciones de jwt se ponen aqui, al ser global el token estara disponible en todos los modulos
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule { }
