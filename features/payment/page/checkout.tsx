import React, { useState } from "react";
import { motion } from "motion/react";

interface PaymentForm {
  email: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
  country: string;
  zipCode: string;
  saveCard: boolean;
}

const PaymentCheckout: React.FC = () => {
  const [paymentForm, setPaymentForm] = useState<PaymentForm>({
    email: "john.doe@domain.com",
    cardNumber: "4111111111111111",
    expiryDate: "25/12/2027",
    cvv: "123",
    cardholderName: "John Doe",
    country: "Canada",
    zipCode: "101",
    saveCard: false,
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    setPaymentForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return value;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setPaymentForm((prev) => ({ ...prev, cardNumber: formatted }));
  };

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    setPaymentForm((prev) => ({ ...prev, expiryDate: formatted }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep(3); // Success step
    }, 2000);
  };

  const getCardType = (number: string) => {
    const cleanNumber = number.replace(/\s/g, "");
    if (/^4/.test(cleanNumber)) return "visa";
    if (/^5[1-5]/.test(cleanNumber)) return "mastercard";
    if (/^3[47]/.test(cleanNumber)) return "amex";
    if (/^6(?:011|5)/.test(cleanNumber)) return "discover";
    return "unknown";
  };

  const orderSummary = {
    items: [
      { name: "Premium Plan", price: 29.99 },
      { name: "Additional Users", price: 15.0 },
    ],
    tax: 4.49,
    total: 49.48,
  };

  return (
    <div className="bg-base-200 py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <ul className="steps steps-horizontal">
            <li className={`step ${currentStep >= 1 ? "step-primary" : ""}`}>
              Cart
            </li>
            <li className={`step ${currentStep >= 2 ? "step-primary" : ""}`}>
              Payment
            </li>
            <li className={`step ${currentStep >= 3 ? "step-primary" : ""}`}>
              Confirmation
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-base-100 rounded-2xl shadow-xl p-6"
            >
              <h2 className="text-2xl font-bold mb-6">Payment Details</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Email Address
                    </span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={paymentForm.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="input input-bordered w-full"
                    required
                  />
                </div>

                {/* Card Details */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Card Information
                    </span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="cardNumber"
                      value={paymentForm.cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="1234 5678 9012 3456"
                      className="input input-bordered w-full pr-16"
                      maxLength={19}
                      required
                    />
                    <div className="absolute right-3 top-3">
                      {paymentForm.cardNumber && (
                        <div className="text-2xl">
                          {getCardType(paymentForm.cardNumber) === "visa" &&
                            "💳"}
                          {getCardType(paymentForm.cardNumber) ===
                            "mastercard" && "💳"}
                          {getCardType(paymentForm.cardNumber) === "amex" &&
                            "💳"}
                          {getCardType(paymentForm.cardNumber) === "discover" &&
                            "💳"}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <input
                      type="text"
                      name="expiryDate"
                      value={paymentForm.expiryDate}
                      onChange={handleExpiryDateChange}
                      placeholder="MM/YY"
                      className="input input-bordered"
                      maxLength={5}
                      required
                    />
                    <input
                      type="text"
                      name="cvv"
                      value={paymentForm.cvv}
                      onChange={handleInputChange}
                      placeholder="CVV"
                      className="input input-bordered"
                      maxLength={4}
                      required
                    />
                  </div>
                </div>

                {/* Cardholder Name */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Cardholder Name
                    </span>
                  </label>
                  <input
                    type="text"
                    name="cardholderName"
                    value={paymentForm.cardholderName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="input input-bordered w-full"
                    required
                  />
                </div>

                {/* Billing Address */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Country</span>
                    </label>
                    <select
                      name="country"
                      value={paymentForm.country}
                      onChange={handleInputChange}
                      className="select select-bordered w-full"
                      required
                    >
                      <option value="">Select Country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">ZIP Code</span>
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={paymentForm.zipCode}
                      onChange={handleInputChange}
                      placeholder="12345"
                      className="input input-bordered w-full"
                      required
                    />
                  </div>
                </div>

                {/* Save Card */}
                <div className="form-control">
                  <label className="cursor-pointer label justify-start">
                    <input
                      type="checkbox"
                      name="saveCard"
                      checked={paymentForm.saveCard}
                      onChange={handleInputChange}
                      className="checkbox checkbox-primary mr-3"
                    />
                    <span className="label-text">
                      Save card for future payments
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className={`btn btn-primary w-full ${isProcessing ? "loading" : ""}`}
                  disabled={isProcessing}
                >
                  {isProcessing
                    ? "Processing..."
                    : `Pay $${orderSummary.total}`}
                </button>

                {/* Security Notice */}
                <div className="text-center">
                  <p className="text-sm text-base-content/60">
                    🔒 Your payment is secure and encrypted
                  </p>
                </div>
              </form>
            </motion.div>

            {/* Payment Methods */}
            <div className="mt-6 bg-base-100 rounded-2xl shadow-xl p-6">
              <h3 className="font-semibold mb-4">Other Payment Methods</h3>
              <div className="grid grid-cols-2 gap-4">
                <button className="btn btn-outline w-full">
                  <img src="/paypal.svg" alt="PayPal" className="h-6" />
                  PayPal
                </button>
                <button className="btn btn-outline w-full">
                  <img src="/google-pay.svg" alt="Google Pay" className="h-6" />
                  Google Pay
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-base-100 rounded-2xl shadow-xl p-6 sticky top-8"
            >
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              {/* Items */}
              <div className="space-y-4 mb-6">
                {orderSummary.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">{item.name}</p>
                    </div>
                    <p className="font-semibold">${item.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="divider"></div>

              {/* Totals */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>
                    ${(orderSummary.total - orderSummary.tax).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${orderSummary.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${orderSummary.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Features */}
              <div className="bg-primary/10 rounded-lg p-4 mb-6">
                <h4 className="font-semibold mb-2">What's included:</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <span className="text-success mr-2">✓</span>
                    Premium features access
                  </li>
                  <li className="flex items-center">
                    <span className="text-success mr-2">✓</span>
                    24/7 customer support
                  </li>
                  <li className="flex items-center">
                    <span className="text-success mr-2">✓</span>
                    Free updates for 1 year
                  </li>
                  <li className="flex items-center">
                    <span className="text-success mr-2">✓</span>
                    Cancel anytime
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div className="text-center">
                <p className="text-sm text-base-content/60">
                  Need help?{" "}
                  <a href="#" className="link link-primary">
                    Contact Support
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Success Modal */}
        {currentStep === 3 && (
          <div className="modal modal-open">
            <div className="modal-box">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center"
              >
                <div className="text-success mb-4">
                  <svg
                    className="w-16 h-16 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Payment Successful!</h3>
                <p className="mb-6">
                  Thank you for your purchase. Your order has been confirmed.
                </p>
                <div className="modal-action justify-center">
                  <button className="btn btn-primary">
                    View Order Details
                  </button>
                  <button className="btn btn-ghost">Continue Shopping</button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentCheckout;
