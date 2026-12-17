
import { useState } from "react";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        console.log(username, password);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4">

            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">

                <h1 className="text-3xl font-bold text-center text-white mb-2">
                    Welcome Back
                </h1>

                <p className="text-gray-400 text-center mb-8">
                    Login to continue to your account
                </p>

                <form action={handleLogin} className="flex flex-col gap-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={username}
                            placeholder="Enter Username"
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition duration-200"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={password}
                            placeholder="Enter Password"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition duration-200"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 mt-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:from-indigo-600 hover:to-purple-700 hover:scale-[1.02] active:scale-95 transition duration-200 cursor-pointer"
                    >
                        Login
                    </button>

                </form>

                <p className="text-gray-400 text-sm text-center mt-6">
                    Don't have an account?
                    <span className="text-indigo-400 font-semibold ml-1 cursor-pointer hover:text-indigo-300">
                        Sign Up
                    </span>
                </p>

            </div>
        </div>
    );
};

export default Login;
