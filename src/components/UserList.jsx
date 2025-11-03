import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../features/users/userThunk";
import { User, Mail } from "lucide-react";

function UserList() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-500 mt-10 font-semibold">
        ❌ Error: {error}
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        👥 Our Users
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1 p-5"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-blue-100 p-3 rounded-full">
                <User className="text-blue-600" size={24} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {user.name}
                </h2>
                <p className="text-gray-500 text-sm">{user.username}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <Mail size={16} className="text-blue-500" />
              <span className="text-sm">{user.email}</span>
            </div>
            <p className="text-gray-600 text-sm">
              🌍 {user.address.city}, {user.address.street}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
