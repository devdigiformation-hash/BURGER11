import {
  Controller,
  Post,
  Body,
  Put,
  Param,
  UseInterceptors,
  UploadedFile,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { RiderService } from './service/rider.service';
import { RiderStatus } from './enums/rider-status.enum';
import { RiderLocationUpdate } from './dtos/rider-location-update.dto';
import { diskStorage } from 'multer';
import { editFileName } from './utils/file-upload.util';

@Controller('delivery')
export class RiderController {
  constructor(private readonly riderService: RiderService) {}

  @Put('riders/location')
  async updateRiderLocation(
    @Body() update: RiderLocationUpdate,
  ) {
    await this.riderService.updateLocation({
      riderId: update.riderId,
      latitude: update.latitude,
      longitude: update.longitude,
      status: update.status,
      currentOrderId: update.currentOrderId,
    });
  }

  @Put('riders/:riderId/assign')
  async assignRiderToOrder(
    @Param('riderId') riderId: string,
    @Body() { orderId }: { orderId: string },
  ) {
    await this.riderService.assignRider(riderId, orderId);
  }

  @Put('riders/:riderId/accept')
  async acceptRider(
    @Param('riderId') riderId: string,
  ) {
    await this.riderService.acceptRider(riderId);
  }

  @Put('riders/:riderId/en-route-restaurant')
  async setEnRouteToRestaurant(
    @Param('riderId') riderId: string,
  ) {
    await this.riderService.setEnRouteToRestaurant(riderId);
  }

  @Put('riders/:riderId/picked-up')
  async setPickedUp(
    @Param('riderId') riderId: string,
  ) {
    await this.riderService.setPickedUp(riderId);
  }

  @Put('riders/:riderId/en-route-customer')
  async setEnRouteToCustomer(
    @Param('riderId') riderId: string,
  ) {
    await this.riderService.setEnRouteToCustomer(riderId);
  }

  @Put('riders/:riderId/delivered')
  async setDelivered(
    @Param('riderId') riderId: string,
  ) {
    await this.riderService.setDelivered(riderId);
  }

  @Put('riders/:riderId/failed-delivery')
  async setFailedDelivery(
    @Param('riderId') riderId: string,
  ) {
    await this.riderService.setFailedDelivery(riderId);
  }

  @Put('riders/:riderId/returned')
  async returnRider(
    @Param('riderId') riderId: string,
  ) {
    await this.riderService.returnRider(riderId);
  }
}