import { useState, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

interface LoginForm {
    agencyId: string;
    password: string;
}

export default function LoginAgency() {
    const navigate = useNavigate();
    const [form, setForm] = useState<LoginForm>({
        agencyId: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/agency/login/agency`, form);
            if (res.data) {
                toast.success(`Agency Account Login Successfully for This id ${form.agencyId}`);
                localStorage.setItem('agency-info', JSON.stringify(res.data));
                navigate('/');
            }

        } catch (err: unknown) {
            console.error(err);
            if (err && typeof err === "object" && "response" in err && (err as any).response?.data?.message) {
                // Axios-style error
                toast.error((err as any).response.data.message);
            } else if (err instanceof Error) {
                // native JS Error
                toast.error(err.message);
            } else {
                toast.error("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 to-pink-200 p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-6 border border-gray-200">
                <h2 className="text-3xl font-bold text-center text-gray-800">Agency Login</h2>

                {error && <p className="text-red-500 text-center">{error}</p>}

                <form className="space-y-5" onSubmit={handleSubmit}>
                    {/* AGENCY ID */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">Agency ID</label>
                        <input
                            name="agencyId"
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
                            placeholder="AG12345"
                            value={form.agencyId}
                            onChange={handleChange}
                        />
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">Password</label>
                        <input
                            name="password"
                            type="password"
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
                            placeholder="******"
                            value={form.password}
                            onChange={handleChange}
                        />
                    </div>

                    {/* SUBMIT BUTTON */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-purple-600 cursor-pointer hover:bg-purple-700 text-white py-3 rounded-xl text-lg shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
}
