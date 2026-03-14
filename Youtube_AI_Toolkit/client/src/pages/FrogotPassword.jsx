import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await axios.post('http://localhost:3000/api/user/forgot-password', {
                email,
            });
            setMessage(response.data.message);
        } catch (error) {
            setMessage('Something went wrong. Try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-200 to-yellow-200 px-4">
            <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 space-y-6 border border-gray-200">
                <h2 className="text-3xl font-bold text-center text-violet-700">Forgot Password</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2 rounded-lg bg-violet-500 text-white font-semibold hover:bg-violet-600 transition transform hover:scale-105 disabled:opacity-50"
                    >
                        {loading ? 'Sending...' : 'Send Reset Link'}
                    </button>
                </form>
                {message && (
                    <p className="text-center text-md font-medium text-amber-700">{message}</p>
                )}
                <p className="text-sm text-center text-gray-600 mt-6">
                    Want to Log In <Link to={"/login"} className="text-indigo-600 hover:underline">Click Here</Link>
                </p>
            </div>
        </div>
    );
}

export default ForgotPassword;
