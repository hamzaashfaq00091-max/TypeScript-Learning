export type discountType = "percentage" | "fixed"

export type coupon ={
 id: number;
  code: string;
  discount: number;
  discountType: discountType;
  expiryDate: string;
  isActive: boolean;
  minPurchase: number;
}