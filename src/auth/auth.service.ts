import { UnauthorizedException, BadRequestException, Injectable } from '@nestjs/common';
import { UsuarioService } from 'src/usuario/usuario.service';
import * as bcrypt from 'bcryptjs';
import { loginDTO } from './dto/login';
import { RegisterDto } from './dto/register';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {

    constructor(private readonly usuarioService: UsuarioService,
        private readonly jwtService: JwtService
    ) { }

    

    async login(loginDto:loginDTO) {
      const user = await this.usuarioService.findByEmailWithPassword(loginDto.email);
      if (!user) {
        throw new UnauthorizedException("Email o contraseña incorrecta");
      }
      const isPasswordValid= await bcrypt.compare(loginDto.password,user.password)
        if(!isPasswordValid){
            throw new UnauthorizedException("Email o contraseña incorrecta")
        }
        const payload = { email: user.email , role:user.role};//siempre se usa informacion publica, no poner nada privado porque cualquiera lo puede ver
        const token = await this.jwtService.signAsync(payload);//firmamos el payload con la clave secreta
        return {token,
            email:user.email
        };
    }

    async register(registerDto: RegisterDto) {
        const user = await this.usuarioService.findOneByEmail(registerDto.email);
        if (user) {
            throw new BadRequestException("Usuario ya existe");
        }
        //esta linea de codigo sirve para encriptar la contraseña y son 15 vueltas que da para encriptarla
        registerDto.password = await bcrypt.hash(registerDto.password, 15);

        return this.usuarioService.create(registerDto);
    }

    async Prueba(user){
        return user;
    }
}
