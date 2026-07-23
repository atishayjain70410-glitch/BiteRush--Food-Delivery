import { useEffect, useState } from "react";

function ManageCustomers() {
  const [customers, setCustomers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");


  // GET ALL CUSTOMERS

  const fetchCustomers = async () => {
    try {
      setLoading(true);

      const response =
        await fetch(
          "http://localhost:5000/api/auth/users"
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to fetch customers"
        );
      }

      setCustomers(
        data.users ||
        data.customers ||
        data.data ||
        []
      );

    } catch (error) {

      console.error(
        "Fetch Customers Error:",
        error
      );

      alert(
        "Failed to load customers."
      );

    } finally {

      setLoading(false);

    }
  };


  // LOAD CUSTOMERS

  useEffect(() => {

    fetchCustomers();

  }, []);


  // SEARCH FILTER

  const filteredCustomers =
    customers.filter((customer) => {

      const searchText =
        search.toLowerCase();

      return (

        customer.name
          ?.toLowerCase()
          .includes(searchText)

        ||

        customer.email
          ?.toLowerCase()
          .includes(searchText)

        ||

        customer.phone
          ?.toLowerCase()
          .includes(searchText)

      );

    });


  // DELETE CUSTOMER

  const deleteCustomer =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this customer?"
        );

      if (!confirmDelete) {
        return;
      }

      try {

        const response =
          await fetch(
            `http://localhost:5000/api/auth/users/${id}`,
            {
              method: "DELETE",
            }
          );

        const data =
          await response.json();

        if (!response.ok) {

          throw new Error(
            data.message ||
              "Failed to delete customer"
          );

        }

        alert(
          "Customer deleted successfully!"
        );

        fetchCustomers();

      } catch (error) {

        console.error(
          "Delete Customer Error:",
          error
        );

        alert(
          error.message
        );

      }

    };
    return (

    <div className="manage-page">

      {/* HEADER */}

      <div className="manage-header">

        <div>

          <p className="admin-greeting">
            CUSTOMER MANAGEMENT
          </p>

          <h1>
            Manage Customers
          </h1>

          <p className="manage-subtitle">
            View and manage all registered
            BiteRush customers.
          </p>

        </div>


        <button
          className="manage-refresh-btn"
          onClick={
            fetchCustomers
          }
        >
          🔄 Refresh
        </button>

      </div>


      {/* CUSTOMER STATS */}

      <div className="order-summary-cards">

        <div className="order-summary-card">

          <span>
            👥
          </span>

          <div>

            <strong>
              {customers.length}
            </strong>

            <p>
              Total Customers
            </p>

          </div>

        </div>


        <div className="order-summary-card">

          <span>
            🟢
          </span>

          <div>

            <strong>
              {customers.length}
            </strong>

            <p>
              Registered Users
            </p>

          </div>

        </div>


        <div className="order-summary-card">

          <span>
            📧
          </span>

          <div>

            <strong>
              {customers.filter(
                (customer) =>
                  customer.email
              ).length}
            </strong>

            <p>
              Email Users
            </p>

          </div>

        </div>


        <div className="order-summary-card">

          <span>
            📱
          </span>

          <div>

            <strong>
              {customers.filter(
                (customer) =>
                  customer.phone
              ).length}
            </strong>

            <p>
              Phone Users
            </p>

          </div>

        </div>

      </div>


      {/* CUSTOMER TABLE */}

      <div className="manage-card">

        <div className="manage-toolbar">
          <div>

            <h2>
              All Customers
            </h2>

            <p className="manage-subtitle">
              Manage registered users
              from here.
            </p>

          </div>


          <div className="order-search">

            🔍

            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>

        </div>


        {/* LOADING */}

        {loading && (

          <div className="manage-empty">

            <h3>
              Loading customers...
            </h3>

            <p>
              Please wait.
            </p>

          </div>

        )}


        {/* EMPTY */}

        {!loading &&
          filteredCustomers.length === 0 && (

            <div className="manage-empty">

              <span>
                👥
              </span>

              <h3>
                No customers found
              </h3>

              <p>
                No registered customers
                match your search.
              </p>

            </div>

          )}
          {/* TABLE */}

        {!loading &&
          filteredCustomers.length > 0 && (

            <div className="manage-table-wrapper">

              <table className="manage-table">

                <thead>

                  <tr>

                    <th>
                      Customer
                    </th>

                    <th>
                      Email
                    </th>

                    <th>
                      Phone
                    </th>

                    <th>
                      Role
                    </th>

                    <th>
                      Joined
                    </th>

                    <th>
                      Action
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {filteredCustomers.map(
                    (customer) => (

                      <tr
                        key={
                          customer._id
                        }
                      >

                        <td>

                          <div className="customer-name">

                            <span className="customer-avatar">
                              👤
                            </span>

                            <strong>
                              {
                                customer.name ||
                                "Unknown"
                              }
                            </strong>

                          </div>

                        </td>


                        <td>
                          {
                            customer.email ||
                            "N/A"
                          }
                        </td>


                        <td>
                          {
                            customer.phone ||
                            "N/A"
                          }
                        </td>


                        <td>

                          <span className="order-status delivered">

                            {
                              customer.role ||
                              "Customer"
                            }

                          </span>

                        </td>


                        <td>

                          {
                            customer.createdAt
                              ? new Date(
                                  customer.createdAt
                                ).toLocaleDateString()
                              : "N/A"
                          }

                        </td>


                        <td>

                          <button
                            className="manage-action-btn"
                            onClick={() =>
                              deleteCustomer(
                                customer._id
                              )
                            }
                          >
                            🗑️ Delete
                          </button>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

      </div>

    </div>

  );

}

export default ManageCustomers;
