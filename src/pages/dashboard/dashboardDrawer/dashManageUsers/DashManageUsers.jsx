import axios from 'axios';
import React, {useEffect, useState } from 'react';
import Loader from '../../../../component/Loader';
import toast from 'react-hot-toast';

const DashManageUsers = () => {
  // title
        useEffect(() => {
          document.title = "Dashboard | Manage User";
        }, []);
  const [allUser, setAllUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const fetchAllUser = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/all-users`)
        setAllUser(response.data)
        setLoading(false)
      } catch (error) {
        console.log('error when fetch all user',error);
      }
    }
    fetchAllUser()
  }, [])

  // remove user
    const handleUserRemove = async (id) => {
      try {
        const removeResponse = await axios.delete(`${import.meta.env.VITE_SERVER_URL}/remove-user/${id}`)
        if (removeResponse.data.deletedCount > 0) {
          const updateUsers = allUser.filter(user => user._id !== id)
        setAllUser(updateUsers)
        }
    } catch (error){
    console.log('error when remove user', error);
      toast.error('error when remove user')
      }
  }
  
  // change user
  const handleRoleChange = async(id, newRole) => {
    // console.log(id, newRole);
    try {
      const updateRole = await axios.patch(`${import.meta.env.VITE_SERVER_URL}/change-role/${id}`, { role: newRole })
      if (updateRole.data.modifiedCount > 0) {
        const updateRole = allUser.map(user => 
          user._id === id ? {...user, role: newRole} : user
        )
        setAllUser(updateRole)
        toast.success("user update successfully")
      }
    } catch (error) {
      console.log("error updating role", error);
      toast.error("failed to update error")
    }
  }

  if (loading) {
    return <Loader></Loader>
  }
  return (
    <div className="p-4">
      <h2 className="text-xl md:text-2xl font-bold text-[#144d48] mb-4">Manage Users</h2>

      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded">
          <thead className="bg-[#347f77] text-white">
            <tr>
              <th className="py-2 px-4 text-center">Photo</th>
              <th className="py-2 px-4 text-center">Name</th>
              <th className="py-2 px-4 text-center">Email</th>
              <th className="py-2 px-4 text-center">Coin</th>
              <th className="py-2 px-4 text-center">Role</th>
              <th className="py-2 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
              {
              allUser.map(u => (
                  <tr key={u._id} className="border-b border-[#144d48] hover:bg-gray-100">
              <td className="py-2 px-4 border border-[#144d48]">
                <img
                        src={u?.photoURL}
                  alt="User"
                  className="w-10 h-10 rounded-full"
                />
              </td>
                    <td className="py-2 px-4 border border-[#144d48] text-center">{u?.name}</td>
                    <td className="py-2 px-4 border border-[#144d48] text-center">{u?.email}</td>
                    <td className="py-2 px-4 border border-[#144d48] text-center">{u?.coin}</td>
              <td className="py-2 px-4 border border-[#144d48] text-center">
                      <select
                        className="border rounded px-2 py-1"
                      value={u?.role}
                      onChange={e => handleRoleChange(u._id, e.target.value)}
                      >
                  <option value="buyer">Buyer</option>
                  <option value="worker">Worker</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td className="py-2 px-4 border border-[#144d48] text-center">
                <button onClick={()=>handleUserRemove(u._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer">
                  Remove
                </button>
              </td>
            </tr>
        ))
          }
          </tbody>
        
        
        </table>
      </div>
    </div>
  );
};

export default DashManageUsers;
