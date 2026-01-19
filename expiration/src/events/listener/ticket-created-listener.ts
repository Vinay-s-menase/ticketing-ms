import { Listener, OrderCreatedEvent, Subjects } from "@vinayms/common";
import { Message } from "node-nats-streaming";
import { queueGroupName } from "./queueGroupName";
import { expirationQueue } from "../../queue/expiration-queue";

export class OrderCreatedListener extends Listener<OrderCreatedEvent> {
  subject: Subjects.OrderCreated = Subjects.OrderCreated;
  queueGroupName = queueGroupName;

  async onMessage(data: OrderCreatedEvent["data"], msg: Message) {
    const now = Date.now();
    const expiresAt = new Date(data.expiresAt).getTime();

    // Ensure delay is >= 0
    const delay = Math.max(expiresAt - now, 0);
    console.log(`[OrderCreatedListener] Order ${data.id} delay=${delay}ms`);
    const existingJob = await expirationQueue.getJob(data.id);
    if (existingJob) {
      console.log(
        `[OrderCreatedListener] Job already exists for order ${data.id}, skipping`,
      );
      return msg.ack();
    }

    console.log(
      `[OrderCreatedListener] Scheduling expiration for order ${data.id}, delay=${delay}ms`,
    );

    await expirationQueue.add(
      { orderId: data.id },
      {
        delay,
        jobId: data.id, // prevent duplicate jobs
        removeOnComplete: true, // cleanup finished jobs
        removeOnFail: true, // cleanup failed jobs
      },
    );

    msg.ack();
  }
}
