import Queue from "bull";
import { ExpirationCompletePublisher } from "../events/publisher/expiration-complete-publisher";
import { natsWrapper } from "../natsWrapper";

interface Payload {
  orderId: string;
}

const expirationQueue = new Queue<Payload>("order:expiration", {
  redis: {
    host: process.env.REDIS_HOST,
    port: 6379,
    maxRetriesPerRequest: null,
  },
});

// Process expiration jobs
expirationQueue.process(async (job) => {
  try {
    console.log(`[ExpirationQueue] Processing order ${job.data.orderId}`);

    // Await publish to avoid retries
    await new ExpirationCompletePublisher(natsWrapper.client).publish({
      orderId: job.data.orderId,
    });

    console.log(
      `[ExpirationQueue] Expiration event published for order ${job.data.orderId}`,
    );
  } catch (err) {
    console.error(
      `[ExpirationQueue] Failed to publish expiration for order ${job.data.orderId}:`,
      err,
    );
    throw err; // Let Bull retry if needed
  }
});

export { expirationQueue };
