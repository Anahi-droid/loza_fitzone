import { Controller, Post, Get, Body, Query } from '@nestjs/common';
import { ServicesService } from './services.service';
import { CobrosDto } from './dto/cobros.dto';

@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  // POST /services/cobros   — FOR
  @Post('cobros')
  cobros(@Body() cobrosDto: CobrosDto) {
    return this.servicesService.cobros(cobrosDto);
  }

  // GET /services/clases?minutos_disponibles=180&duraciones=45,60,45,30,60  — WHILE
  @Get('clases')
  clases(
    @Query('minutos_disponibles') minutos: string,
    @Query('duraciones') duraciones: string,
  ) {
    return this.servicesService.clases(parseInt(minutos, 10), duraciones);
  }
}