import { OrderStatus } from "@vinayms/common";
import mongoose from "mongoose";
interface ordersAttrs {
  id: string;
  version: number;
  userId: string;
  price: number;
  status: OrderStatus;
}
interface ordersDoc extends mongoose.Document {
  id: string;
  version: number;
  userId: string;
  price: number;
  status: OrderStatus;
}

interface ordersModel extends mongoose.Model<ordersDoc> {
  build(attrs: ordersAttrs): ordersDoc;
}
const ordersSchema = new mongoose.Schema<ordersDoc>(
  {
    userId: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    status: {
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

ordersSchema.statics.build = (attrs: ordersAttrs) => {
  return new Orders({
    _id: attrs.id,
    version: attrs.version,
    price: attrs.price,
    userId: attrs.userId,
    status: attrs.status,
  });
};

const Orders = mongoose.model<ordersDoc, ordersModel>("Orders", ordersSchema);

export { Orders };
