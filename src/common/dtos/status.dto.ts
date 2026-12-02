import { IsEnum, IsOptional } from 'class-validator';
import { OrderStatus, orderStatusList } from '../../orders/enum/order.enum.js';

export class StatusDto {
  @IsOptional()
  @IsEnum(orderStatusList, {
    message: `Posible status values ${Object.values(OrderStatus).join(', ')}`,
  })
  status: OrderStatus;
}
