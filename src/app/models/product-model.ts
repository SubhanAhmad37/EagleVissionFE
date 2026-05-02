export class ProductModel {

  id?: number;

  name?: string;
  companyName?: string;
  category?: string;
  barCodeNo?: string;

  purchasePrice?: number;
  sellPrice?: number;
  bulkPrice?: number;   // optional

  stock?: string;

  state?: string;       // "available" | "sold"

  image?: string;
  remarks?: string;


}
