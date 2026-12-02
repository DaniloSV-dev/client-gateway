import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { NATS_SERVICE } from '../config/services.js';
import { envs } from '../config/envs.js';

const natsClientModule = ClientsModule.register([
  {
    name: NATS_SERVICE,
    transport: Transport.NATS,
    options: {
      servers: envs.natsServer,
    },
  },
]);

@Module({
  imports: [natsClientModule],
  exports: [natsClientModule],
})
export class NatsModule {}
