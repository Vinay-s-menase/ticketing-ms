import { Publisher, OrderCreatedEvent, Subjects } from "@vinayms/common";

export class OrderCreatedPublisher extends Publisher<OrderCreatedEvent> {
  subject: Subjects.OrderCreated = Subjects.OrderCreated;
}
