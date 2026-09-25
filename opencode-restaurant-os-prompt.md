# MASTER BUILD PROMPT — Pakistan-First Restaurant Operating System
**For: OpenCode (agentic build session)**
**Mode: Long-running, phased, verify-before-claiming-done**

---

## 0. HOW YOU (OPENCODE) SHOULD OPERATE ON THIS PROMPT

This is a large system. Do not attempt to build all of it in one pass and do not describe features you have not actually implemented and run.

Rules for this session:

1. **Work phase by phase.** Build Phase 1 (MVP, defined in §6) completely — schema, API, minimal UI, tests — before touching Phase 2 features. Do not scaffold Phase 2/3 modules "for later"; empty stubs create false confidence.
2. **Never claim a feature works without running it.** After implementing a workflow (e.g. "create order → kitchen ticket → payment"), actually execute it against the local dev database/API and show the real output. If you can't run something (missing service, no network), say so explicitly instead of asserting success.
3. **Ask before big irreversible decisions**, not before small ones. Don't ask permission for variable names or folder layout — decide and proceed. Do ask if you must choose between two materially different data models, payment abstractions, or hosting assumptions I haven't specified.
4. **Every schema change goes through a migration file**, never manual ALTER statements applied ad hoc.
5. **Every state transition (order, kitchen ticket, payment, delivery) must go through the state machine module** — never mutate a `status` column directly from a route handler.
6. **Write the audit log entry in the same transaction** as any sensitive write (refund, void, discount, price change, inventory adjustment, permission change).
7. **At the end of each phase**, produce: (a) what was built, (b) what was verified and how, (c) known gaps, (d) the exact commands to run it locally.
8. Treat every numeric business rule below (tax %, commission %, thresholds) as a **configurable value**, never a hardcoded constant — Pakistan tax/payment rules will change without a rewrite.

---

## 1. PRODUCT ONE-LINER

An AI-assisted, offline-first Restaurant Operating System for Pakistani fast-food/QSR operators — POS + Kitchen/KDS + Inventory/Recipes + Delivery/Riders + CRM + Reporting — that keeps working when the internet doesn't, and that a single owner can run their whole restaurant from.

Menu is **not fixed** to the example items (pizza, burgers, shawarma, etc.) — build a generic catalog engine (categories → products → variants → modifier groups → modifiers → combos) that happens to be seeded with a QSR menu for testing.

---

## 2. ASSUMPTIONS (mark and confirm, don't silently guess elsewhere)

- Single country launch: Pakistan. Currency PKR. Timezone Asia/Karachi. Urdu is a secondary display language, not required for MVP logic.
- No confirmed FBR/PRA digital-invoicing API integration exists yet — build tax as a **configurable rule engine** (rate, inclusive/exclusive, applicable categories, per-branch override) so real integration can be added later without a schema rewrite. Do not claim FBR/PRA compliance.
- Payment gateways (JazzCash, Easypaisa, Raast) are **not yet integrated** — build a `PaymentProvider` interface with a `CashProvider` and `ManualCardProvider` working end-to-end in MVP, and stub adapters for the wallets that fail loudly ("not configured") rather than pretending to charge.
- WhatsApp integration is **not yet connected to a real provider** — build the same adapter pattern; MVP ships with a "log only" provider.
- Single branch for MVP; multi-branch fields exist in schema from day one (every core table carries `branch_id`) but the UI only needs to support one branch cleanly.

If any of these are wrong for the actual deployment target, stop and ask before building the payment/tax/branch layers.

---

## 3. TECH STACK (decided — do not re-litigate mid-build)

| Layer | Choice | Why |
|---|---|---|
| Backend | Node.js + TypeScript, NestJS | modular DI fits the domain-module structure below; large ecosystem in Pakistan/remote talent pool |
| Primary DB | PostgreSQL | relational integrity for orders/inventory/accounting; strong JSONB for flexible modifier/recipe data |
| Cache/queue | Redis + BullMQ | rider dispatch, notification jobs, sync queue processing |
| Realtime | Socket.io (WebSocket, polling fallback) | KDS, dispatch map, order hub all need push updates |
| POS local store | SQLite (via better-sqlite3) or embedded WatermelonDB, wrapped by a sync engine | offline-first requirement in §9 |
| Frontend (dashboard, POS web) | React + TypeScript + Vite, Tailwind | fast, testable, works for touch POS and admin dashboard from one design system |
| Mobile (rider app, future) | React Native | share types/business logic with web via a shared `packages/core` |
| File/image storage | S3-compatible (MinIO locally, S3 in prod) | menu images, receipts, proof-of-delivery photos |
| Search | Postgres full-text initially; swap to Meilisearch only if product/customer search proves too slow | avoid premature infra |
| AI layer | Server-side "tools" module calling an LLM API with read-only semantic views (see §10) | never let AI query prod tables directly |
| Monorepo tool | pnpm workspaces + Turborepo | shared types across backend/frontend/mobile |

Do not introduce GraphQL, microservices, or Kubernetes for MVP — this is a modular monolith that can be split later. Optimize for one team shipping fast, not for hypothetical scale.

---

## 4. MONOREPO LAYOUT

```
apps/
  api/                # NestJS backend (modular monolith)
  pos-web/             # React POS terminal app (offline-capable)
  admin-web/           # React owner/manager dashboard
  kds-web/             # React kitchen display app
  rider-app/           # React Native (Phase 2+)
packages/
  core-types/          # shared TS types/DTOs/enums (Order, Product, states...)
  ui/                  # shared design system components (Tailwind-based)
  sync-engine/         # offline sync client used by pos-web
  domain-rules/        # pure business logic: pricing, tax calc, combo eligibility, food cost — framework-free, unit-testable
infra/
  docker/              # local dev: postgres, redis, minio
  migrations/          # Prisma or Knex/Kysely migrations (pick one, do not mix)
docs/
  adr/                 # architecture decision records for anything you decide that isn't in this doc
```

Pick **Prisma** for the ORM/migrations unless you have a strong reason not to — it keeps schema, types, and migrations in one place, which matters for a solo/small-team build.

---

## 5. DOMAIN MODULES (NestJS modules, one per bounded context)

`auth`, `organizations`, `branches`, `catalog` (products/variants/modifiers/combos), `pos`, `orders`, `kitchen`, `inventory`, `recipes`, `purchasing`, `suppliers`, `delivery`, `riders`, `customers`, `loyalty`, `staff`, `finance` (expenses, cash drawer, accounting foundation), `payments`, `reports`, `ai`, `notifications`, `integrations`, `audit`.

Dependency rule: `orders` depends on `catalog`, `inventory`, `customers`, `payments` — never the reverse. `ai` and `reports` are **read-only consumers** of everything else; they must not own writes to any other domain's tables.

---

## 6. MVP SCOPE (Phase 1 — build this fully before anything else)

Build, in this order, each with working API + minimal UI + tests before moving to the next:

1. **Auth + RBAC** — users, roles, permissions (module/action level per §Role table below), PIN login for POS, JWT for web.
2. **Catalog** — categories, products, variants, modifier groups/modifiers, combos. Seed with the sample QSR menu.
3. **Orders + state machine** (§8) for dine-in/takeaway/delivery/phone, covering the full lifecycle from draft to completed/cancelled/refunded.
4. **POS terminal (web)** — category sidebar, product grid, cart, hold/recall, send to kitchen, payment, receipt print (58mm/80mm templates), works offline per §9.
5. **KDS** — station routing, ticket states (new/preparing/delayed/ready/completed), elapsed-time display.
6. **Inventory + Recipes** — ingredient-level stock, recipe/BOM per product, automatic deduction on order completion, low-stock alerts.
7. **Payments** — cash + manual card recorded via the provider abstraction; split/partial payment support; refund/void with audit log and approval permission.
8. **Customers (basic CRM)** — profile, order history, phone lookup for quick POS recall.
9. **Delivery/riders (basic)** — rider profiles, manual assignment, status transitions (assigned → picked up → delivered), cash-to-collect tracking.
10. **Cash drawer + shift** — open/close shift, opening/closing cash, discrepancy flag.
11. **Reports (core set)** — daily sales, product sales, payment method breakdown, cashier/shift report, exportable to CSV.
12. **Audit logging** — wired into every sensitive action from day one, not bolted on later.
13. **Owner dashboard (minimal)** — today's sales, order status counts, low stock, top products; the "one screen" experience described in §14 below, at MVP scope.

Explicitly **out of scope for Phase 1**: WhatsApp ordering/AI parsing, online ordering website, QR ordering, franchise features, full accounting (P&L/balance sheet), AI copilot/forecasting, kiosk support, loyalty program, multi-branch UI. Keep the schema ready for them (branch_id, extensible enums) but don't build their UI/logic yet.

**Phase 2** (after MVP is running in a real restaurant): QR ordering, online ordering site, loyalty, WhatsApp notifications (order status only, not AI parsing), smart rider assignment, AI daily report generator, multi-branch UI, supplier/purchasing workflow, expanded reporting.

**Phase 3 / Enterprise**: AI copilot (conversational), WhatsApp order parsing, franchise/royalty reporting, kiosk support, full accounting statements, menu-engineering AI, demand forecasting.

---

## 7. ROLES & PERMISSIONS (MVP set — extend later, don't shrink)

Roles: Owner, Manager, Cashier/POS Operator, Kitchen Staff, Kitchen Manager, Dispatcher, Rider, Inventory Manager, Accountant.

Model permissions as `(role, module, action)` triples stored in the DB, not hardcoded switch statements, so custom roles work without a redeploy. Minimum action set per module: `view`, `create`, `edit`, `delete`, `approve`. Add module-specific actions where the spec calls for them explicitly: `orders.discount`, `orders.void`, `orders.refund`, `refunds.approve`, `delivery.assign_rider`, `delivery.reassign_rider`, `shifts.close`, `catalog.edit_price`, `inventory.adjust`, `reports.export`, `ai.access` (reserved for Phase 3).

Every sensitive action listed in §14 of the source spec (refund, void, discount, price change, inventory adjustment, cash adjustment, permission change, report export) must check its specific permission, not just "is manager."

---

## 8. STATE MACHINES (implement as explicit state machine classes, not string comparisons scattered in controllers)

**Order**: `draft → confirmed → paid → queued → preparing → ready → (assigned → picked_up → out_for_delivery → delivered) → completed`, with `cancelled` and `refund_requested → refunded` reachable from most non-terminal states. Record a timestamp for every transition in an `order_status_history` table.

**Kitchen ticket**: `new → preparing → (delayed) → ready → completed`, plus `recalled` (manager can push back to preparing).

**Payment**: `pending → authorized → captured → (partially_refunded | refunded) → settled`, with `failed` reachable from `pending`/`authorized`.

**Delivery/Rider**: `unassigned → assigned → accepted → en_route_to_restaurant → picked_up → en_route_to_customer → arrived → delivered`, with `failed_delivery → returned` as an alternate branch.

Define who can trigger each transition (role + permission) in a table in code, and enforce it centrally — one guard, reused everywhere, not copy-pasted per controller.

---

## 9. OFFLINE-FIRST POS — CONCRETE MECHANISM

This is not optional polish; specify and build it as core:

- POS writes orders to a **local SQLite store first**, always, even when online. A background sync worker pushes to the server.
- **ID generation**: client generates a UUID (v7 for rough time-ordering) for every order/order-item at creation time — never wait for a server-assigned ID before the cashier can proceed.
- **Sync queue**: outbound changes are appended to a local `sync_queue` table (entity, op, payload, created_at) and drained in order when connectivity returns; each item is retried with backoff and marked `synced`/`failed` — never silently dropped.
- **Conflict resolution**: orders are append-only from the POS's perspective (an order created offline never collides with another device's order because IDs are client-generated and globally unique). For shared mutable state (e.g. inventory counts), last-write-wins is not acceptable — inventory deduction happens via **event application** (deduct-by-order-id, idempotent, replay-safe), not by overwriting a stock number.
- **Offline payments**: cash is always recorded locally. Card/wallet payments requiring a live gateway must clearly show "pending sync" on the receipt if authorized offline is not possible — do not fabricate a successful online payment while offline.
- **Reconnection**: on reconnect, drain `sync_queue` before pulling server-side changes (menu updates, price changes) to avoid a device selling at a stale price for longer than necessary; then pull and apply server deltas.
- **Printing**: kitchen/receipt printing must work fully offline (local ESC/POS driver via the hardware adapter in §11), independent of sync status.

Write integration tests that simulate: create 3 offline orders → go online → verify all 3 sync exactly once (no duplicates) → verify inventory reflects all 3.

---

## 10. AI LAYER (build the guardrail architecture even before Phase 3's real AI features)

- AI never queries production tables directly. Build a **read-only reporting/semantic layer** (views or a dedicated read replica) that AI tools query.
- AI is **permission-aware**: every AI tool call carries the calling user's role/branch scope and cannot return data outside it.
- **Write actions require human approval**: AI never directly executes a refund, price change, purchase order, or mass notification. It produces a proposed action record; a permitted human approves; only then does the normal domain module execute it (through the same audit-logged path as a manual action).
- Log every AI suggestion and every approve/reject decision in an `ai_actions` table.
- Define the first tools narrowly and get them working end-to-end before adding more: `get_sales_summary(dateRange, branchId)`, `get_low_stock(branchId)`, `get_top_products(dateRange, branchId, limit)`. Resist building a large tool surface before these three are proven reliable.

---

## 11. HARDWARE ABSTRACTION

Define a `PrinterAdapter`, `CashDrawerAdapter`, `ScannerAdapter` interface in `packages/domain-rules` (or a dedicated `hardware` package). Ship one working implementation (ESC/POS over USB/network for a common 80mm thermal printer) and a `NullAdapter` for dev/testing. Never let POS business logic import a vendor SDK directly — always through the interface.

---

## 12. DATABASE — CORE MVP ENTITIES (add fields as needed, but don't rename these without updating this doc)

`organizations, branches, users, roles, permissions, role_permissions, employees, customers, customer_addresses, categories, products, product_variants, modifier_groups, modifiers, combos, combo_items, recipes, recipe_items, ingredients, inventory_locations, inventory_transactions, stock_adjustments, orders, order_items, order_item_modifiers, order_status_history, payments, refunds, kitchen_stations, kitchen_tickets, delivery_orders, riders, rider_settlements, expenses, shifts, cash_drawer_sessions, cash_movements, audit_logs, sync_queue, ai_actions`.

Every table representing a business object carries `branch_id`, `created_at`, `updated_at`, and where relevant `created_by`/`updated_by` for audit purposes.

---

## 13. API SHAPE (sketch — flesh out per module as you build it)

REST over NestJS controllers, versioned under `/api/v1`. Example surface for the `orders` module:

```
POST   /api/v1/orders                  create draft order
PATCH  /api/v1/orders/:id              update items/modifiers (draft only)
POST   /api/v1/orders/:id/confirm      draft -> confirmed
POST   /api/v1/orders/:id/pay          confirmed -> paid  (body: paymentMethod, amounts[])
POST   /api/v1/orders/:id/send-to-kitchen
POST   /api/v1/orders/:id/void         (permission: orders.void)
POST   /api/v1/orders/:id/refund       (permission: orders.refund, approval flow)
GET    /api/v1/orders?status=&branchId=&from=&to=
```

All mutating endpoints that create client-generated IDs (from offline POS) must be **idempotent on that ID** — replaying the same create request twice must not create two orders.

---

## 14. OWNER DASHBOARD — MVP WIDGET SPEC (concrete, not "build a dashboard")

Screen: `/dashboard`
- Top bar: branch selector (disabled/single-branch for MVP), date range selector (Today / Yesterday / This Week / This Month / Custom).
- Row of 6 KPI cards: Today's Sales (PKR), Orders Count, Average Order Value, Pending+Preparing Orders, Low Stock Items, Cash in Drawer.
- Revenue-over-time chart (line, hourly buckets for "Today", daily for longer ranges).
- Order status breakdown (bar or donut: pending/preparing/ready/delivered/cancelled).
- Low-stock table: ingredient, current qty, reorder threshold, clicking a row opens `/inventory?ingredient=:id`.
- Recent orders table (last 20): order #, type, status, total, time — clicking a row opens `/orders/:id`.
- Clicking the "Today's Sales" card navigates to `/reports/daily-sales` pre-filtered to the selected date range.

Empty/loading/error states: skeleton cards while loading; explicit "No sales yet today" rather than a blank chart; a visible banner if the sync queue has pending/failed items (system health signal), since a quiet sync failure is how owners lose trust in the numbers.

---

## 15. DEFINITION OF DONE FOR PHASE 1

Phase 1 is done when, on a fresh clone:

1. `docker-compose up` brings up Postgres/Redis/MinIO.
2. One command seeds the sample QSR menu, one admin user, one branch.
3. A cashier can, in the POS web app: log in with a PIN, build a cart with modifiers and a combo, send to kitchen, see the ticket appear on the KDS in real time, mark it ready, take a cash payment, print a receipt, and the ingredient inventory reflects the recipe deduction.
4. The same order flow works with the network disabled, and syncs correctly when re-enabled (per the test in §9).
5. The owner dashboard shows that order's numbers correctly within a few seconds.
6. A refund on that order requires the correct permission, is audit-logged with old/new values, and both the order state and inventory reflect it correctly (recipe items restocked or explicitly marked non-restockable, your call — document the decision).
7. Unit tests cover the domain-rules package (pricing, combo eligibility, tax calc, recipe costing) and integration tests cover the order/payment/inventory flow above.

Report against this checklist explicitly at the end of Phase 1 — item by item, pass/fail, with how you verified it.

---

## 16. WHAT NOT TO DO

- Don't build a generic "everything platform" UI shell with empty pages for all 74 sections of the source spec. Build working Phase 1 screens only.
- Don't hardcode Pakistani tax/payment specifics as if they're confirmed compliant — they aren't (see §2).
- Don't let `ai` or `reports` modules write to other domains' tables.
- Don't skip the audit log "to save time" on any sensitive action — retrofit is far more expensive than doing it now.
- Don't claim offline sync works without the test in §9 actually passing.

Start with §6 item 1 (Auth + RBAC) and proceed in order.
