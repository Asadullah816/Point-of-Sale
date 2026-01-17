import React from "react";

const Batteries = () => {
  const data = [
    {
      id: 1,
      serial: "EX-70A-2025",
      brand: "Exide",
      name: "Exide 70Ah",
      type: "Lead Acid",
      voltage: "12V",
      capacity: "70Ah",
      category: "Car Battery",
      warranty: 18,
      stock: true,
      price: 16500,
      sale: 17800,
    },
    {
      id: 2,
      serial: "AGS-GX65",
      brand: "AGS",
      name: "AGS GX-65",
      type: "Dry Battery",
      voltage: "12V",
      capacity: "65Ah",
      category: "Car Battery",
      warranty: 15,
      stock: false,
      price: 15800,
    },
    {
      id: 3,
      serial: "PHX-180T",
      brand: "Phoenix",
      name: "Phoenix Tubular 180Ah",
      type: "Tubular",
      voltage: "12V",
      capacity: "180Ah",
      category: "Inverter Battery",
      warranty: 24,
      stock: true,
      price: 45500,
      sale: 48500,
    },
  ];
  const objectKeys = data.keys(data[0]).filter((key) => key !== "id");
  console.log("this is object keys", objectKeys);

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen p-4">
      <div className="bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Serial No
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Battery Name
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Brand
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Type
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Capacity
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Category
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
                  {item.serial}
                </td>

                <td className="p-4 text-sm text-gray-600">{item.name}</td>

                <td className="p-4 text-sm text-gray-600">{item.brand}</td>

                <td className="p-4 text-sm text-gray-600">{item.type}</td>

                <td className="p-4 text-sm font-mono text-gray-500">
                  {item.capacity}
                </td>

                <td className="p-4 text-sm">
                  <span className="px-2 py-1 rounded bg-blue-50 text-blue-600 text-[10px] font-bold">
                    <i className="la la-battery-half mr-1"></i>
                    {item.category}
                  </span>
                </td>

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

export default Batteries;
