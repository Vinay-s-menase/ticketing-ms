import { Subjects, Publisher, ExpirationCompleteEvent } from "@vinayms/common";

export class ExpirationCompletePublisher extends Publisher<ExpirationCompleteEvent> {
  subject: Subjects.ExpirationComplete = Subjects.ExpirationComplete;
}
