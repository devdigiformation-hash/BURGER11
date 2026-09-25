import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RiderStatus } from '../enums/rider-status.enum';

@Injectable()
export class RiderService {
  private readonly logger = new Logger(RiderService.name);

  constructor(private readonly prisma: PrismaService) {}

  async updateLocation(update: { riderId: string; latitude: number; longitude: number; status?: RiderStatus; currentOrderId?: string }): Promise<void> {
    const { riderId, latitude, longitude, status, currentOrderId } = update;

    await this.prisma.rider.update({
      where: { id: riderId },
      data: {
        currentLatitude: latitude,
        currentLongitude: longitude,
        status: status || RiderStatus.Unassigned,
        currentOrderId,
        updatedAt: new Date(),
      },
    });

    this.logger.log(`Rider ${riderId} location updated: ${latitude}, ${longitude}, status: ${status || RiderStatus.Unassigned}`);
  }

  async assignRider(riderId: string, orderId: string): Promise<void> {
    await this.prisma.rider.update({
      where: { id: riderId },
      data: {
        status: RiderStatus.Assigned,
        currentOrderId: orderId,
      },
    });
  }

  async acceptRider(riderId: string): Promise<void> {
    await this.prisma.rider.update({
      where: { id: riderId },
      data: {
        status: RiderStatus.Accepted,
      },
    });
  }

  async setEnRouteToRestaurant(riderId: string): Promise<void> {
    await this.prisma.rider.update({
      where: { id: riderId },
      data: {
        status: RiderStatus.EnRouteToRestaurant,
      },
    });
  }

  async setPickedUp(riderId: string): Promise<void> {
    await this.prisma.rider.update({
      where: { id: riderId },
      data: {
        status: RiderStatus.PickedUp,
      },
    });
  }

  async setEnRouteToCustomer(riderId: string): Promise<void> {
    await this.prisma.rider.update({
      where: { id: riderId },
      data: {
        status: RiderStatus.EnRouteToCustomer,
      },
    });
  }

  async setDelivered(riderId: string): Promise<void> {
    await this.prisma.rider.update({
      where: { id: riderId },
      data: {
        status: RiderStatus.Delivered,
      },
    });
  }

  async setFailedDelivery(riderId: string): Promise<void> {
    await this.prisma.rider.update({
      where: { id: riderId },
      data: {
        status: RiderStatus.FailedDelivery,
      },
    });
  }

  async returnRider(riderId: string): Promise<void> {
    await this.prisma.rider.update({
      where: { id: riderId },
      data: {
        status: RiderStatus.Returned,
      },
    });
  }
}