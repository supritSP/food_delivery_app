import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const Error = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
                <div className="text-6xl mb-4">😕</div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Oops! Page not found</h1>
                <p className="text-gray-600 mb-8">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center px-6 py-3 bg-swiggy-orange text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                >
                    <Home className="w-5 h-5 mr-2" />
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default Error;