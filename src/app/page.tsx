export default function Home() {
  return (
    <div className="min-h-screen bg-black dark:bg-white">
      <main className="flex flex-col items-center justify-center min-h-screen gap-8 px-4 text-center">
        <div className="space-y-8 max-w-2xl mx-auto">
          <div className="space-y-4">
            <h1 className="text-6xl sm:text-7xl font-bold text-white dark:text-black">
              Hi, I'm Facundo
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-300 dark:text-gray-700">
              I <span className="font-semibold text-blue-400 dark:text-blue-600">build things</span>
            </p>

            <p className="text-base sm:text-lg text-gray-500 dark:text-gray-600 max-w-xl mx-auto">
              Software engineer interested in web development
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
