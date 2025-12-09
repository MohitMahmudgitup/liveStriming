import React, { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { addDoc, collection } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { db, storage } from "../../Firebase/Firebase.config";

interface FrameFormData {
  name: string;
  value: number;
  category: string;
  imageFile: File | null;
}

export default function ManageFrameForm() {
  const [form, setForm] = useState<FrameFormData>({
    name: "",
    value: 0,
    category: "",
    imageFile: null,
  });

  const [previewURL, setPreviewURL] = useState<string | null>(null);

  const categories = ["Entry", "VIP", "Frame"];

  // Cleanup object URL to avoid memory leak
  useEffect(() => {
    return () => {
      if (previewURL) URL.revokeObjectURL(previewURL);
    };
  }, [previewURL]);



  // Upload to Firebase
  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (!form.imageFile) throw new Error("Frame image is required");
      if (!form.category) throw new Error("Category is required");

      const storageRef = ref(
        storage,
        `frames/${Date.now()}-${form.imageFile.name}`
      );

      await uploadBytes(storageRef, form.imageFile);
      const imageURL = await getDownloadURL(storageRef);

      await addDoc(collection(db, "frames"), {
        name: form.name,
        value: form.value,
        category: form.category,
        imageURL,
        createdAt: new Date(),
      });

      return "Success";
    },
    onSuccess: () => {
      Swal.fire({
        title: "Uploaded!",
        text: "Frame uploaded successfully!",
        icon: "success",
        timer: 1500,
      });

      // Reset form + preview
      setForm({
        name: "",
        value: 0,
        category: "",
        imageFile: null,
      });

      setPreviewURL(null);
    },
    onError: (err: any) => {
      toast.error(err.message || "Upload failed!");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-md space-y-5"
    >
      <h2 className="text-2xl font-semibold text-gray-700">Add Frame</h2>

      {/* Frame Name */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">Frame Name</label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
          placeholder="Enter frame name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>

      {/* Frame Value */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">Frame Value</label>
        <input
          type="number"
          className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
          placeholder="Enter frame value"
          value={form.value}
          onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
          required
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">Category</label>
        <select
          className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
        >
          <option value="">Select Category</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Frame Image (SVG/WebP) */}
      {/* Frame Image (SVG / WebP) */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">
          Frame Image (SVG / WebP)
        </label>

        <input
          type="file"
          accept=".svga, .webp"
          className="w-full"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            const fileName = file.name.toLowerCase();

            if (!fileName.endsWith(".svga") && !fileName.endsWith(".webp")) {
              alert("Only SVGA and WebP files are allowed!");
              return;
            }

            setForm({ ...form, imageFile: file });
          }}
          required
        />

        {form.imageFile && (
          <div className="mt-3 p-2 border rounded-lg w-32 h-32 flex items-center justify-center bg-gray-100">
            <img
              src={URL.createObjectURL(form.imageFile)}
              alt="Preview"
              className="w-full h-full object-contain"
            />
          </div>
        )}
      </div>


      {/* Upload Button */}
      <button
        type="submit"
        disabled={isPending}
        className={`w-full text-white py-2 rounded-lg font-semibold transition ${isPending ? "bg-gray-400" : "bg-gray-700 hover:bg-gray-800"
          }`}
      >
        {isPending ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Uploading...
          </span>
        ) : (
          "Upload Frame"
        )}
      </button>
    </form>
  );
}
