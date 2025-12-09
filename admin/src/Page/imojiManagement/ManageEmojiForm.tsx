import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { addDoc, collection } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { db, storage } from "../../Firebase/Firebase.config";

interface EmojiFormData {
    name: string;
    imageFile: File | null;
}

export default function ManageEmojiForm() {
    const [form, setForm] = useState<EmojiFormData>({
        name: "",
        imageFile: null,
    });

    const mutation = useMutation({
        mutationFn: async () => {
            if (!form.imageFile) throw new Error("Image file missing");

            try {
                const storageRef = ref(
                    storage,
                    `emojis/${Date.now()}-${form.imageFile.name}`
                );
                const snapshot = await uploadBytes(storageRef, form.imageFile);

                if (!snapshot) throw new Error("Failed to upload image");

                const imageURL = await getDownloadURL(storageRef);

                if (!imageURL) throw new Error("Failed to get image URL");

                await addDoc(collection(db, "emojis"), {
                    name: form.name,
                    imageURL,
                    createdAt: new Date(),
                });
                return imageURL;
            } catch (error: any) {
                throw new Error(error.message || "Upload failed");
            }
        },
        onSuccess: () => {
            Swal.fire({
                title: "Success!",
                text: "Emoji uploaded successfully",
                icon: "success",
                timer: 1500,
            });
            setForm({ name: "", imageFile: null });
        },
        onError: (error: any) => {
            toast.error(`Upload failed: ${error.message}`);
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
            <h2 className="text-2xl font-semibold text-gray-700">Add Emoji</h2>

            {/* Emoji Name */}
            <div>
                <label className="block text-gray-600 font-medium mb-1">Emoji Name</label>
                <input
                    type="text"
                    className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter emoji name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />
            </div>

            {/* Emoji Image */}
            <div>
                <label className="block text-gray-600 font-medium mb-1">
                    Emoji Image (SVG / WebP)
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
                        alt="Emoji Preview"
                        className="w-20 h-20 object-contain mt-2"
                    />
                )}
            </div>

            {/* Upload Button */}
            <button
                type="submit"
                disabled={mutation.isPending}
                className={`w-full text-white py-2 rounded-lg font-semibold transition 
          ${mutation.isPending ? "bg-gray-600" : "bg-gray-700 hover:bg-gray-600 cursor-pointer"}`}
            >
                {mutation.isPending ? (
                    <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Uploading...
                    </span>
                ) : (
                    "Upload Emoji"
                )}
            </button>
        </form>
    );
}
