import { LightbulbIcon } from "lucide-react";
import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-100 p-4">

      <div className="card bg-base-300 shadow-xl p-6 sm:p-10 text-center items-center">

        {/* Logo at top */}
        <div className="mb-4 flex items-center justify-start gap-2">
          <LightbulbIcon className="size-10 text-primary" />
          <span className="text-4xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary ">
            Mentorly
          </span>
        </div>

        {/* 404 Image */}
        <img
          src="/i3.svg" // replace with your preferred 404 image
          alt="Page Not Found"
          className="mx-auto mb-6 w-64 sm:w-96"
        />

        {/* Text */}
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Oops! Page Not Found</h1>
        <p className="text-base-content opacity-70 mb-6">
          The page you are looking for does not exist or has been moved.
        </p>

        {/* Go Home Button */}
        <Link to="/" className="btn btn-primary">
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
