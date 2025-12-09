import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../Firebase/Firebase.config";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

//* pass: ms.live1454
//* email: ms.live.admin@gmail.com

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            const userCreadential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCreadential.user;
            if (!user) {
                throw new Error("User not found!")
            }
            const userRef = doc(db, "adminUsers", user.uid);
            const userSnap = await getDoc(userRef);

            if (!userSnap.exists()) {

                await setDoc(userRef, {
                    uid: user.uid,
                    email: user.email,
                    role: "admin", 
                    status: "active",
                    createdAt: serverTimestamp(),
                    updatedAt: serverTimestamp(),
                });

                // console.log("✅ New admin user added to Firestore!");
            }
            toast.success('login Successfully')
            navigate('/')
        } catch (err: any) {
            toast.error(err.message)
            setError(err.message);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-700 to-pink-500 px-4">
            <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md">
                <h2 className="text-4xl font-bold mb-8 text-center text-gray-800">
                    Welcome Back
                </h2>

                <form onSubmit={handleLogin} className="space-y-6">
                    {/* Email */}
                    <div>
                        <label className="block text-gray-700 mb-2 font-medium">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <label className="block text-gray-700 mb-2 font-medium">Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 pr-12 transition"
                            required
                        />
                        <span
                            className="absolute right-4 top-2/3 transform -translate-y-1/2 text-gray-500 cursor-pointer text-xl"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                        </span>
                    </div>

                    {/* Error */}
                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition-colors font-semibold text-lg"
                    >
                        Login
                    </button>
                </form>

                {/* <p className="mt-6 text-center text-gray-600">
          Don't have an account?{" "}
          <a href="/signup" className="text-purple-600 font-semibold hover:underline">
            Sign up
          </a>
        </p> */}
            </div>
        </div>
    );
};

export default Login;
