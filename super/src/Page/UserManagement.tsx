import React, { useState } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  startAfter,
} from "firebase/firestore";
import { db } from "../Firebase/Firebase.config";
import { useQuery, useMutation } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { queryClient } from "../main";
import { useNavigate } from "react-router";

interface User {
  id: string;
  name: string;
  email: string;
  blocked: boolean;
  photoUrl?: string;
}

const pageSize = 10;

const fetchUsers = async (lastDoc: any = null): Promise<{ users: User[]; lastDoc: any }> => {
  const collectionRef = collection(db, "users");
  let q;

  if (lastDoc) {
    q = query(collectionRef, orderBy("displayName"), startAfter(lastDoc), limit(pageSize));
  } else {
    q = query(collectionRef, orderBy("displayName"), limit(pageSize));
  }

  const snapshot = await getDocs(q);
  const users = snapshot.docs.map((docSnap) => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      name: data.displayName ?? "N/A",
      email: data.email ?? "N/A",
      blocked: data.blocked ?? false,
      photoUrl: data.photoUrl ?? "https://via.placeholder.com/40",
    };
  });

  const newLastDoc = snapshot.docs[snapshot.docs.length - 1] || null;
  return { users, lastDoc: newLastDoc };
};

const UserManagement: React.FC = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [lastDoc, setLastDoc] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["users", lastDoc],
    queryFn: () => fetchUsers(lastDoc),
  });

  const users = data?.users ?? [];

  // Filter users by searchTerm
  const filteredUsers = users.filter(
    (user) =>
      (user.name ?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.email ?? '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Block/Unblock Mutation
  const blockMutation = useMutation({
    mutationFn: async ({ id, isBlocked }: { id: string; isBlocked: boolean }) => {
      await updateDoc(doc(db, "users", id), { blocked: !isBlocked });
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      Swal.fire({
        icon: "success",
        title: `User ${variables.isBlocked ? "unblocked" : "blocked"} successfully!`,
        timer: 2000,
        showConfirmButton: false,
      });
    },
    onError: (err: any) => {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: err.message || "Something went wrong!",
      });
    },
  });

  // Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await deleteDoc(doc(db, "users", id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      Swal.fire({
        icon: "success",
        title: "User deleted successfully!",
        timer: 2000,
        showConfirmButton: false,
      });
    },
    onError: (err: any) => {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: err.message || "Something went wrong!",
      });
    },
  });

  const handleNavigate = (id: string) => navigate(`/admin/user/details/${id}`);

  const handleNextPage = () => {
    setLastDoc(data?.lastDoc || null);
    setCurrentPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
    setLastDoc(null); // reset for simplicity
  };

  if (isLoading) return <p className="text-gray-600 p-4">Loading users...</p>;
  if (isError) return <p className="text-red-600 p-4">{(error as Error).message}</p>;

  return (
    <div className="p-6">
      {/* Header + Search */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
        <h1 className="text-2xl font-semibold text-gray-800">User Management</h1>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-indigo-200 w-full md:w-64"
        />
      </div>

      <span className="text-gray-600 mb-4 block">Total Users: {filteredUsers.length}</span>

      {/* Table View */}
      <div className="hidden md:block relative overflow-x-auto shadow-md sm:rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left text-gray-600">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="bg-white border-b hover:bg-gray-50 transition-colors">
                <th
                  onClick={() => handleNavigate(user.id)}
                  className="px-6 py-4 hover:underline cursor-pointer font-medium text-gray-900 whitespace-nowrap"
                >
                  {user.name}
                </th>
                <td className="px-6 py-4">{user.email}</td>
                <td className={`px-6 py-4 font-semibold ${user.blocked ? "text-red-500" : "text-green-600"}`}>
                  {user.blocked ? "Blocked" : "Active"}
                </td>
                <td className="px-6 py-4 flex gap-3">
                  <button
                    disabled={blockMutation.isPending}
                    onClick={() => blockMutation.mutate({ id: user.id, isBlocked: user.blocked })}
                    className={`px-4 py-2 text-white rounded-md transition ${user.blocked ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
                      }`}
                  >
                    {user.blocked ? "Unblock" : "Block"}
                  </button>
                  <button
                    disabled={deleteMutation.isPending}
                    onClick={() => {
                      Swal.fire({
                        title: "Are you sure?",
                        text: "You won't be able to revert this!",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonColor: "#d33",
                        cancelButtonColor: "#3085d6",
                        confirmButtonText: "Yes, delete it!",
                        cancelButtonText: "Cancel",
                      }).then((result) => {
                        if (result.isConfirmed) deleteMutation.mutate(user.id);
                      });
                    }}
                    className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card View */}
      <div className="md:hidden space-y-4">
        {filteredUsers.map((user) => (
          <div key={user.id} className="bg-white shadow-md rounded-lg p-4 flex flex-col gap-3 border border-gray-200">
            <div className="flex items-center gap-4">
              <img src={user.photoUrl} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h3 className="text-lg font-medium text-gray-900">{user.name}</h3>
                <p className="text-gray-500 text-sm">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className={`font-semibold ${user.blocked ? "text-red-500" : "text-green-600"}`}>
                {user.blocked ? "Blocked" : "Active"}
              </span>
              <div className="flex gap-2">
                <button
                  disabled={(blockMutation as any).isPending}

                  onClick={() => blockMutation.mutate({ id: user.id, isBlocked: user.blocked })}
                  className={`px-3 py-1 text-white rounded-md text-sm ${user.blocked ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
                    }`}
                >
                  {user.blocked ? "Unblock" : "Block"}
                </button>
                <button
                  disabled={(deleteMutation as any).isPending}
                  onClick={() => {
                    if (window.confirm("Are you sure you want to delete this user?")) {
                      deleteMutation.mutate(user.id);
                    }
                  }}
                  className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white rounded-md text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-6 text-gray-500">No users found.</div>
      )}

      {/* Pagination Controls */}
      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-3 py-1">Page {currentPage}</span>
        <button
          onClick={handleNextPage}
          disabled={users.length < pageSize}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default UserManagement;
