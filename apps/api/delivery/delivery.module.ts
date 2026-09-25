import { Module } from '@nestjs/common';
import { RiderService } from './service/rider.service';
import { RiderController } from './controller/rider.controller';
import { RiderGateway } from './gateways/rider.gateway';
import { RiderStatus } from './enums/rider-status.enum';
import { RiderLocationUpdate } from './dtos/rider-location-update.dto';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [RiderController],
  providers: [RiderService, RiderStatus, RiderLocationUpdate, PrismaService],
  exports: [RiderService],
})
export class DeliveryModule {}