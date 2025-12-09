import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../Firebase/Firebase.config";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

interface Emoji {
  id: string;
  name: string;
  imageURL: string;
}

export default function EmojiImageList() {
  const queryClient = useQueryClient();

  // 🔹 Fetch emojis
  const { data, isLoading } = useQuery<Emoji[]>({
    queryKey: ["emojis"],
    queryFn: async () => {
      const snapshot = await getDocs(collection(db, "emojis"));
      const emojis: Emoji[] = [];
      snapshot.forEach((docSnap) => {
        emojis.push({ id: docSnap.id, ...(docSnap.data() as any) });
      });
      return emojis;
    },
  });

  // 🔹 Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await deleteDoc(doc(db, "emojis", id));
    },
    onSuccess: () => {
      toast.success("Emoji deleted successfully!");
      queryClient.invalidateQueries({queryKey:["emojis"]});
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
    <div className="bg-white shadow rounded-lg p-4 space-y-4">
      <h2 className="text-xl font-semibold mb-4">Emoji Images</h2>
      {isLoading ? (
        <p>Loading...</p>
      ) : data && data.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data.map((emoji) => (
            <div
              key={emoji.id}
              className="border p-2 rounded-md flex flex-col items-center"
            >
              <img
                src={emoji.imageURL}
                alt={emoji.name}
                className="w-20 h-20 object-contain mb-2"
              />
              <p className="text-gray-700 font-medium">{emoji.name}</p>
              <button
                onClick={() => handleDelete(emoji.id)}
                className="mt-2 bg-gray-700 text-white cursor-pointer py-1 px-3 rounded hover:bg-gray-500 transition"
                disabled={deleteMutation.isPending}
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete"}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No emojis found.</p>
      )}
    </div>
  );
}
