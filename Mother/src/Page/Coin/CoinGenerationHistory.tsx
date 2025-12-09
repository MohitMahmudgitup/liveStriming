import { useQuery } from "@tanstack/react-query";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../../Firebase/Firebase.config";

interface CoinGeneration {
  id: string;
  amount: number;
  createdBy: string;
  createdAt: any;
}

export default function CoinGenerationHistory() {
  // 🔹 Fetch generation history (latest first)
  const { data, isLoading } = useQuery<CoinGeneration[]>({
    queryKey: ["coinGenerations"],
    queryFn: async () => {
      const q = query(
        collection(db, "coinGenerations"),
        orderBy("createdAt", "desc")
      );
      const snapshot = await getDocs(q);
      const history: CoinGeneration[] = [];
      snapshot.forEach((docSnap) => {
        history.push({ id: docSnap.id, ...(docSnap.data() as any) });
      });
      return history;
    },
  });

  // 🔹 Compute total balance
  const totalBalance = data?.reduce((sum, item) => sum + item.amount, 0) || 0;

  return (
    <div className="bg-white shadow rounded-lg p-4 overflow-x-auto space-y-4">
      <h2 className="text-xl font-semibold">Coin Generation History</h2>

      {/* Total Balance & Reset */}
      <div className="flex items-center justify-between bg-gray-100 p-3 rounded-md">
        <span className="font-medium text-gray-700">Total Balance: {totalBalance}</span>
        <button className="bg-gray-500 text-white py-1 px-3 rounded cursor-not-allowed opacity-70">
          Reset
        </button>
      </div>

      {/* Table */}
      {isLoading ? (
        <p>Loading...</p>
      ) : data && data.length > 0 ? (
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr>
              <th className="border-b px-3 py-2 text-left">#</th>
              <th className="border-b px-3 py-2 text-left">Amount</th>
              <th className="border-b px-3 py-2 text-left">Created By</th>
              <th className="border-b px-3 py-2 text-left">Created At</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="p-2">{idx + 1}</td>
                <td className="p-2">{item.amount}</td>
                <td className="p-2">{item.createdBy}</td>
                <td className="p-2">
                  {item.createdAt?.toDate
                    ? item.createdAt.toDate().toLocaleString()
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">No generation history found.</p>
      )}
    </div>
  );
}
