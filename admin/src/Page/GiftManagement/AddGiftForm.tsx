import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { addDoc, collection } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { db, storage } from "../../Firebase/Firebase.config";

interface GiftFormData {
  name: string;
  value: number;
  category: string;
  iconFile?: File | null;
  imageFile?: File | null;
}

export default function AddGiftForm() {
  const [form, setForm] = useState<GiftFormData>({
    name: "",
    value: 0,
    category: "",
    iconFile: null,
    imageFile: null,
  });

  const categories = ["Lucky", "Event", "Popular", "Luxury"];

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (!form.iconFile || !form.imageFile) {
        throw new Error("Both icon and image files are required");
      }

      const iconRef = ref(storage, `gifts/icons/${Date.now()}-${form.iconFile.name}`);
      await uploadBytes(iconRef, form.iconFile);
      const iconURL = await getDownloadURL(iconRef);

      const imageRef = ref(storage, `gifts/images/${Date.now()}-${form.imageFile.name}`);
      await uploadBytes(imageRef, form.imageFile);
      const imageURL = await getDownloadURL(imageRef);

      await addDoc(collection(db, "gifts"), {
        name: form.name,
        value: form.value,
        category: form.category,
        iconURL,
        imageURL,
        createdAt: new Date(),
      });

      return "Success";
    },

    onSuccess: () => {
      Swal.fire({
        title: "Uploaded!",
        text: "Gift uploaded successfully!",
        icon: "success",
        timer: 1500,
      });
      setForm({
        name: "",
        value: 0,
        category: "",
        iconFile: null,
        imageFile: null,
      });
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
      <h2 className="text-2xl font-semibold text-gray-700">Add New Gift</h2>

      {/* Gift Name */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">Gift Name</label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter gift name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>

      {/* Gift Value */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">Gift Value</label>
        <input
          type="number"
          className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter value"
          value={form.value}
          onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
          required
        />
      </div>

      {/* Category Dropdown */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">Category</label>
        <select
          className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
        >
          <option value="">Select Category</option>
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Gift Icon (PNG only) */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">
          Gift Icon (PNG)
        </label>
        <input
          type="file"
          accept="image/png"
          className="w-full"
          onChange={(e) =>
            setForm({ ...form, iconFile: e.target.files?.[0] || null })
          }
          required
        />
        {form.iconFile && (
          <img
            src={URL.createObjectURL(form.iconFile)}
            alt="Preview"
            className="w-16 h-16 object-contain mt-2"
          />
        )}
      </div>

      {/* Gift Image (SVG/WebP) */}
      <div>
        <label className="block text-gray-600 font-medium mb-1">
          Gift Image (SVG / WebP)
        </label>
        <input
          type="file"
          accept="image/svg+xml, image/webp"
          className="w-full"
          onChange={(e) =>
            setForm({ ...form, imageFile: e.target.files?.[0] || null })
          }
          required
        />
        {form.imageFile && (
          <img
            src={URL.createObjectURL(form.imageFile)}
            alt="Preview"
            className="w-20 h-20 object-contain mt-2"
          />
        )}
      </div>

      {/* Upload Button */}
      <button
        type="submit"
        disabled={isPending}
        className={`w-full text-white py-2 rounded-lg font-semibold transition 
          ${isPending ? "bg-gray-400" : "bg-gray-600 hover:bg-gray-700 cursor-pointer"}`}
      >
        {isPending ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Uploading...
          </span>
        ) : (
          "Upload Gift"
        )}
      </button>
    </form>
  );
}
