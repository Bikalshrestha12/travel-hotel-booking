"use client";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { motion } from "framer-motion";
import { useState } from "react";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!,
);

interface Booking {
  hotel: string;
  nights: number;
  total: number;
}

function CheckoutForm({ booking }: { booking: Booking }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setLoading(true);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement)!,
    });

    if (!error) {
      // Send paymentMethod.id to your backend
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: booking.total * 100, // cents
          paymentMethodId: paymentMethod!.id,
        }),
      });

      const { clientSecret } = await response.json();

      const result = await stripe.confirmCardPayment(clientSecret);

      if (result.error) {
        console.error(result.error.message);
      } else {
        // Payment successful
        console.log("Payment successful!");
      }
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border border-white/30">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#424770",
                "::placeholder": { color: "#aab7c4" },
              },
            },
          }}
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={!stripe || loading}
        className="w-full bg-linear-to-r from-emerald-500 to-green-600 text-white py-6 rounded-2xl font-bold text-xl shadow-2xl"
      >
        {loading
          ? "Processing..."
          : `Book ${booking.nights} Nights - $${booking.total}`}
      </motion.button>
    </form>
  );
}

export function StripeBooking({ booking }: { booking: Booking }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto"
    >
      <Elements stripe={stripePromise}>
        <CheckoutForm booking={booking} />
      </Elements>
    </motion.div>
  );
}
