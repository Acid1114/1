import Image from "next/image";

export default function FasilitasPage() {
  return (
    <main className="px-6 md:px-10 py-5 bg-gray-50">

      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Fasilitas Hotel
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">

        {/* Kolam */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <Image
            src="/Kolam.jpg"
            alt="Kolam Renang"
            width={400}
            height={300}
            className="w-full h-48 object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold">Kolam Renang</h2>
            <p className="text-gray-600 mt-2">
              Kolam renang outdoor dengan pemandangan kota.
            </p>
          </div>
        </div>

        {/* Gym */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <Image
            src="/Gym.jpg"
            alt="Gym"
            width={400}
            height={300}
            className="w-full h-48 object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold">Gym</h2>
            <p className="text-gray-600 mt-2">
              Fasilitas gym modern dan lengkap.
            </p>
          </div>
        </div>

        {/* Restaurant */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <Image
            src="/Makan.jpg"
            alt="Restaurant"
            width={400}
            height={300}
            className="w-full h-48 object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold">Restaurant</h2>
            <p className="text-gray-600 mt-2">
              Menu lokal & internasional dari chef profesional.
            </p>
          </div>
        </div>

        {/* Spa */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <Image
            src="/Spa.jpg"
            alt="Spa"
            width={400}
            height={300}
            className="w-full h-48 object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold">Spa</h2>
            <p className="text-gray-600 mt-2">
              Layanan spa premium untuk relaksasi.
            </p>
          </div>
        </div>

        {/* Meeting */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <Image
            src="/Meeting.jpg"
            alt="Meeting Room"
            width={400}
            height={300}
            className="w-full h-48 object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold">Meeting Room</h2>
            <p className="text-gray-600 mt-2">
              Ruang meeting modern untuk bisnis & event.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <Image
            src="/Kendaraan.jpg"
            alt="Parkir"
            width={400}
            height={300}
            className="w-full h-48 object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold">Parkir</h2>
            <p className="text-gray-600 mt-2">
              Tempat parkir luas.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
