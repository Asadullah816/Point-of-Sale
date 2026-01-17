import React, { useEffect, useState } from "react";
import api from "../../Context/Axios";
import { Navigate, useNavigate } from "react-router-dom";
import Loading from "../allComponents/Loading";

const Bikes = () => {
  const navigate = useNavigate();
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const bikesData = async () => {
      try {
        api.get("api/bikes").then((res) => setBikes(res.data.bikes));
        console.log(setBikes);
        setLoading(false);
      } catch (err) {
        if (err.response) {
          console.log(err.response.data);
        }
      }
    };
    bikesData();
  }, []);
  console.log(bikes);

  return loading ? (
    <Loading />
  ) : (
    <div className=" bg-[var(--bg-primary)] min-h-screen">
      <div className=" bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden">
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
                Type
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Engine No
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Category
              </th>

              {/* <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Stock
              </th> */}
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Price
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase">
                Sale Price
              </th>
              <th className="p-4 text-[11px] font-bold text-gray-500 uppercase text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bikes?.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 text-sm text-gray-600">{item.id}</td>
                <td className="p-4 text-sm font-semibold text-gray-800">
                  {item.chassis_no}
                </td>
                <td className="p-4 text-sm text-gray-600">{item.name}</td>
                <td className="p-4 text-sm text-gray-600">{item.type}</td>
                <td className="p-4 text-sm font-mono text-gray-500">
                  {item.engine_no}
                </td>

                {/* Warranty Date - Green Badge */}
                <td className="p-4 text-sm">
                  <span className="px-2 py-1 rounded bg-green-50 text-[var(--green-color)] text-[13px] font-bold">
                    <i className="la la-calendar-check mr-1"></i>
                    {item.category?.name}
                  </span>
                </td>

                {/* Expiry Date - Red Badge */}

                {/* Status Badge */}
                {/* <td className="p-4 text-sm">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      item.stock === true
                        ? "bg-green-100 text-[var(--green-color)]"
                        : item.stock === false
                        ? "bg-red-100 text-[var(--red-color)]"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.stock ? "In Stock" : "Out of Stock"}
                  </span>
                </td> */}

                <td className="p-4 text-sm font-bold text-[var(--secondary-color)]">
                  ${item.price.toLocaleString()}
                </td>

                <td className="p-4 text-sm font-bold text-[var(--secondary-color)]">
                  {item.sale_price
                    ? `${item.sale_price.toLocaleString()}`
                    : `${item.price.toLocaleString()}`}
                </td>

                <td className="p-4 text-sm text-center">
                  <div className="flex justify-center gap-2 ">
                    <button className="text-gray-400 hover:text-[var(--primary-color)] transition-colors">
                      <i
                        className="la la-eye text-xl cursor-pointer"
                        onClick={() => navigate(`/bike/${item.id}`)}
                      ></i>
                    </button>
                    <button className="text-gray-400 hover:text-[var(--primary-color)] transition-colors">
                      <i className="la la-edit text-xl cursor-pointer"></i>
                    </button>
                    <button className="text-gray-400 hover:text-[var(--red-color)] transition-colors">
                      <i className="la la-trash text-xl cursor-pointer"></i>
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

export default Bikes;
