# Shopify Order Automation – Pipedream Workflow

## Workflow Steps
1. HTTP Trigger – Receives Shopify orders/create webhook
2. Code (Node.js) – Validates 3 conditions:
   - Order tag: MakeOrder
   - Customer tag: ColdCustomer
   - Order amount > 2500
3. Send Email (Immediate) – Greeting email
4. Workflow Delay – 5 minutes
5. Send Email (Delayed) – Discount unlock email

## Trigger URL
https://eo1m2h7g6xuhaya.m.pipedream.net/
