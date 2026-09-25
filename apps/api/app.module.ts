import { Module } from '@nestjs/common';
import { DeliveryModule } from './delivery/delivery.module';
import { CatalogModule } from './catalog/catalog.module';
import { OrdersModule } from './orders/orders.module';
import { KitchenModule } from './kitchen/kitchen.module';
import { InventoryModule } from './inventory/inventory.module';
import { PaymentsModule } from './payments/payments.module';
import { ReportsModule } from './reports/reports.module';
import { AiModule } from './ai/ai.module';
import { NotificationsModule } from './notifications/notifications.module';
import { IntegrationsModule } from './integrations/integrations.module';
import { AuditModule } from './audit/audit.module';

@Module({
  imports: [
    DeliveryModule,
    CatalogModule,
    OrdersModule,
    KitchenModule,
    InventoryModule,
    PaymentsModule,
    ReportsModule,
    AiModule,
    NotificationsModule,
    IntegrationsModule,
    AuditModule,
  ],
})
export class AppModule {}