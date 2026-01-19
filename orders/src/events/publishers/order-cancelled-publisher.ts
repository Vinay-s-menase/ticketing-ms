import { Subjects, Publisher, OrderCancelledEvent } from "@vinayms/common";

export class OrderCancelledPublisher extends Publisher<OrderCancelledEvent> {
  subject: Subjects.OrderCancelled = Subjects.OrderCancelled;
}
