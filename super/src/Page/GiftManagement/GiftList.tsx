import  { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../Firebase/Firebase.config";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

interface Gift {
  id: string;
  name: string;
  value: number;
  category: string;
  iconURL: string;
  imageURL: string;
}

export default function GiftListTable() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<string>("");

  const categories = ["Lucky", "Event", "Popular", "Luxury"];

  // 🔹 Fetch gifts
  const { data, isLoading } = useQuery<Gift[]>({
    queryKey: ["gifts"],
    queryFn: async () => {
      const snapshot = await getDocs(collection(db, "gifts"));
      const gifts: Gift[] = [];
      snapshot.forEach((docSnap) => {
        gifts.push({ id: docSnap.id, ...(docSnap.data() as any) });
      });
      return gifts;
    },
  });

  // 🔹 Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await deleteDoc(doc(db, "gifts", id));
    },
    onSuccess: () => {
      toast.success("Gift deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["gifts"] });
    },
    onError: (err: any) => {
      toast.error(err.message || "Delete failed!");
    },
  });

  // 🔹 Handle delete with confirmation
  const handleDelete = (id: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the gift!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  // 🔹 Filtered gifts
  const filteredGifts = filter ? data?.filter((g) => g.category === filter) : data;

  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-4">Gift List</h2>

      {/* Category Filter */}
      <div className="mb-4 flex items-center space-x-2">
        <label className="font-medium">Filter by Category:</label>
        <select
          className="border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <p>Loading...</p>
      ) : filteredGifts && filteredGifts.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-4 py-2 text-left">Icon</th>
                <th className="border px-4 py-2 text-left">Image</th>
                <th className="border px-4 py-2 text-left">Name</th>
                <th className="border px-4 py-2 text-left">Value</th>
                <th className="border px-4 py-2 text-left">Category</th>
                <th className="border px-4 py-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredGifts.map((gift) => (
                <tr key={gift.id} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">
                    <img
                      src={gift.iconURL}
                      alt={gift.name}
                      className="w-12 h-12 object-contain"
                    />
                  </td>
                  <td className="border px-4 py-2">
                    <img
                      src={gift.imageURL}
                      alt={gift.name}
                      className="w-20 h-20 object-contain"
                    />
                  </td>
                  <td className="border px-4 py-2">{gift.name}</td>
                  <td className="border px-4 py-2">{gift.value}</td>
                  <td className="border px-4 py-2">{gift.category}</td>
                  <td className="border px-4 py-2 text-center">
                    <button
                      onClick={() => handleDelete(gift.id)}
                      className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600 transition"
                      disabled={deleteMutation.isPending}
                    >
                      {deleteMutation.isPending ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500">No gifts found.</p>
      )}
    </div>
  );
}
