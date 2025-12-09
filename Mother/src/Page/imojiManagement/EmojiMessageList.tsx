import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../Firebase/Firebase.config";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { useEffect, useRef } from "react";
import { Player, Downloader } from "svga.lite";

interface EmojiMessage {
  id: string;
  name: string;
  message: string;
  fileURL?: string | null; // WebP or SVGA URL
}

export default function EmojiMessageList() {
  const queryClient = useQueryClient();
  const svgaPlayers = useRef<Record<string, Player>>({}); // Track SVGA players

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

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await deleteDoc(doc(db, "emojiMessages", id));
    },
    onSuccess: () => {
      toast.success("Message deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["emojiMessages"] });
    },
    onError: (err: any) => {
      toast.error(err.message || "Delete failed!");
    },
  });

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

  // Initialize SVGA players
  useEffect(() => {
    data?.forEach((msg) => {
      if (!msg.fileURL || svgaPlayers.current[msg.id]) return;

      // Check extension properly (remove query string)
      const fileExt = msg.fileURL.split("?")[0].split(".").pop()?.toLowerCase();
      if (fileExt !== "svga") return;

      const canvas = document.getElementById(`svga-${msg.id}`) as HTMLCanvasElement | null;
      if (!canvas) return;

      const player = new Player(canvas) as any;
      svgaPlayers.current[msg.id] = player;
      const downloader = new Downloader();

      downloader.get(msg.fileURL).then((videoItem) => {
        player.setVideoItem(videoItem);
        player.start();
      });
    });

    return () => {
      Object.values(svgaPlayers.current).forEach((player) => player.clear());
      svgaPlayers.current = {};
    };
  }, [data]);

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
              <th className="border-b px-3 py-2 text-left">File</th>
              <th className="border-b px-3 py-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((msg) => {
              const fileExt = msg.fileURL?.split("?")[0].split(".").pop()?.toLowerCase();
              return (
                <tr key={msg.id} className="hover:bg-gray-50">
                  <td className="p-2">{msg.name}</td>
                  <td className="p-2">{msg.message}</td>
                  <td className="p-2">
                    {msg.fileURL ? (
                      fileExt === "svga" ? (
                        <canvas
                          id={`svga-${msg.id}`}
                          className="w-24 h-24 bg-gray-100 rounded-lg"
                        />
                      ) : (
                        <img
                          src={msg.fileURL}
                          alt={msg.name}
                          className="w-24 h-24 object-contain rounded-lg"
                        />
                      )
                    ) : (
                      <span className="text-gray-400">No file</span>
                    )}
                  </td>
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
              );
            })}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">No messages found.</p>
      )}
    </div>
  );
}
