import { Server, Socket, GatewayNamespace } from '@nestjs/websockets';
import { RiderService } from '../service/rider.service';
import { RiderStatus } from '../enums/rider-status.enum';

@GatewayNamespace('/riders')
export class RiderGateway extends GatewayNamespace {
  constructor(private readonly riderService: RiderService) {
    super();
  }

  @UseInterceptors()
  afterInit(namespace: Server) {
    this.logger.log(`Rider namespace initialized: /riders`);
  }

  @SubscribeMessage('updateLocation')
  handleLocationUpdate(@Client() client: Socket, @Payload() data: {
    riderId: string;
    latitude: number;
    longitude: number;
    status?: RiderStatus;
    currentOrderId?: string;
  }) {
    this.riderService.updateLocation({
      riderId: data.riderId,
      latitude: data.latitude,
      longitude: data.longitude,
      status: data.status,
      currentOrderId: data.currentOrderId,
    });

    // Broadcast rider location to all connected clients
    this.server.emit('riderLocation', {
      riderId: data.riderId,
      latitude: data.latitude,
      longitude: data.longitude,
      status: data.status || RiderStatus.Unassigned,
      currentOrderId: data.currentOrderId,
      timestamp: new Date().toISOString(),
    });

    return 'Location updated';
  }

  @SubscribeMessage('subscribeToRider')
  handleSubscribeToRider(@Client() client: Socket, @Payload() data: { riderId: string }) {
    client.join(`rider-${data.riderId}`);
    return `Subscribed to rider ${data.riderId}`;
  }

  @SubscribeMessage('unsubscribeFromRider')
  handleUnsubscribeFromRider(@Client() client: Socket, @Payload() data: { riderId: string }) {
    client.leave(`rider-${data.riderId}`);
    return `Unsubscribed from rider ${data.riderId}`;
  }
}