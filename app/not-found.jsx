import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] w-full flex items-center justify-center overflow-hidden px-6">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] blur-[200px] bg-main-color -z-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] blur-[150px] bg-main-secondary-color -z-20 animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] blur-[300px] bg-gradient-to-r from-main-color/30 to-main-secondary-color/30 -z-30"></div>

      <div className="text-center max-w-xl">
        <h1 className="text-[10rem] md:text-[14rem] font-extrabold leading-none bg-gradient-to-r from-white via-main-secondary-color to-white bg-clip-text text-transparent select-none">
          404
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
          Page not found
        </h2>
        <p className="text-gray-400 mt-4 mb-10 text-lg">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 border-2 border-main-color bg-main-color text-white rounded-md transition-all duration-300 hover:bg-transparent hover:text-main-color active:scale-95"
          >
            Back to home
          </Link>
          <Link
            href="/blogs"
            className="px-6 py-3 border-2 border-main-secondary-color text-main-secondary-color rounded-md transition-all duration-300 hover:bg-main-secondary-color hover:text-black active:scale-95"
          >
            Read the blog
          </Link>
        </div>
      </div>
    </div>
  );
}
