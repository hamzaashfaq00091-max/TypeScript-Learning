"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.coupons = void 0;
exports.coupons = [
    {
        id: 1,
        code: "WELCOME20",
        discount: 20,
        discountType: "percentage",
        expiryDate: "2026-12-31",
        isActive: true,
        minPurchase: 1000,
    },
    {
        id: 2,
        code: "SAVE500",
        discount: 500,
        discountType: "fixed",
        expiryDate: "2026-12-31",
        isActive: true,
        minPurchase: 2000,
    },
    {
        id: 3,
        code: "OLD10",
        discount: 10,
        discountType: "percentage",
        expiryDate: "2024-01-01",
        isActive: true,
        minPurchase: 500,
    },
];
