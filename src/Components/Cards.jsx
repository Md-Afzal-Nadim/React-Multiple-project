export default function Cards() {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
      
      {/* Image */}
      <img
        className="w-full h-56 object-cover"
        src="https://images.unsplash.com/photo-1502767089025-6572583495b0"
        alt="profile"
      />

      {/* Content */}
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Afzal Khan</h2>
        <p className="text-sm text-indigo-600 font-semibold mt-1">
          Frontend Developer
        </p>

        <p className="text-gray-600 mt-4 text-sm leading-relaxed">
          Passionate frontend developer who loves building modern, responsive,
          and user-friendly web interfaces using React and Tailwind CSS.
        </p>

        <button className="mt-5 px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
          View Profile
        </button>
      </div>
    </div>
  );
}
