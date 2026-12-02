import { IsEnum, IsOptional } from 'class-validator';

import { PaginationDto } from '../../common/dtos/pagination.dto.js';
import { OrderStatus } from '../enum/order.enum.js';

export class PaginationOrderDto extends PaginationDto {
  @IsOptional()
  @IsEnum(OrderStatus, {
    message: `valid status are ${Object.values(OrderStatus).join(', ')}`,
  })
  status?: OrderStatus;
}
