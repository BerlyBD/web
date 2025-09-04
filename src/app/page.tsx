export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Title */}
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-800">
                Analisis Sentimen PLN Mobile
              </h1>
            </div>

            {/* Navigation Links */}
<nav className="flex space-x-8">
  <a href="/" className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-1">
    Dashboard
  </a>
  <a href="/explorasi-ulasan" className="text-gray-600 hover:text-gray-800 transition-colors">
    Eksplorasi Ulasan
  </a>
</nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-8">
        {/* Dashboard Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            Dashboard Analisis
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ringkasan hasil analisis sentimen dari ulasan pengguna aplikasi PLN Mobile. 
            Dashboard ini menyajikan gambaran umum tentang persepsi publik terhadap aplikasi.
          </p>
        </div>

        {/* Total Ulasan */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-semibold text-gray-700 mb-4">
            Total Ulasan Dianalisis
          </h3>
          <div className="text-6xl font-bold text-blue-600">1000</div>
        </div>

        {/* Sentiment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 max-w-2xl mx-auto">
          {/* Positive Sentiment */}
          <div className="bg-green-50 rounded-2xl p-8 text-center border-2 border-green-200">
            <h4 className="text-xl font-semibold text-green-800 mb-4">
              Sentimen Positif
            </h4>
            <div className="text-5xl font-bold text-green-600 mb-2">65.6%</div>
            <div className="text-lg text-green-700">656 ulasan</div>
          </div>

          {/* Negative Sentiment */}
          <div className="bg-red-50 rounded-2xl p-8 text-center border-2 border-red-200">
            <h4 className="text-xl font-semibold text-red-800 mb-4">
              Sentimen Negatif
            </h4>
            <div className="text-5xl font-bold text-red-600 mb-2">34.4%</div>
            <div className="text-lg text-red-700">344 ulasan</div>
          </div>
        </div>

        {/* Pie Chart Section */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-8">
            Distribusi Sentimen Keseluruhan
          </h3>
          
          {/* Pie Chart Container */}
          <div className="relative w-80 h-80 mx-auto mb-6">
            {/* Pie Chart */}
            <svg className="w-full h-full" viewBox="0 0 100 100">
              {/* Positive Segment */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#10B981"
                strokeWidth="20"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * 0.656)}
                transform="rotate(-90 50 50)"
              />
              
              {/* Negative Segment */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#EF4444"
                strokeWidth="20"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * 0.344)}
                transform="rotate(-90 50 50)"
              />
              
              {/* Center Circle */}
              <circle
                cx="50"
                cy="50"
                r="30"
                fill="white"
              />
            </svg>

            {/* Center Text */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="text-2xl font-bold text-gray-800">65.6% Positif</div>
              <div className="text-sm text-gray-600">vs 34.4% Negatif</div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex justify-center space-x-12">
            <div className="flex items-center">
              <div className="w-5 h-5 bg-green-500 rounded-full mr-3"></div>
              <span className="text-lg text-gray-700">Positif (65.6%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-5 h-5 bg-red-500 rounded-full mr-3"></div>
              <span className="text-lg text-gray-700">Negatif (34.4%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center text-gray-500 text-lg mt-12 pb-8">
        <p>Data diperoleh dari ulasan pengguna di platform app store</p>
      </div>
    </div>
  );
}
