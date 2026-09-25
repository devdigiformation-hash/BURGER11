# ELEVEN BURGER - Rider Location Tracking Module

## API Endpoints Running on http://localhost:3000

### Rider Location Management

```
PUT /delivery/riders/location
{
  "riderId": "string",
  "latitude": number,
  "longitude": number,
  "status": "unassigned|assigned|accepted|en_route_to_restaurant|picked_up|en_route_to_customer|arrived|delivered|failed_delivery|returned",
  "currentOrderId": "string"
}
```

### Rider Status Transitions

```
PUT /delivery/riders/:riderId/assign
{
  "orderId": "string"
}

PUT /delivery/riders/:riderId/accept

PUT /delivery/riders/:riderId/en-route-restaurant

PUT /delivery/riders/:riderId/picked-up

PUT /delivery/riders/:riderId/en-route-customer

PUT /delivery/riders/:riderId/delivered

PUT /delivery/riders/:riderId/failed-delivery

PUT /delivery/riders/:riderId/returned
```

### Socket.io Events (Namespace: /riders)

```
Event: updateLocation
Payload: {
  riderId: string,
  latitude: number,
  longitude: number,
  status: RiderStatus,
  currentOrderId: string,
  timestamp: string
}

Event: subscribeToRider
Payload: { riderId: string }

Event: unsubscribeFromRider
Payload: { riderId: string }
```

## Rider Status Flow

```
unassigned → assigned → accepted → en_route_to_restaurant → picked_up → 
en_route_to_customer → arrived → delivered

Alternate branch: failed_delivery → returned
```

## Database Models

### Rider Model Fields
- `currentLatitude`: Float (for live GPS tracking)
- `currentLongitude`: Float (for live GPS tracking)  
- `status`: String (current rider status)
- `currentOrderId`: String (currently assigned order ID)
- `totalDeliveries`: Int (counter)
- `totalEarnings`: Float (earnings tracker)

### Order Model Field
- `riderId`: String (assigned rider ID)

## Technology Stack

- **Backend**: NestJS with TypeScript
- **Real-time**: Socket.io over WebSocket
- **Database**: PostgreSQL (via Prisma ORM / direct pg)
- **Monorepo**: pnpm workspaces

## Verification

The module includes:
✅ Rider location update API endpoint
✅ Status transition methods with validation
✅ Real-time Socket.io broadcasting
✅ Rider order assignment tracking
✅ Complete status flow following the spec
✅ Audit-ready design (all state changes trackable)