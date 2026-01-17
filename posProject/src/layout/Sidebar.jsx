import LinkTo from "./LinkTo";

import Dropdown from "./../components/navigations/Dropdown";

function Sidebar({ toggleSidebar, isOpen }) {
  return (
    <div
      className={`bg-white fixed shadow-md pt-8 px-5 ${
        isOpen ? "w-64" : "w-20"
      } transition-all duration-300`}
    >
      <div className="flex justify-between items-center">
        {isOpen && (
          <h2 className="text-xl font-extrabold text-[var(--primary-color)]">
            EVE WHEELS
          </h2>
        )}
        <div>
          <i
            className="la la-bars text-3xl cursor-pointer text-[var(--primary-color)]"
            onClick={toggleSidebar}
          ></i>
        </div>
      </div>
      <div className="flex  items-center gap-2 flex-col mt-8 overflow-y-auto h-[calc(100vh-100px)]">
        <LinkTo icon="las la-home" to="/">
          Dashboard
        </LinkTo>
        <Dropdown name="Products" icon="las la-home">
          <LinkTo icon="las la-home" to="/bikes">
            Bikes
          </LinkTo>
          <LinkTo icon="las la-home" to="/batteries">
            Batteries
          </LinkTo>
          <LinkTo icon="las la-home" to="/parts">
            Parts
          </LinkTo>
        </Dropdown>
        <Dropdown name="Categories" icon="las la-th-large">
          <LinkTo icon="las la-home" to="/bikecategories">
            Bike Categories
          </LinkTo>
          <LinkTo icon="las la-home" to="/batterycategories">
            Batteries Categories
          </LinkTo>
          <LinkTo icon="las la-home" to="/partcategories">
            Parts Categories
          </LinkTo>
        </Dropdown>
        <Dropdown name="New" icon="las la-plus-circle">
          <LinkTo icon="las la-home" to="/addbike">
            Add Bike
          </LinkTo>
          <LinkTo icon="las la-home" to="/addcategory">
            Add Category
          </LinkTo>
          <LinkTo icon="las la-home" to="/111">
            Add Part
          </LinkTo>
        </Dropdown>
        <Dropdown name="Finance" icon="las la-coins">
          <LinkTo icon="las la-home" to="/expenses">
            Daily Expenses
          </LinkTo>
          <LinkTo icon="las la-home" to="/payments">
            Payments
          </LinkTo>
          <LinkTo icon="las la-home" to="/dues">
            Dues
          </LinkTo>
        </Dropdown>
        <LinkTo icon="las la-shield-alt" to="/warranty">
          Warranty Cards
        </LinkTo>
      </div>
    </div>
  );
}
export default Sidebar;
