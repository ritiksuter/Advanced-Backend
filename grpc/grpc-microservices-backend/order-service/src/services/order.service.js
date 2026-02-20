import { createOrder } from "../repository/order.repository.js";
import { getUserById } from "../grpc/userClient.js";
import { checkStock, reserveStock } from "../grpc/inventoryClient.js";
import { publishOrderCreated } from "../kafka/orderProducer.js";


export async function placeOrder(orderRequest) {
    const {userId, productId, quantity} = orderRequest;

    await getUserById(userId);
    await checkStock(productId, quantity);

    await reserveStock(productId, quantity);

    const order = await createOrder({
        userId, 
        productId,
        quantity,
        status: "CREATED"
    });

    await publishOrderCreated(order);

    return order;
}