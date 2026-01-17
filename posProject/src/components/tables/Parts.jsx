import React from "react";

const Parts = () => {
  const data = [
    {
      id: 1,
      sku: "MTR-1500W",
      name: "Brushless Motor 1500W",
      category: "Motor",
      voltage: "48V",
      model: "Eve E100 / E200",
      warranty: 12,
      stock: true,
      price: 42000,
      sale: 45000,
    },
    {
      id: 2,
      sku: "CTRL-60V",
      name: "Motor Controller 60V",
      category: "Controller",
      voltage: "60V",
      model: "Universal",
      warranty: 6,
      stock: false,
      price: 18500,
    },
    {
      id: 3,
      sku: "CHR-48V",
      name: "Fast Charger 48V",
      category: "Charger",
      voltage: "48V",
      model: "Eve / Jolta / Metro",
      warranty: 12,
      stock: true,
      price: 9800,
      sale: 10500,
    },
    {
      id: 4,
      sku: "DSP-LCD",
      name: "LCD Display Meter",
      category: "Display",
      voltage: "48V",
      model: "Eve E-Bikes",
      warranty: 6,
      stock: true,
      price: 6200,
    },
  ];

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen p-4">
      <div className="bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                S.No
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                SKU
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Part Name
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Category
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Voltage
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Compatible Model
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Warranty
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Stock
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Price
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Sale
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {data.map((item, index) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 text-sm text-gray-600">{index + 1}</td>

                <td className="p-4 text-sm font-semibold text-gray-800">
                  {item.sku}
                </td>

                <td className="p-4 text-sm text-gray-600">{item.name}</td>

                <td className="p-4 text-sm">
                  <span className="px-2 py-1 rounded bg-indigo-50 text-indigo-600 text-[10px] font-bold">
                    <i className="la la-cogs mr-1"></i>
                    {item.category}
                  </span>
                </td>

                <td className="p-4 text-sm font-mono text-gray-500">
                  {item.voltage}
                </td>

                <td className="p-4 text-sm text-gray-600">{item.model}</td>

                <td className="p-4 text-sm">
                  <span className="px-2 py-1 rounded bg-green-50 text-[var(--green-color)] text-[10px] font-bold">
                    <i className="la la-shield-alt mr-1"></i>
                    {item.warranty} Months
                  </span>
                </td>

                <td className="p-4 text-sm">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      item.stock
                        ? "bg-green-100 text-[var(--green-color)]"
                        : "bg-red-100 text-[var(--red-color)]"
                    }`}
                  >
                    {item.stock ? "In Stock" : "Out of Stock"}
                  </span>
                </td>

                <td className="p-4 text-sm font-bold text-[var(--secondary-color)]">
                  Rs {item.price.toLocaleString()}
                </td>

                <td className="p-4 text-sm font-bold text-[var(--secondary-color)]">
                  {item.sale
                    ? `Rs ${item.sale.toLocaleString()}`
                    : `Rs ${item.price.toLocaleString()}`}
                </td>

                <td className="p-4 text-sm text-center">
                  <div className="flex justify-center gap-2">
                    <button className="text-gray-400 hover:text-[var(--primary-color)] transition-colors">
                      <i className="la la-edit text-xl"></i>
                    </button>
                    <button className="text-gray-400 hover:text-[var(--red-color)] transition-colors">
                      <i className="la la-trash text-xl"></i>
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

export default Parts;
