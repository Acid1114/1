import Image from "next/image";

export default function RoomsPage() {
  return (
    <main className="px-6 md:px-10 py-5">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Pilihan Kamar
      </h1>

      <div className="grid gap-8 md:grid-cols-3">

{/* Room 1 */}
        <div className="rounded-xl shadow-lg overflow-hidden">
          <Image
            src="/Mwehehehe.jpg"
            alt="Mwehehehe Room"
            width={400}
            height={250}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-xl font-semibold">Mwehehehe Room</h2>
            <p className="text-gray-600 mt-2">
              Kamar nyaman dengan fasilitas lengkap.
            </p>
            <p className="font-bold mt-4">Rp 1.300.000 / malam</p>
          </div>
        </div>

{/* Room 2 */}
        <div className="rounded-xl shadow-lg overflow-hidden">
          <Image
            src="/Normal.jpg"
            alt="Normal Room"
            width={400}
            height={250}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-xl font-semibold">Normal Room</h2>
            <p className="text-gray-600 mt-2">
              Cocok untuk perjalanan bisnis.
            </p>
            <p className="font-bold mt-4">Rp 750.000 / malam</p>
          </div>
        </div>

        <div className="rounded-xl shadow-lg overflow-hidden">
          <Image
            src="/Family.jpg"
            alt="Family Room"
            width={400}
            height={250}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-xl font-semibold">Family Room</h2>
            <p className="text-gray-600 mt-2">
              Ruang luas untuk keluarga.
            </p>
            <p className="font-bold mt-4">Rp 1.000.000 / malam</p>
          </div>
        </div>

      </div>
    </main>
  );
}
