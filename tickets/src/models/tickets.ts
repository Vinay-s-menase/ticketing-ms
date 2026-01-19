import mongoose from "mongoose";
interface ticketsAttrs {
  title: string;
  userId: string;
  price: number;
}
interface ticketsDoc extends mongoose.Document {
  id: string;
  title: string;
  userId: string;
  price: number;
  version: number;
  orderId?: string;
}

interface ticketsModel extends mongoose.Model<ticketsDoc> {
  build(attrs: ticketsAttrs): ticketsDoc;
}
const ticketsSchema = new mongoose.Schema<ticketsDoc>(
  {
    title: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    userId: {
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
    },
  }
);

ticketsSchema.statics.build = (attrs: ticketsAttrs) => {
  return new Tickets(attrs);
};

const Tickets = mongoose.model<ticketsDoc, ticketsModel>(
  "Tickets",
  ticketsSchema
);

export { Tickets };
