export enum OrderState {
    Cancelled = 0,
    Confirmed = 1
}

export interface Order {
    id: number;
    orderDate: string;
    orderState: OrderState;
    userId: number;
    total: number;
}

export interface OrderDetail {
    id: number;
    quantity: number;
    price: number;
    productId: number;
    orderId: number;
}

export interface CreateOrderDetailRequest {
    productId: number;
    quantity: number;
    price: number;
}

export interface CreateOrderRequest {
    userId: number;
    orderDetails: CreateOrderDetailRequest[];
}

export interface UpdateOrderDetailRequest {
    orderDetailId: number;
    productId: number;
    quantity: number;
    price: number;
}

export interface UpdateOrderRequest {
    orderDetails: UpdateOrderDetailRequest[];
}

export interface UpdateOrderStateRequest {
    orderState: OrderState;
}
