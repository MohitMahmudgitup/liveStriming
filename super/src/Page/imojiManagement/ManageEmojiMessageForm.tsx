import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { addDoc, collection } from "firebase/firestore";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { db } from "../../Firebase/Firebase.config";

interface EmojiMessageFormData {
  name: string;
  message: string;
}

export default function ManageEmojiMessageForm() {
  const [form, setForm] = useState<EmojiMessageFormData>({
    name: "",
    message: "",
  });

  // 🔥 Mutation to save message
  const mutation = useMutation({
    mutationFn: async () => {
      try {
        if (!form.name || !form.message) throw new Error("All fields are required");

        const docRef = await addDoc(collection(db, "emojiMessages"), {
          name: form.name,
          message: form.message,
          createdAt: new Date(),
        });

        if (!docRef.id) throw new Error("Failed to save message");

        return docRef.id;
      } catch (error: any) {
        throw new Error(error.message || "Save failed");
      }
    },
    onSuccess: () => {
      Swal.fire({
        title: "Saved!",
        text: "Emoji message saved successfully!",
        icon: "success",
        timer: 1500,
      });

      setForm({ name: "", message: "" });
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

      {/* Save Button */}
      <button
        type="submit"
        disabled={mutation.isPending}
        className={`w-full text-white py-2 rounded-lg font-semibold transition 
          ${mutation.isPending ? "bg-gray-500" : "bg-gray-700 hover:bg-gray-600 cursor-pointer"}`}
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
