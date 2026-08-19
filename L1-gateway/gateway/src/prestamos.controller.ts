import { Controller, Get, Headers,UnauthorizedException} from '@nestjs/common';

@Controller('v1/prestamos')
export class PrestamosController {
  @Get()
  async listar(@Headers('authorization') authorization? : String) {
    if (!authorization){
        throw new UnauthorizedException('Falta el header de autorizacion');
    }
    const respuesta = await fetch('http://localhost:3002/prestamos');
    return respuesta.json();
  }
}
