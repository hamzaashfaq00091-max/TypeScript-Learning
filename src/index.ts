import type { coupon as Coupon, discountType as DiscountType } from "../types";
import { coupons } from "../coupons";

// ---------- addCoupon ----------
function addCoupon(
  id: number,
  code: string,
  discount: number,
  discountType: DiscountType,
  expiryDate: string,
  isActive: boolean,
  minPurchase: number
): void {
  const exists = coupons.find(
    (c) => c.code.toLowerCase() === code.toLowerCase()
  );

  if (exists) {
    console.log(`❌ Coupon code "${code}" already exists.`);
    return;
  }

  coupons.push({
    id,
    code,
    discount,
    discountType,
    expiryDate,
    isActive,
    minPurchase,
  });

  console.log(`✅ Coupon "${code}" added successfully.`);
}

// ---------- findCoupon ----------
function findCoupon(code: string): Coupon | undefined {
  return coupons.find(
    (c) => c.code.toLowerCase() === code.toLowerCase()
  );
}

// ---------- validateCoupon ----------
function validateCoupon(
  code: string,
  purchaseAmount: number
): { valid: boolean; message: string } {
  const coupon = findCoupon(code);

  if (!coupon) {
    return { valid: false, message: "Coupon does not exist." };
  }

  if (!coupon.isActive) {
    return { valid: false, message: "Coupon is not active." };
  }

  const today = new Date();
  const expiry = new Date(coupon.expiryDate);

  if (expiry < today) {
    return { valid: false, message: "Coupon has expired." };
  }

  if (purchaseAmount < coupon.minPurchase) {
    return {
      valid: false,
      message: `Minimum purchase of Rs. ${coupon.minPurchase} required.`,
    };
  }

  if (coupon.discount <= 0) {
    return { valid: false, message: "Discount value is not sensible." };
  }

  if (coupon.discountType === "percentage" && coupon.discount > 100) {
    return {
      valid: false,
      message: "Percentage discount cannot be more than 100.",
    };
  }

  return { valid: true, message: "Coupon is valid." };
}

// ---------- calculateDiscount ----------
function calculateDiscount(coupon: Coupon, purchaseAmount: number): number {
  if (coupon.discountType === "percentage") {
    return (purchaseAmount * coupon.discount) / 100;
  }

  return coupon.discount;
}

// ---------- applyCoupon ----------
function applyCoupon(code: string, purchaseAmount: number): void {
  const result = validateCoupon(code, purchaseAmount);

  if (!result.valid) {
    console.log(`❌ Cannot apply coupon: ${result.message}`);
    return;
  }

  const coupon = findCoupon(code)!;
  const discount = calculateDiscount(coupon, purchaseAmount);
  const finalPrice = Math.max(0, purchaseAmount - discount);

  console.log(`✅ Coupon "${coupon!.code}" applied.`);
  console.log(`   Original price : Rs. ${purchaseAmount}`);
  console.log(`   Discount       : Rs. ${discount}`);
  console.log(`   Final price    : Rs. ${finalPrice}`);
}

// ---------- deactivateCoupon ----------
function deactivateCoupon(code: string): void {
  const coupon = findCoupon(code);

  if (!coupon) {
    console.log(`❌ Coupon "${code}" not found.`);
    return;
  }

  coupon.isActive = false;
  console.log(`✅ Coupon "${coupon.code}" deactivated.`);
}

// ---------- displayCoupons ----------
function displayCoupons(): void {
  console.log("\n===== All Coupons =====");
  coupons.forEach((c) => {
    console.log(
      `${c.id}. ${c.code} | ${c.discount} ${c.discountType} | ` +
        `Active: ${c.isActive} | Expiry: ${c.expiryDate} | ` +
        `Min Purchase: Rs. ${c.minPurchase}`
    );
  });
  console.log("=======================\n");
}

// ---------- TEST RUN ----------
displayCoupons();

addCoupon(4, "NEW15", 15, "percentage", "2026-06-30", true, 1500);
addCoupon(5, "WELCOME20", 20, "percentage", "2026-12-31", true, 1000); // duplicate test

displayCoupons();

applyCoupon("WELCOME20", 2000); // valid percentage
applyCoupon("SAVE500", 2000);   // valid fixed
applyCoupon("OLD10", 1000);     // expired
applyCoupon("SAVE500", 1000);   // below min purchase
applyCoupon("FAKE99", 5000);    // does not exist

deactivateCoupon("SAVE500");
applyCoupon("SAVE500", 2000);   // now inactive