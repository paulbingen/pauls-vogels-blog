export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <span className="text-xl">🐦</span>
            <span className="text-gray-600">Pauls Vogels - Mijn vogelavonturen</span>
          </div>
          <div className="text-sm text-gray-500">
            © 2024 Paul. Gemaakt met ❤️ en Next.js
          </div>
        </div>
      </div>
    </footer>
  );
}
