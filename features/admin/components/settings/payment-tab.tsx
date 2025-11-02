import { Mastercard, Visa } from "@/components/icons";
import PaymentMethodModal from "../payment-method-modal";
import { CreditCard } from "lucide-react";

const PaymentTab = () => {
  return (
    <div className="bg-base-100 rounded-lg shadow-md p-6">
      <div className="flex justify-between">
        <h2 className="text-2xl font-bold mb-6">Payment Methods</h2>
        <button
          className="btn btn-outline btn-primary"
          onClick={() =>
            document
              .querySelector<HTMLDialogElement>("#payment_modal")
              ?.showModal()
          }
        >
          <CreditCard className="shrink-0" />
          New Payment Method
        </button>
      </div>

      <div className="mb-8">
        <div className="bg-base-100 rounded-lg p-4 mb-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Visa className="w-10 h-auto mr-3" />

              <div>
                <p className="font-medium">Visa ending in 4567</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Expires 12/2024
                </p>
              </div>
            </div>
            <div>
              <button className="btn btn-sm btn-outline btn-error">
                Remove
              </button>
            </div>
          </div>
        </div>

        <div className="bg-base-100 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Mastercard className="w-10 h-auto mr-3" />

              <div>
                <p className="font-medium">Mastercard ending in 7890</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Expires 09/2025
                </p>
              </div>
            </div>
            <div>
              <button className="btn btn-sm btn-outline btn-error">
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>

      <PaymentMethodModal />
    </div>
  );
};

export default PaymentTab;
