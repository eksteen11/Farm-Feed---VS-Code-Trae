function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 via-green-200 to-green-300 flex flex-col">
      <nav className="bg-green-700 text-white p-4 flex justify-between items-center">
        <div className="text-2xl font-bold">Farm Feed</div>
        <div className="space-x-6">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Browse Listings</a>
          <a href="#" className="hover:underline">Pricing</a>
          <a href="#" className="hover:underline">Dashboard</a>
          <a href="#" className="hover:underline">Admin</a>
        </div>
      </nav>
      <main className="flex-grow flex flex-col items-center justify-center p-6">
        <section className="bg-white bg-opacity-60 backdrop-blur-md rounded-lg shadow-lg p-10 max-w-4xl text-center">
          <h1 className="text-5xl font-extrabold text-green-800 mb-4">Farm Feed Marketplace</h1>
          <p className="text-lg text-green-700 mb-6">Connecting farmers and suppliers with the best feed options.</p>
          <div className="space-x-4">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-300">Browse Listings</button>
            <button className="px-6 py-3 bg-transparent border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition duration-300">Post a Listing</button>
          </div>
        </section>
      </main>
      <footer className="bg-green-700 text-white p-4 text-center">
        &copy; 2024 Farm Feed Marketplace. All rights reserved.
      </footer>
    </div>
  );
}

export default App;