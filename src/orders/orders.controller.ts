import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Inject,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { ClientProxy } from '@nestjs/microservices';
import { NATS_SERVICE } from '../config/services.js';
import { ORDER_COMMANDS } from '../common/constants/commands.js';
import { PaginationOrderDto } from './dto/pagination-order.dto.js';
import { PaginationDto } from '../common/dtos/pagination.dto.js';
import { StatusDto } from '../common/dtos/status.dto.js';

@Controller('orders')
export class OrdersController {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.client.send(
      { cmd: ORDER_COMMANDS.createOrder },
      createOrderDto,
    );
  }
  @Get()
  findAll(@Query() paginationDto: PaginationOrderDto) {
    return this.client.send(
      { cmd: ORDER_COMMANDS.findAllOrders },
      { ...paginationDto },
    );
  }

  @Get('id/:id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.client.send({ cmd: ORDER_COMMANDS.findOneOrder }, { id });
  }

  @Get(':status')
  findByStatus(
    @Param() statusDto: StatusDto,
    @Query() paginationDto: PaginationDto,
  ) {
    return this.client.send(
      { cmd: ORDER_COMMANDS.findAllOrders },
      { ...paginationDto, status: statusDto.status },
    );
  }

  @Patch(':id')
  changeStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() statusDto: StatusDto,
  ) {
    return this.client.send(
      { cmd: ORDER_COMMANDS.changeOrderStatus },
      { id, status: statusDto.status },
    );
  }
}
