import { AlertTriangle } from "lucide-react";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 text-center">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-md w-full">
        <AlertTriangle className="w-16 h-16 mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2">Unauthorized</h1>
        <p className="text-gray-600 mb-6">
          You do not have permission to access this page.
        </p>
        <a
          href="/"
          className="px-6 py-3 bg-black text-white rounded-xl shadow hover:opacity-80 transition"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}
