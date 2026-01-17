import React, { useState, useMemo } from "react";

const DataTable = () => {
  // Variable array data - Easily plug in your backend response here
  const initialData = [
    {
      id: 1,
      chassis: "CHS-9901",
      name: "Honda Civic",
      buyer: "John Doe",
      engine: "ENG-102",
      warranty: "No",
      cost: 22000,
      sell: 25000,
    },
    {
      id: 2,
      chassis: "CHS-4412",
      name: "Toyota Corolla",
      buyer: "Jane Smith",
      engine: "ENG-505",
      warranty: "Yes",
      cost: 20000,
      sell: 23500,
    },
    {
      id: 3,
      chassis: "CHS-1288",
      name: "Ford F-150",
      buyer: "Mike Ross",
      engine: "ENG-901",
      warranty: "No",
      cost: 35000,
      sell: 40000,
    },
    {
      id: 4,
      chassis: "CHS-0021",
      name: "Tesla Model 3",
      buyer: "Harvey Specter",
      engine: "ELEC-01",
      warranty: "Yes",
      cost: 45000,
      sell: 52000,
    },
    {
      id: 5,
      chassis: "CHS-7732",
      name: "BMW M3",
      buyer: "Louis Litt",
      engine: "ENG-332",
      warranty: "Yes",
      cost: 60000,
      sell: 70000,
    },
    {
      id: 6,
      chassis: "CHS-8810",
      name: "Audi A4",
      buyer: "Donna Paulson",
      engine: "ENG-112",
      warranty: "No",
      cost: 32000,
      sell: 38000,
    },
    {
      id: 6,
      chassis: "CHS-8810",
      name: "Audi A4",
      buyer: "Donna Paulson",
      engine: "ENG-112",
      warranty: "No",
      cost: 32000,
      sell: 38000,
    },
    {
      id: 6,
      chassis: "CHS-8810",
      name: "Audi A4",
      buyer: "Donna Paulson",
      engine: "ENG-112",
      warranty: "No",
      cost: 32000,
      sell: 38000,
    },
    {
      id: 6,
      chassis: "CHS-8810",
      name: "Audi A4",
      buyer: "Donna Paulson",
      engine: "ENG-112",
      warranty: "No",
      cost: 32000,
      sell: 38000,
    },
    {
      id: 6,
      chassis: "CHS-8810",
      name: "Audi A4",
      buyer: "Donna Paulson",
      engine: "ENG-112",
      warranty: "No",
      cost: 32000,
      sell: 38000,
    },
    {
      id: 6,
      chassis: "CHS-8810",
      name: "Audi A4",
      buyer: "Donna Paulson",
      engine: "ENG-112",
      warranty: "No",
      cost: 32000,
      sell: 38000,
    },
    {
      id: 6,
      chassis: "CHS-8810",
      name: "Audi A4",
      buyer: "Donna Paulson",
      engine: "ENG-112",
      warranty: "No",
      cost: 32000,
      sell: 38000,
    },
  ];

  const [data] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: "id", direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // --- Sorting Logic ---
  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key])
          return sortConfig.direction === "asc" ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key])
          return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  // --- Pagination Logic ---
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const currentItems = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-6 bg-[var(--bg-primary)] min-h-screen">
      <div className="max-w-7xl mx-auto bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {[
                  { label: "S.No", key: "id" },
                  { label: "Chassis No", key: "chassis" },
                  { label: "Name", key: "name" },
                  { label: "Buyer", key: "buyer" },
                  { label: "Engine No", key: "engine" },
                  { label: "Warranty", key: "warranty" },
                  { label: "Cost Price", key: "cost" },
                  { label: "Sell Price", key: "sell" },
                  { label: "Actions", key: null },
                ].map((header) => (
                  <th
                    key={header.label}
                    onClick={() => header.key && requestSort(header.key)}
                    className={`p-4 text-xs font-bold text-gray-500 uppercase tracking-wider transition-colors ${
                      header.key ? "cursor-pointer hover:bg-gray-100" : ""
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      {header.label}
                      {header.key && (
                        <i
                          className={`la ${
                            sortConfig.key === header.key
                              ? sortConfig.direction === "asc"
                                ? "la-arrow-up"
                                : "la-arrow-down"
                              : "la-sort opacity-30"
                          } text-sm`}
                        ></i>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {currentItems.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 transition-colors group"
                >
                  <td className="p-4 text-sm text-gray-600">{item.id}</td>
                  <td className="p-4 text-sm font-semibold text-gray-800">
                    {item.chassis}
                  </td>
                  <td className="p-4 text-sm text-gray-600">{item.name}</td>
                  <td className="p-4 text-sm text-gray-600">{item.buyer}</td>
                  <td className="p-4 text-sm font-mono text-gray-500">
                    {item.engine}
                  </td>
                  <td className="p-4 text-sm">
                    <span
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        item.warranty === "Yes"
                          ? "bg-green-100 text-[var(--green-color)]"
                          : "bg-red-100 text-[var(--red-color)]"
                      }`}
                    >
                      {item.warranty === "Yes" ? (
                        <i className="la la-check-circle mr-1"></i>
                      ) : (
                        <i className="la la-times-circle mr-1"></i>
                      )}
                      {item.warranty}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    ${item.cost.toLocaleString()}
                  </td>
                  <td className="p-4 text-sm font-bold text-[var(--secondary-color)]">
                    ${item.sell.toLocaleString()}
                  </td>
                  <td className="p-4 text-sm">
                    <div className="flex items-center gap-2">
                      <button className="h-8 w-8 rounded-md bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                        <i className="la la-eye text-lg"></i>
                      </button>
                      <button className="h-8 w-8 rounded-md bg-[var(--bg-primary)] text-[var(--primary-color)] hover:bg-[var(--primary-color)] hover:text-white transition-all">
                        <i className="la la-edit text-lg"></i>
                      </button>
                      <button className="h-8 w-8 rounded-md bg-red-50 text-[var(--red-color)] hover:bg-[var(--red-color)] hover:text-white transition-all">
                        <i className="la la-trash text-lg"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white border-t border-gray-100">
          <p className="text-xs font-medium text-gray-500 mb-4 sm:mb-0">
            SHOWING{" "}
            <span className="text-gray-900">
              {(currentPage - 1) * itemsPerPage + 1}
            </span>{" "}
            TO{" "}
            <span className="text-gray-900">
              {Math.min(currentPage * itemsPerPage, data.length)}
            </span>{" "}
            OF <span className="text-gray-900">{data.length}</span> ENTRIES
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 h-9 w-9 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <i className="la la-angle-left"></i>
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`h-9 w-9 text-xs font-bold rounded-md transition-all border ${
                  currentPage === i + 1
                    ? "bg-[var(--primary-color)] text-white border-[var(--primary-color)] shadow-sm"
                    : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 h-9 w-9 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <i className="la la-angle-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
