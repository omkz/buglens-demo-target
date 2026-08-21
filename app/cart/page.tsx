"use client";

import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();

  function handleCheckout() {
    router.prefetch("/checkout");
    console.error("Checkout navigation did not occur", {
      expectedPath: "/checkout",
    });
  }

  return (
    <main className="card" data-testid="cart-page">
      <h1>Your Cart</h1>
      <div className="product">
        <strong>BugLens T-Shirt</strong>
        <span>$29.00</span>
      </div>
      <button
        className="button"
        data-testid="checkout-button"
        onClick={handleCheckout}
        type="button"
      >
        Checkout
      </button>
    </main>
  );
}
