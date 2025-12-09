import { useState, type ChangeEvent, type FormEvent } from "react";
import { FaSyncAlt } from "react-icons/fa"; // refresh/generate icon
import api from "../../Interceptor/interceptor";
import { toast } from "react-toastify";

interface AgencyForm {
    name: string;
    email: string;
    password: string;
    agencyId: string;
    isSeller: boolean;
}

export default function CreateAgencyAccount() {
    const [form, setForm] = useState<AgencyForm>({
        name: "",
        email: "",
        password: "",
        agencyId: "",
        isSeller: false,
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const generateAgencyId = () => {
         const id = `${Math.floor(100000 + Math.random() * 900000)}`; 
        setForm({ ...form, agencyId: id });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await api.post('/agency/register/agency', JSON.stringify(form))
            if (res.data) {
                toast.success(`Agency Account Create Successfully for This id ${form.agencyId}`)
            }

            
        } catch (err: unknown) {
            console.log(err)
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
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 to-blue-300 p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-6 border border-gray-200">
                <h2 className="text-3xl font-bold text-center text-gray-800">
                    Create Agency Account
                </h2>

                <form className="space-y-5" onSubmit={handleSubmit}>
                    {/* NAME */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">Name</label>
                        <input
                            name="name"
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                            placeholder="Agency Name"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>

                    {/* EMAIL */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                            placeholder="example@mail.com"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">Password</label>
                        <input
                            name="password"
                            type="text"
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                            placeholder="******"
                            value={form.password}
                            onChange={handleChange}
                        />
                    </div>

                    {/* AGENCY ID WITH GENERATE ICON */}
                    <div className="relative">
                        <label className="block mb-1 font-medium text-gray-700">Agency ID</label>
                        <input
                            name="agencyId"
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none pr-10"
                            placeholder="Click icon to generate"
                            value={form.agencyId}
                            onChange={handleChange}
                        />
                        <FaSyncAlt
                            className="absolute right-2 top-3/5 transform -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-800"
                            onClick={generateAgencyId}
                            title="Generate ID"
                        />
                    </div>

                    {/* SELLER CHECKBOX */}
                    <div className="flex items-center space-x-3">
                        <input
                            type="checkbox"
                            name="isSeller"
                            checked={form.isSeller}
                            onChange={handleChange}
                        />
                        <label className="text-gray-700">Are you a seller agency?</label>
                    </div>

                    {/* SUBMIT BUTTON */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-lg shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Creating..." : "Create Account"}
                    </button>
                </form>
            </div>
        </div>
    );
}
