import { Listener, PaymentCreatedEvent, Subjects } from "@vinayms/common";
import { Message } from "node-nats-streaming";
import { expirationQueue } from "../../queue/expiration-queue";
import { queueGroupName } from "./queueGroupName";

export class PaymentCreatedListener extends Listener<PaymentCreatedEvent> {
  subject: Subjects.PaymentCreated = Subjects.PaymentCreated;
  queueGroupName = queueGroupName;

  async onMessage(data: PaymentCreatedEvent["data"], msg: Message) {
    const job = await expirationQueue.getJob(data.orderId);

    if (job) {
      await job.remove(); // Cancel expiration
      console.log(
        `[PaymentCreatedListener] Expiration cancelled for order ${data.orderId}`,
      );
    }

    msg.ack();
  }
}
