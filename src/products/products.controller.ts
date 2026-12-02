import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { NATS_SERVICE } from '../config/index.js';
import { PRODUCT_COMMANDS } from '../common/constants/commands.js';
import { PaginationDto } from '../common/dtos/index.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Controller('products')
export class ProductsController {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) {}

  @Post()
  createProduct(@Body() createProductDto: CreateProductDto) {
    return this.client.send(
      { cmd: PRODUCT_COMMANDS.createProduct },
      { ...createProductDto },
    );
  }

  @Get()
  findAllProducts(@Query() paginationDto: PaginationDto) {
    return this.client.send(
      { cmd: PRODUCT_COMMANDS.findAllProducts },
      { ...paginationDto },
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.client.send({ cmd: PRODUCT_COMMANDS.findOneProduct }, { id });
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string) {
    return this.client.send(
      {
        cmd: PRODUCT_COMMANDS.deleteProduct,
      },
      { id },
    );
  }

  @Patch(':id')
  pathProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    const body = { ...updateProductDto, id };

    return this.client.send(
      { cmd: PRODUCT_COMMANDS.updateProduct },
      { ...body },
    );
  }
}
