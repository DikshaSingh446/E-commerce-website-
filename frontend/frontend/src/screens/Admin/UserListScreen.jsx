import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Edit, Check, X, User } from 'lucide-react'; // Icons
import { useGetUsersQuery, useDeleteUserMutation } from '../../redux/userSlice';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import { toast } from 'react-toastify';

const UserListScreen = () => {
  const navigate = useNavigate();

  // 🚩 Redux Hooks
  const { data: users, isLoading, error, refetch } = useGetUsersQuery();
  const [deleteUser, { isLoading: loadingDelete }] = useDeleteUserMutation();

  // Delete User Handler
  const deleteHandler = async (id) => {
    if (window.confirm('Kya aap sach mein is user ko delete karna chahte hain?')) {
      try {
        await deleteUser(id).unwrap();
        toast.success('User deleted successfully');
        refetch(); // Table refresh karne ke liye
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <User size={28} className="text-orange-500" /> User Management
      </h1>

      {loadingDelete && <Loader />}

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error?.data?.message || error.error}</Message>
      ) : (
        <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase">ID</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase">NAME</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase">EMAIL</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase text-center">ADMIN</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase text-center">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 transition">
                  <td className="p-4 text-xs text-gray-400 font-mono">...{user._id.slice(-6)}</td>
                  <td className="p-4 font-medium text-gray-800">{user.name}</td>
                  <td className="p-4 text-gray-600">
                    <a href={`mailto:${user.email}`} className="hover:underline">{user.email}</a>
                  </td>
                  <td className="p-4 text-center">
                    {user.isAdmin ? (
                      <div className="flex justify-center"><Check size={20} className="text-green-500" /></div>
                    ) : (
                      <div className="flex justify-center"><X size={20} className="text-red-500" /></div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center gap-3">
                      {/* Edit Button: Yahan se Admin banane wali screen par jayenge */}
                      <button 
                        onClick={() => navigate(`/admin/user/${user._id}/edit`)}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
                      >
                        <Edit size={18} />
                      </button>
                      
                      {/* Delete Button: Admin khud ko delete na kar sake iska dhyan rakhenge */}
                      {!user.isAdmin && (
                        <button 
                          onClick={() => deleteHandler(user._id)}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserListScreen;