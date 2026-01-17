import Button from "./../Buttens/Button";
import { useNavigate } from "react-router-dom";
function Card() {
  const Navigate = useNavigate();
  return (
    <div className="w-full grid 2xl:grid-cols-4 gap-6 lg:grid-cols-2">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-h-40 flex justify-between items-start">
        <div className=" flex flex-col justify-center items-start">
          <i className="las la-chart-line text-[var(--primary-color)] text-4xl"></i>
          <div className="mt-4">
            <h3 className="text-lg font-bold text-gray-700">Total Sale</h3>
            <p className="text-gray-600">23423 PKR</p>
          </div>
        </div>
        <Button
          onClick={() => {
            Navigate("/asdf");
          }}
          className="text-sm px-4 py-1"
        >
          View Details
        </Button>
      </div>
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-h-40 flex justify-between items-start">
        <div className=" flex flex-col justify-center items-start">
          <i className="las la-chart-line text-[var(--primary-color)] text-4xl"></i>
          <div className="mt-4">
            <h3 className="text-lg font-bold text-gray-700">Daily Expenses</h3>
            <p className="text-gray-600">23423 PKR</p>
          </div>
        </div>
        <Button
          onClick={() => {
            Navigate("/asdf");
          }}
          className="text-sm px-4 py-1"
        >
          View Details
        </Button>
      </div>
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-h-40 flex justify-between items-start">
        <div className=" flex flex-col justify-center items-start">
          <i className="las la-chart-line text-[var(--primary-color)] text-4xl"></i>
          <div className="mt-4">
            <h3 className="text-lg font-bold text-gray-700">
              Total Bikes in Stock
            </h3>
            <p className="text-gray-600">299</p>
          </div>
        </div>
        <Button
          onClick={() => {
            Navigate("/asdf");
          }}
          className="text-sm px-4 py-1"
        >
          View Details
        </Button>
      </div>
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-h-40 flex justify-between items-start">
        <div className=" flex flex-col justify-center items-start">
          <i className="las la-chart-line text-[var(--primary-color)] text-4xl"></i>
          <div className="mt-4">
            <h3 className="text-lg font-bold text-gray-700">Dues</h3>
            <p className="text-gray-600">23423 PKR</p>
          </div>
        </div>
        <Button
          onClick={() => {
            Navigate("/asdf");
          }}
          className="text-sm px-4 py-1"
        >
          View Details
        </Button>
      </div>
    </div>
  );
}
export default Card;
