import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { db } from "../../Firebase/Firebase.config";

export default function CoinGenerationForm() {
  const [amount, setAmount] = useState<number>(0);

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (amount <= 0) throw new Error("Amount must be greater than 0");

      await addDoc(collection(db, "coinGenerations"), {
        amount,
        createdBy: "Admin", 
        createdAt: serverTimestamp(),
      });

      return "Success";
    },
    onSuccess: () => {
      Swal.fire({
        title: "Success!",
        text: `Generated ${amount} coins successfully`,
        icon: "success",
        timer: 1500,
      });
      setAmount(0);
    },
    onError: (err: any) => {
      toast.error(err.message || "Generation failed!");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md space-y-5"
    >
      <h2 className="text-2xl font-semibold text-gray-700">Generate Coins</h2>

      <div>
        <label className="block text-gray-600 font-medium mb-1">Amount</label>
        <input
          type="number"
          className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          required
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className={`w-full text-white py-2 rounded-lg font-semibold transition ${
          isPending ? "bg-gray-400" : "bg-gray-600 hover:bg-gray-700 cursor-pointer"
        }`}
      >
        {isPending ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Generating...
          </span>
        ) : (
          "Generate"
        )}
      </button>
    </form>
  );
}
