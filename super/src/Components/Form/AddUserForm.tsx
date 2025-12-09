import React, { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { getNames } from "country-list";
import { FaUserPlus } from "react-icons/fa";
import { Eye, EyeOff } from "lucide-react";
import { createAdmins } from "../../api/api";
import { useMutation } from "@tanstack/react-query";
import useAuth from "../../Hooks/useAuth";


export interface IFormInput {
    fullName: string;
    email: string;
    country: string;
    password: string;
    role: "mother" | "super" | "admin" | "master";
}

// const isAdmin = false
const AddUserForm: React.FC = () => {
    const { adminData } = useAuth()
    const [togglePass, setTogglePass] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<IFormInput>();
    const mutation = useMutation({
        mutationFn: (newAdminUserData: IFormInput) => createAdmins(newAdminUserData),
    })
    const countries = getNames();

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        console.log("Form Data:", data);
        const response = mutation.mutate(data)
        console.log(response)
        reset();
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden">

                {/* Header */}
                <div className="bg-[#293547] p-5 text-center">
                    <h2 className="text-2xl font-bold text-white flex justify-center items-center gap-2">
                        <FaUserPlus /> Create New Admin User
                    </h2>
                    <p className="text-gray-400 text-sm mt-1">Enter details to register a new member</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">

                    {/* Full Name */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
                        <input
                            type="text"
                            placeholder="Ex: John Doe"
                            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${errors.fullName ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"
                                }`}
                            {...register("fullName", { required: "Full Name is required" })}
                        />
                        {errors.fullName && (
                            <span className="text-red-500 text-xs mt-1">{errors.fullName.message}</span>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Email Address</label>
                        <input
                            type="email"
                            placeholder="Ex: user@example.com"
                            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${errors.email ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"
                                }`}
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                    message: "Invalid email address",
                                },
                            })}
                        />
                        {errors.email && (
                            <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>
                        )}
                    </div>
                    {/* Password Field with Toggle */}
                    <div className="relative">
                        <label className="block text-gray-700 font-semibold mb-1">Enter a Password</label>
                        <input
                            // togglePass true = text, false = password
                            type={togglePass ? "text" : "password"}
                            placeholder="********"
                            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${errors.password ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"}`}
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters"
                                }
                            })}
                        />

                        {/* Toggle Icon Positioned Absolute */}
                        <div
                            className="absolute right-3 top-[42px] text-gray-500 cursor-pointer hover:text-gray-700"
                            onClick={() => setTogglePass(!togglePass)}
                        >
                            {togglePass ? <EyeOff size={20} /> : <Eye size={20} />}
                        </div>

                        {errors.password && (
                            <span className="text-red-500 text-xs mt-1">{errors.password.message}</span>
                        )}
                    </div>

                    {/* Country Selection */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Country</label>
                        <select
                            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 bg-white ${errors.country ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"
                                }`}
                            {...register("country", { required: "Please select a country" })}
                        >
                            <option value="">Select Country</option>
                            {countries.map((country, index) => (
                                <option key={index} value={country}>
                                    {country}
                                </option>
                            ))}
                        </select>
                        {errors.country && (
                            <span className="text-red-500 text-xs mt-1">{errors.country.message}</span>
                        )}
                    </div>

                    {/* Role Selection (Fixed 4 Roles) */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Assign Role</label>
                        <select
                            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 bg-white ${errors.role ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"
                                }`}
                            {...register("role", { required: "Please assign a role" })}
                        >
                            <option value="">Select Role</option>
                            {
                                adminData?.role && adminData.role == 'admin' ? <option value="admin">Admin</option> : adminData?.role === 'super' ?
                                    <>
                                        <option value="super">Super</option>
                                        <option value="admin">Admin</option>
                                    </>
                                    : adminData?.role === 'master' ? <>
                                        <option value="master">Master</option>
                                        <option value="admin">Admin</option>
                                        <option value="super">Super</option>
                                    </> : adminData?.role === 'mother' ? <>
                                        <option value="mother">Mother</option>
                                        <option value="master">Master</option>
                                        <option value="admin">Admin</option>
                                        <option value="super">Super</option>
                                    </> : ''

                            }


                        </select>
                        {errors.role && (
                            <span className="text-red-500 text-xs mt-1">{errors.role.message}</span>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-[#293547] cursor-pointer text-white font-bold py-3 rounded-lg hover:bg-[#1f2836] transition duration-300 shadow-md mt-2"
                    >
                        Create User
                    </button>

                </form>
            </div>
        </div>
    );
};

export default AddUserForm;