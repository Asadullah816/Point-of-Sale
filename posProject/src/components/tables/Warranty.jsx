import React from "react";

const Warranty = () => {
  const data = [
    {
      id: 1,
      chassis: "CHS-9901",
      name: "Honda Civic",
      buyer: "John Doe",
      engine: "ENG-102",
      warranty: "2023-10-01",
      expiry: "2025-10-01",
      status: "Active",
      price: 25000,
    },
    {
      id: 2,
      chassis: "CHS-4412",
      name: "Toyota Corolla",
      buyer: "Jane Smith",
      engine: "ENG-505",
      warranty: "2021-01-15",
      expiry: "2023-01-15",
      status: "Expired",
      price: 23500,
    },
    {
      id: 3,
      chassis: "CHS-1288",
      name: "Ford F-150",
      buyer: "Mike Ross",
      engine: "ENG-901",
      warranty: "2024-05-20",
      expiry: "2026-05-20",
      status: "Pending",
      price: 40000,
    },
  ];

  return (
    <div className=" bg-[var(--bg-primary)] ">
      <div className=" mx-auto bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                S.No
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Chassis No
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Name
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Buyer
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Engine No
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Warranty Date
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Expiry Date
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Status
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Price
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 text-sm text-gray-600">{item.id}</td>
                <td className="p-4 text-sm font-semibold text-gray-800">
                  {item.chassis}
                </td>
                <td className="p-4 text-sm text-gray-600">{item.name}</td>
                <td className="p-4 text-sm text-gray-600">{item.buyer}</td>
                <td className="p-4 text-sm font-mono text-gray-500">
                  {item.engine}
                </td>

                {/* Warranty Date - Green Badge */}
                <td className="p-4 text-sm">
                  <span className="px-2 py-1 rounded bg-green-50 text-[var(--green-color)] text-[10px] font-bold">
                    <i className="la la-calendar-check mr-1"></i>
                    {item.warranty}
                  </span>
                </td>

                {/* Expiry Date - Red Badge */}
                <td className="p-4 text-sm">
                  <span className="px-2 py-1 rounded bg-red-50 text-[var(--red-color)] text-[10px] font-bold">
                    <i className="la la-calendar-times mr-1"></i>
                    {item.expiry}
                  </span>
                </td>

                {/* Status Badge */}
                <td className="p-4 text-sm">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      item.status === "Active"
                        ? "bg-green-100 text-[var(--green-color)]"
                        : item.status === "Expired"
                        ? "bg-red-100 text-[var(--red-color)]"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="p-4 text-sm font-bold text-[var(--secondary-color)]">
                  ${item.price.toLocaleString()}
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

export default Warranty;
