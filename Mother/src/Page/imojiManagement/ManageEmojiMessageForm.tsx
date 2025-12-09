// import React, { useState } from "react";
// import { useMutation } from "@tanstack/react-query";
// import { addDoc, collection } from "firebase/firestore";
// import Swal from "sweetalert2";
// import toast from "react-hot-toast";
// import { db } from "../../Firebase/Firebase.config";

// interface EmojiMessageFormData {
//   name: string;
//   message: string;
// }

// export default function ManageEmojiMessageForm() {
//   const [form, setForm] = useState<EmojiMessageFormData>({
//     name: "",
//     message: "",
//   });

//   const mutation = useMutation({
//     mutationFn: async () => {
//       try {
//         if (!form.name || !form.message) throw new Error("All fields are required");

//         const docRef = await addDoc(collection(db, "emojiMessages"), {
//           name: form.name,
//           message: form.message,
//           createdAt: new Date(),
//         });

//         if (!docRef.id) throw new Error("Failed to save message");

//         return docRef.id;
//       } catch (error: any) {
//         throw new Error(error.message || "Save failed");
//       }
//     },
//     onSuccess: () => {
//       Swal.fire({
//         title: "Saved!",
//         text: "Emoji message saved successfully!",
//         icon: "success",
//         timer: 1500,
//       });

//       setForm({ name: "", message: "" });
//     },
//     onError: (error: any) => {
//       toast.error(`Save failed: ${error.message}`);
//     },
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     mutation.mutate();
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-md space-y-5"
//     >
//       <h2 className="text-2xl font-semibold text-gray-700">Add Emoji Message</h2>

//       {/* Name */}
//       <div>
//         <label className="block text-gray-600 font-medium mb-1">Name</label>
//         <input
//           type="text"
//           className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="Enter name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           required
//         />
//       </div>

//       {/* Message */}
//       <div>
//         <label className="block text-gray-600 font-medium mb-1">Message</label>
//         <textarea
//           className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="Enter message"
//           rows={4}
//           value={form.message}
//           onChange={(e) => setForm({ ...form, message: e.target.value })}
//           required
//         />
//       </div>

//       {/* Save Button */}
//       <button
//         type="submit"
//         disabled={mutation.isPending}
//         className={`w-full text-white py-2 rounded-lg font-semibold transition 
//           ${mutation.isPending ? "bg-gray-500" : "bg-gray-700 hover:bg-gray-600 cursor-pointer"}`}
//       >
//         {mutation.isPending ? (
//           <span className="flex items-center justify-center gap-2">
//             <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
//             Saving...
//           </span>
//         ) : (
//           "Save Message"
//         )}
//       </button>
//     </form>
//   );
// }



import React, { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { addDoc, collection } from "firebase/firestore";
import { db, storage } from "../../Firebase/Firebase.config";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { Player, Downloader } from "svga.lite";

interface EmojiMessageFormData {
  name: string;
  message: string;
  file: File | null;
}

export default function ManageEmojiMessageForm() {
  const [form, setForm] = useState<EmojiMessageFormData>({
    name: "",
    message: "",
    file: null,
  });

  const [previewURL, setPreviewURL] = useState<string | null>(null);
  const svgaRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef<Player | null>(null);

  // Cleanup object URL on unmount or file change
  useEffect(() => {
    return () => {
      if (previewURL) URL.revokeObjectURL(previewURL);
      playerRef.current?.clear();
      playerRef.current = null;
    };
  }, [previewURL]);

  // Handle file selection and validation
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    // const allowedExtensions = [".webp", ".svga"];
    const fileName = file.name.toLowerCase();
    const isSVGA = fileName.endsWith(".svga");
    const isWebP = fileName.endsWith(".webp");

    if (!isSVGA && !isWebP) {
      toast.error("Only SVGA or WebP files are allowed!");
      e.target.value = "";
      setForm({ ...form, file: null });
      setPreviewURL(null);
      return;
    }

    setForm({ ...form, file });
    setPreviewURL(URL.createObjectURL(file));
  };

  // Initialize SVGA player if the file is SVGA
  useEffect(() => {
    if (!form.file || !previewURL) return;
    if (!form.file.name.toLowerCase().endsWith(".svga")) return;
    if (!svgaRef.current) return;

    const player = new Player(svgaRef.current) as any;
    playerRef.current = player;

    const downloader = new Downloader();
    downloader.get(previewURL).then((videoItem) => {
      player.setVideoItem(videoItem);
      player.start();
    });

    return () => {
      player.clear();
      playerRef.current = null;
    };
  }, [previewURL, form.file]);

  // Upload to Firebase Firestore & Storage
  const mutation = useMutation({
    mutationFn: async () => {
      if (!form.name || !form.message) throw new Error("All fields are required");

      let fileURL: string | null = null;

      if (form.file) {
        const storageRef = ref(storage, `emojiFiles/${Date.now()}-${form.file.name}`);
        await uploadBytes(storageRef, form.file);
        fileURL = await getDownloadURL(storageRef);
      }

      const docRef = await addDoc(collection(db, "emojiMessages"), {
        name: form.name,
        message: form.message,
        fileURL,
        createdAt: new Date(),
      });

      if (!docRef.id) throw new Error("Failed to save message");
      return docRef.id;
    },
    onSuccess: () => {
      Swal.fire({
        title: "Saved!",
        text: "Emoji message saved successfully!",
        icon: "success",
        timer: 1500,
      });

      setForm({ name: "", message: "", file: null });
      setPreviewURL(null);
      playerRef.current?.clear();
      playerRef.current = null;
    },
    onError: (error: any) => {
      toast.error(`Save failed: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-md space-y-5"
    >
      <h2 className="text-2xl font-semibold text-gray-700">Add Emoji Message</h2>

      {/* Name */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">Name</label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>

      {/* Message */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">Message</label>
        <textarea
          className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        />
      </div>

      {/* File Upload */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">
          Attach File (WebP / SVGA)
        </label>
        <input type="file" accept=".webp,.svga" className="w-full" onChange={handleFileChange} />

        {/* Preview */}
        {previewURL && form.file && form.file.name.toLowerCase().endsWith(".svga") ? (
          <canvas
            ref={svgaRef as React.RefObject<HTMLCanvasElement>}
            className="w-32 h-32 mt-2 bg-gray-100 rounded-lg"
          />
        ) : previewURL && form.file ? (
          <div className="w-32 h-32 mt-2 bg-gray-100 rounded-lg flex items-center justify-center">
            <img src={previewURL} alt="Preview" className="w-full h-full object-contain" />
          </div>
        ) : null}
      </div>

      {/* Save Button */}
      <button
        type="submit"
        disabled={mutation.isPending}
        className={`w-full text-white py-2 rounded-lg font-semibold transition ${
          mutation.isPending ? "bg-gray-500" : "bg-gray-700 hover:bg-gray-600 cursor-pointer"
        }`}
      >
        {mutation.isPending ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Saving...
          </span>
        ) : (
          "Save Message"
        )}
      </button>
    </form>
  );
}
