import React from "react";

const Payments = () => {
  // Sample payment data
  const payments = [
    {
      id: 1,
      date: "2026-01-01",
      invoice: "INV-1001",
      customer: "Ali Khan",
      method: "Credit Card",
      amount: 12500,
      status: "Paid",
    },
    {
      id: 2,
      date: "2026-01-02",
      invoice: "INV-1002",
      customer: "Sara Ahmed",
      method: "Cash",
      amount: 8900,
      status: "Pending",
    },
    {
      id: 3,
      date: "2026-01-03",
      invoice: "INV-1003",
      customer: "Bilal Raza",
      method: "Bank Transfer",
      amount: 15000,
      status: "Failed",
    },
  ];

  return (
    <div className="bg-white shadow-md rounded-md p-4">
      <div className="overflow-x-auto bg-white">
        <table className="w-full min-w-[700px] text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-3 text-xs font-bold text-gray-500 uppercase">
                #
              </th>
              <th className="p-3 text-xs font-bold text-gray-500 uppercase">
                Date
              </th>
              <th className="p-3 text-xs font-bold text-gray-500 uppercase">
                Invoice
              </th>
              <th className="p-3 text-xs font-bold text-gray-500 uppercase">
                Customer
              </th>
              <th className="p-3 text-xs font-bold text-gray-500 uppercase">
                Method
              </th>
              <th className="p-3 text-xs font-bold text-gray-500 uppercase">
                Amount
              </th>
              <th className="p-3 text-xs font-bold text-gray-500 uppercase">
                Status
              </th>
              <th className="p-3 text-xs font-bold text-gray-500 uppercase text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {payments.map((payment, index) => (
              <tr
                key={payment.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="p-3 text-sm text-gray-600">{index + 1}</td>
                <td className="p-3 text-sm text-gray-700 font-medium">
                  {payment.date}
                </td>
                <td className="p-3 text-sm text-gray-600">{payment.invoice}</td>
                <td className="p-3 text-sm text-gray-600">
                  {payment.customer}
                </td>
                <td className="p-3 text-sm text-gray-600">{payment.method}</td>
                <td className="p-3 text-sm font-bold text-[var(--secondary-color)]">
                  Rs {payment.amount.toLocaleString()}
                </td>
                <td className="p-3 text-sm">
                  <span
                    className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      payment.status === "Paid"
                        ? "bg-green-100 text-[var(--green-color)]"
                        : payment.status === "Pending"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-red-100 text-[var(--red-color)]"
                    }`}
                  >
                    {payment.status}
                  </span>
                </td>
                <td className="p-3 text-sm text-center">
                  <div className="flex justify-center gap-2">
                    <button className="text-gray-400 hover:text-[var(--primary-color)] transition-colors">
                      <i className="la la-eye text-lg"></i>
                    </button>
                    <button className="text-gray-400 hover:text-[var(--red-color)] transition-colors">
                      <i className="la la-trash text-lg"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;
