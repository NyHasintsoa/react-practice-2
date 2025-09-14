import { PlusCircleIcon } from "lucide-react";

function AdminServices() {
  return (
    <>
      <div>
        <div className="bg-base-100 rounded-xl shadow-sm p-6 mb-8 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">All Services</h3>
          <button className="btn btn-primary">
            <PlusCircleIcon size={16} className="mr-2" />
            Add New Service
          </button>
        </div>
        {/* Services Table */}
        <div className="bg-base-100 rounded-xl shadow-sm p-6">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Endpoint</th>
                  <th>Last Check</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>API Gateway</td>
                  <td>Gateway</td>
                  <td>
                    <span className="badge badge-success">Online</span>
                  </td>
                  <td>https://api.example.com</td>
                  <td>2 minutes ago</td>
                  <td>
                    <div className="flex space-x-2">
                      <button className="btn btn-ghost btn-xs">Edit</button>
                      <button className="btn btn-ghost btn-xs text-error">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>User Service</td>
                  <td>Microservice</td>
                  <td>
                    <span className="badge badge-success">Online</span>
                  </td>
                  <td>https://users.example.com</td>
                  <td>5 minutes ago</td>
                  <td>
                    <div className="flex space-x-2">
                      <button className="btn btn-ghost btn-xs">Edit</button>
                      <button className="btn btn-ghost btn-xs text-error">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>Database Service</td>
                  <td>Database</td>
                  <td>
                    <span className="badge badge-warning">Slow</span>
                  </td>
                  <td>mysql://db.example.com</td>
                  <td>15 minutes ago</td>
                  <td>
                    <div className="flex space-x-2">
                      <button className="btn btn-ghost btn-xs">Edit</button>
                      <button className="btn btn-ghost btn-xs text-error">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>Auth Service</td>
                  <td>Microservice</td>
                  <td>
                    <span className="badge badge-success">Online</span>
                  </td>
                  <td>https://auth.example.com</td>
                  <td>10 minutes ago</td>
                  <td>
                    <div className="flex space-x-2">
                      <button className="btn btn-ghost btn-xs">Edit</button>
                      <button className="btn btn-ghost btn-xs text-error">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>Notification Service</td>
                  <td>Microservice</td>
                  <td>
                    <span className="badge badge-error">Offline</span>
                  </td>
                  <td>https://notify.example.com</td>
                  <td>1 hour ago</td>
                  <td>
                    <div className="flex space-x-2">
                      <button className="btn btn-ghost btn-xs">Edit</button>
                      <button className="btn btn-ghost btn-xs text-error">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="flex justify-center mt-6">
            <div className="join">
              <button className="join-item btn btn-sm">«</button>
              <button className="join-item btn btn-sm btn-active">1</button>
              <button className="join-item btn btn-sm">2</button>
              <button className="join-item btn btn-sm">3</button>
              <button className="join-item btn btn-sm">»</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminServices;
