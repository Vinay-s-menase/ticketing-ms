import mongoose from "mongoose";
interface paymentAttrs {
  orderId: string;
  stripeId: string;
}
interface paymentDoc extends mongoose.Document {
  id: string;
  orderId: string;
  stripeId: string;
}

interface paymentModel extends mongoose.Model<paymentDoc> {
  build(attrs: paymentAttrs): paymentDoc;
}
const paymentSchema = new mongoose.Schema<paymentDoc>(
  {
    orderId: {
      type: String,
      required: true,
    },
    stripeId: {
      type: String,
      required: true,
    },
  },
  {
    toJSON: {
      transform(doc, ret: any) {
        ret.id = ret._id;
        delete ret._id;
      },
      versionKey: false,
    },
  }
);

paymentSchema.statics.build = (attrs: paymentAttrs) => {
  return new Payment(attrs);
};

const Payment = mongoose.model<paymentDoc, paymentModel>(
  "payment",
  paymentSchema
);

export { Payment };
