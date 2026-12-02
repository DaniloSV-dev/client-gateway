import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { NatsModule } from '../transports/nats.module.js';

@Module({
  controllers: [OrdersController],
  providers: [],
  imports: [NatsModule],
})
export class OrdersModule {}
