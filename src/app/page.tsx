import Image from "next/image";

export default function Home() {
  return (
    <>

      {/* HERO */}
      <section className="relative h-[70vh]">
        <Image
          src="/Home.jpg"
          alt="Hotel Hehehe"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex items-center">
          <div className="px-6 md:px-10 max-w-2xl text-white">
            <h1 className="text-4xl md:text-6xl font-bold">
              Selamat Datang di Hotelhehehe
            </h1>

            <p className="mt-4 text-lg font-semibold">
              Nikmati kenyamanan, kemewahan, dan pelayanan terbaik bintang 5 di Surabaya.
            </p>

            <button className="mt-6 bg-blue-600 hover:bg-black transition px-6 py-3 rounded-full">
              PESAN SEKARANG
            </button>
          </div>
        </div>
      </section>

      {/* KAMAR */}
      <section className="px-6 md:px-10 py-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">
          Tersedia Kamar
        </h2>

        <div className="grid gap-8 md:grid-cols-3">

          {/* Kamar 1 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <Image
              src="/Mwehehehe.jpg"
              alt="Mwehehehe Room"
              width={400}
              height={300}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold">Mwehehehe Room</h3>
              <p className="mt-2 text-gray-600">
                Kamar nyaman dengan fasilitas lengkap.
              </p>
            </div>
          </div>

          {/* Kamar 2 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <Image
              src="/Normal.jpg"
              alt="Normal Room"
              width={400}
              height={300}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold">Normal Room</h3>
              <p className="mt-2 text-gray-600">
                Cocok untuk perjalanan bisnis.
              </p>
            </div>
          </div>

          {/* Kamar 3 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <Image
              src="/Family.jpg"
              alt="Family Room"
              width={400}
              height={300}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold">Family Room</h3>
              <p className="mt-2 text-gray-600">
                Ruang luas untuk keluarga.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-14 text-center text-white">
        <h2 className="text-2xl md:text-3xl font-bold">
          Pesan sekarang dan dapatkan promo terbaik dari Hotel Hehehe!
        </h2>

        <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-black hover:text-white transition">
          PESAN SEKARANG
        </button>
      </section>

    </>
  );
}
