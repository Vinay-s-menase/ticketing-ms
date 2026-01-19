import { Subjects, Publisher, PaymentCreatedEvent } from "@vinayms/common";

export class PaymentCreatedPublisher extends Publisher<PaymentCreatedEvent> {
  subject: Subjects.PaymentCreated = Subjects.PaymentCreated;
}
