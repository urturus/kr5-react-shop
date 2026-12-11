export async function submitOrder(order) {
  await new Promise((resolve) => setTimeout(resolve, 650));
  return {
    id: `DEMO-${Date.now().toString(36).toUpperCase()}`,
    name: order.name.trim(),
  };
}
