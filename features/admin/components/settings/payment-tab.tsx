const PaymentTab = () => {
  return (
    <div className="bg-base-100 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Payment Methods</h2>

      <div className="mb-8">
        <div className="bg-base-100 rounded-lg p-4 mb-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 mr-3 text-blue-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                <path
                  fillRule="evenodd"
                  d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
                  clipRule="evenodd"
                />
              </svg>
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
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 mr-3 text-blue-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                <path
                  fillRule="evenodd"
                  d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
                  clipRule="evenodd"
                />
              </svg>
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

      <div className="divider"></div>

      <h3 className="text-xl font-bold mb-4">Add New Payment Method</h3>

      <div className="grid grid-cols-1 gap-6 mb-6">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Card Number</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full focus:input-primary"
            placeholder="1234 5678 9012 3456"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Expiration Date</span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full focus:input-primary"
              placeholder="MM/YY"
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">CVV</span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full focus:input-primary"
              placeholder="123"
            />
          </div>
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Cardholder Name</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full focus:input-primary"
            placeholder="John Doe"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button className="btn btn-primary">Add Payment Method</button>
      </div>
    </div>
  );
};

export default PaymentTab;
