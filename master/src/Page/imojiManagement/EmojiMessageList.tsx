import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../Firebase/Firebase.config";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

interface EmojiMessage {
  id: string;
  name: string;
  message: string;
}

export default function EmojiMessageList() {
  const queryClient = useQueryClient();

  // 🔹 Fetch messages
  const { data, isLoading } = useQuery<EmojiMessage[]>({
    queryKey: ["emojiMessages"],
    queryFn: async () => {
      const snapshot = await getDocs(collection(db, "emojiMessages"));
      const messages: EmojiMessage[] = [];
      snapshot.forEach((docSnap) => {
        messages.push({ id: docSnap.id, ...(docSnap.data() as any) });
      });
      return messages;
    },
  });

  // 🔹 Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await deleteDoc(doc(db, "emojiMessages", id));
    },
    onSuccess: () => {
      toast.success("Message deleted successfully!");
      queryClient.invalidateQueries( {queryKey:["emojiMessages"]});
    },
    onError: (err: any) => {
      toast.error(err.message || "Delete failed!");
    },
  });

  // 🔹 Confirm before deleting
  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-4 overflow-x-auto">
      <h2 className="text-xl font-semibold mb-4">Emoji Messages</h2>
      {isLoading ? (
        <p>Loading...</p>
      ) : data && data.length > 0 ? (
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr>
              <th className="border-b px-3 py-2 text-left">Name</th>
              <th className="border-b px-3 py-2 text-left">Message</th>
              <th className="border-b px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((msg) => (
              <tr key={msg.id} className="hover:bg-gray-50">
                <td className="p-2">{msg.name}</td>
                <td className="p-2">{msg.message}</td>
                <td className="p-2 text-center">
                  <button
                    onClick={() => handleDelete(msg.id)}
                    className="bg-gray-700 text-white py-1 px-3 rounded hover:bg-gray-600 transition"
                    disabled={deleteMutation.isPending}
                  >
                    {deleteMutation.isPending ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">No messages found.</p>
      )}
    </div>
  );
}
