import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <div className="max-w-lg w-full text-center space-y-6">
        {/* Brand name */}
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          BRIQ Foundation
        </h1>

        {/* One-liner */}
        <p className="text-lg text-gray-600">
          Real estate land &amp; property consulting in Chennai, Tamil Nadu,
          India — specialising in land acquisition and property development for
          landowners in the Chennai metropolitan region.
        </p>

        {/* Single CTA */}
        <Link
          href="/privacy-policy"
          className="inline-block mt-4 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-colors"
        >
          Privacy Policy
        </Link>
      </div>
    </main>
  );
}
