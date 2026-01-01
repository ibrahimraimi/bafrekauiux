import React from "react";
import { Link } from "react-router-dom";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to console in development
    console.error("Error caught by ErrorBoundary:", error, errorInfo);

    // You can also log to an error reporting service here
    // Example: logErrorToService(error, errorInfo);

    this.setState({
      error,
      errorInfo,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col justify-center items-center px-4 min-h-screen">
          <div className="space-y-6 max-w-md text-center">
            <div className="text-[80px] md:text-[120px] font-bold text-gray-200 leading-none">
              ⚠️
            </div>

            <h1 className="text-[32px] md:text-[48px] font-bold text-black">
              Something went wrong
            </h1>

            <p className="text-[16px] md:text-[18px] text-gray-700 leading-[1.6]">
              We're sorry for the inconvenience. An unexpected error occurred.
              Please try refreshing the page or return to the homepage.
            </p>

            <div className="flex flex-col gap-4 justify-center items-center pt-4 sm:flex-row">
              <button
                onClick={() => window.location.reload()}
                className="bg-black text-white py-3 px-6 rounded-full text-[14px] md:text-[16px] font-medium hover:bg-gray-800 transition-colors duration-300"
              >
                Refresh Page
              </button>

              <Link
                to="/"
                className="bg-transparent border-2 border-black text-black py-3 px-6 rounded-full text-[14px] md:text-[16px] font-medium hover:bg-gray-50 transition-colors duration-300"
              >
                Go to Homepage
              </Link>
            </div>

            {process.env.NODE_ENV === "development" && this.state.error && (
              <details className="p-4 mt-8 text-left bg-gray-50 rounded-lg">
                <summary className="cursor-pointer font-medium text-[14px] text-gray-700">
                  Error Details (Development Only)
                </summary>
                <div className="mt-4 space-y-2">
                  <p className="text-[12px] text-red-600 font-mono">
                    {this.state.error.toString()}
                  </p>
                  <pre className="text-[10px] text-gray-600 overflow-auto">
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </div>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
