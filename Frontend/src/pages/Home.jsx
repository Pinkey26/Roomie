

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b">
        <div className="flex items-center space-x-2">
          {/* Logo */}
          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">*</span>
          </div>
          <span className="text-lg font-semibold">Roomie</span>
        </div>

        <nav className="flex items-center space-x-6">
          <a href="#" className="text-gray-700 hover:text-gray-900">
            About
          </a>
          <a href="#" className="text-gray-700 hover:text-gray-900">
            Contact
          </a>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            login
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center text-center mt-24 px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Find Your Perfect Space
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-xl">
          Whether you're a student looking for a room or an owner with a
          property, we connect you.
        </p>

        {/* Options */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Student Card */}
          <div className="w-64 h-40 bg-white shadow-sm rounded-xl border flex flex-col items-center justify-center p-6 hover:shadow-md transition">
            <div className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-full mb-4">
              🎓
            </div>
            <h2 className="text-lg font-semibold text-gray-900">I'm a Student</h2>
            <p className="text-sm text-gray-500">Find your next home</p>
          </div>

          {/* Owner Card */}
          <div className="w-64 h-40 bg-white shadow-sm rounded-xl border flex flex-col items-center justify-center p-6 hover:shadow-md transition">
            <div className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-full mb-4">
              🏠
            </div>
            <h2 className="text-lg font-semibold text-gray-900">I'm an Owner</h2>
            <p className="text-sm text-gray-500">List your property</p>
          </div>
        </div>
      </main>
    </div>
  );
}
