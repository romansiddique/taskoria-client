import React from 'react';

const DashboardDrawer = () => {
  return (
    <>
      {/* Sidebar for medium and larger devices */}
      <div className="hidden md:block w-64 bg-gray-100 min-h-full p-4">
        <ul className="menu text-base-content space-y-2">
          <li><a>Sidebar Item 1</a></li>
          <li><a>Sidebar Item 2</a></li>
          <li><a>Sidebar Item 2</a></li>
          <li><a>Sidebar Item 2</a></li>
          <li><a>Sidebar Item 2</a></li>
          <li><a>Sidebar Item 2</a></li>
          <li><a>Sidebar Item 2</a></li>
          <li><a>Sidebar Item 9</a></li>
        </ul>
      </div>

      {/* Drawer for small devices */}
      <div className="md:hidden">
        <div className="drawer">
          <input id="my-drawer" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content">
            <label htmlFor="my-drawer" className="btn btn-primary m-2">Open Menu</label>
          </div>
          <div className="drawer-side">
            <label htmlFor="my-drawer" className="drawer-overlay"></label>
            <ul className="menu bg-base-200 text-base-content w-64 p-4">
              <li><a>Sidebar Item 1</a></li>
              <li><a>Sidebar Item 2</a></li>
              <li><a>Sidebar Item 2</a></li>
              <li><a>Sidebar Item 2</a></li>
              <li><a>Sidebar Item 2</a></li>
              <li><a>Sidebar Item 2</a></li>
              <li><a>Sidebar Item 2</a></li>
              <li><a>Sidebar Item 2</a></li>
              <li><a>Sidebar Item 2</a></li>
              <li><a>Sidebar Item 2</a></li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardDrawer;
