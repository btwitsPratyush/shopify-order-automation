export default defineComponent({
  async run({ steps, $ }) {
    const order = steps.trigger.event.body;

    const hasOrderTag = (order.tags || "")
      .split(",").map((t) => t.trim()).includes("MakeOrder");

    const hasColdCustomer = (order.customer?.tags || "")
      .split(",").map((t) => t.trim()).includes("ColdCustomer");

    const amountOk = parseFloat(order.total_price) > 2500;

    if (!hasOrderTag || !hasColdCustomer || !amountOk) {
      $.flow.exit("Conditions not met");
    }

    return {
      email: order.customer?.email,
      name: order.customer?.first_name || "Customer",
      order_id: order.id,
    };
  },
});
