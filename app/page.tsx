"use client";

import { useRef, useState } from "react";
import { ChevronRight, ArrowLeft, ImagePlus } from "lucide-react";

const WHATSAPP_NUMBER = "38761397351";
const VIBER_NUMBER = "38761397351";
const CONTACT_PHONE = "+387 61 397 351";
const CONTACT_PHONE_LINK = "tel:+38761397351";

function buildMessage(
  fullName: string,
  phone: string,
  category: string,
  address: string,
  opis: string
) {
  return `Ime: ${fullName}
Broj telefona: ${phone}
Kategorija: ${category}
Adresa: ${address}

Opis kvara: ${opis}

Sliku kvara ću vam poslati odmah u chat.`;
}

const categories = [
  {
    id: "stolarija",
    title: "STOLARIJA",
    color: "amber-700",
    bgClass: "bg-amber-700/20 border-amber-700/50 hover:bg-amber-700/30",
    iconClass: "text-amber-400",
    list: [
      "Montaža namještaja i kuhinja",
      "Radne ploče (zamjena/ugradnja)",
      "Ugradnja/zamjena sudopera",
      "Postavljanje polica",
      "Postavljanje TV nosača",
      "Postavljanje slika",
      "Postavljanje laminata",
      "Sitni popravci",
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    id: "struja",
    title: "STRUJA",
    color: "yellow-500",
    bgClass: "bg-yellow-500/20 border-yellow-500/50 hover:bg-yellow-500/30",
    iconClass: "text-yellow-400",
    list: [
      "Montaža rasvjetnih tijela",
      "Zamjena prekidača, utičnica, osigurača",
      "Ugradnja konevektora i dr. grijalica",
      "Ostali manji električarski radovi",
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: "voda",
    title: "VODA",
    color: "blue-600",
    bgClass: "bg-blue-600/20 border-blue-600/50 hover:bg-blue-600/30",
    iconClass: "text-blue-400",
    list: [
      "Ugradnja, servis, zamjena baterija (slavina)",
      "Postavljanje kada i tuš kabina",
      "Postavljanje vodokotlića i wc školjki",
      "Postavljanje/zamjena umivaonika",
      "Postavljanje/zamjena bojlera",
      "Postavljanje/zamjena kupaonske galanterije",
      "Zamjena i čišćenje sifona",
      "Silikoniranje",
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2.69L6.34 8.35a8 8 0 1011.32 0L12 2.69z" />
      </svg>
    ),
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [problemDescription, setProblemDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const selected = categories.find((c) => c.id === selectedCategory);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => {
    setSelectedCategory(null);
    setFullName("");
    setPhone("");
    setAddress("");
    setProblemDescription("");
    setImageFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImageFile(file);
  };

  const openWhatsApp = () => {
    if (!fullName.trim() || !phone.trim() || !address.trim() || !problemDescription.trim()) return;
    const text = buildMessage(
      fullName,
      phone,
      selected?.title ?? "",
      address,
      problemDescription
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const openViber = () => {
    if (!fullName.trim() || !phone.trim() || !address.trim() || !problemDescription.trim()) return;
    const text = buildMessage(
      fullName,
      phone,
      selected?.title ?? "",
      address,
      problemDescription
    );
    window.open(
      `viber://chat?number=${VIBER_NUMBER}&text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const canSend = fullName.trim() && phone.trim() && address.trim() && problemDescription.trim();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-zinc-950 to-black text-zinc-100">
      <div className="mx-auto max-w-lg px-4 pb-24 pt-8 sm:px-6">
        {!selectedCategory && (
          <section className="mb-10 text-center">
            <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Majstor – Vaša brza pomoć
            </h1>
            <p className="mx-auto max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
              Izaberite uslugu ispod da započnete chat sa majstorom.
            </p>
          </section>
        )}

        {!selectedCategory ? (
          <div className="space-y-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative flex w-full cursor-pointer flex-col items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-black/20 active:scale-[0.99] ${cat.bgClass}`}
              >
                <div className={`flex items-center gap-3 ${cat.iconClass}`}>
                  {cat.icon}
                  <span className="text-xl font-extrabold tracking-wide text-white">
                    {cat.title}
                  </span>
                </div>
                <ul className="flex w-full flex-col gap-1.5 text-sm text-zinc-300 pr-10">
                  {cat.list.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <span className="absolute bottom-4 right-4 flex items-center gap-1.5 text-zinc-400/90" aria-hidden>
                  <span className="text-xs font-medium">Klikni za detalje</span>
                  <ChevronRight className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" strokeWidth={2} />
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-5 shadow-xl sm:p-6">
            <button
              type="button"
              onClick={resetForm}
              className="mb-4 flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2} />
              Nazad
            </button>

            <h2 className="mb-6 flex items-center gap-3 text-xl font-extrabold text-white">
              <span className={selected?.iconClass}>{selected?.icon}</span>
              {selected?.title}
            </h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="ime" className="mb-2 block text-sm font-medium text-zinc-300">
                  Vaše ime
                </label>
                <input
                  id="ime"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Vaše ime"
                  className="w-full rounded-2xl border border-zinc-700 bg-zinc-800/80 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500/30"
                />
              </div>

              <div>
                <label htmlFor="telefon" className="mb-2 block text-sm font-medium text-zinc-300">
                  Broj telefona
                </label>
                <input
                  id="telefon"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="npr. 061 123 456"
                  className="w-full rounded-2xl border border-zinc-700 bg-zinc-800/80 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500/30"
                />
              </div>

              <div>
                <label htmlFor="adresa" className="mb-2 block text-sm font-medium text-zinc-300">
                  Adresa / Lokacija
                </label>
                <input
                  id="adresa"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ulica, broj, grad"
                  className="w-full rounded-2xl border border-zinc-700 bg-zinc-800/80 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500/30"
                />
              </div>

              <div>
                <label htmlFor="opis" className="mb-2 block text-sm font-medium text-zinc-300">
                  Opis problema
                </label>
                <textarea
                  id="opis"
                  value={problemDescription}
                  onChange={(e) => setProblemDescription(e.target.value)}
                  placeholder="Opišite šta vam treba..."
                  rows={4}
                  className="w-full rounded-2xl border border-zinc-700 bg-zinc-800/80 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Slika kvara (opciono)
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-zinc-600 bg-zinc-800/50 py-4 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
                >
                  <ImagePlus className="h-5 w-5" strokeWidth={2} />
                  {imageFile ? imageFile.name : "Dodaj sliku kvara"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={openWhatsApp}
                  disabled={!canSend}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 font-semibold text-white shadow-lg transition-all hover:bg-[#20BD5A] hover:shadow-xl disabled:opacity-50 active:scale-[0.98]"
                  style={{ boxShadow: "0 4px 14px rgba(0,0,0,0.25), 0 2px 6px rgba(37,211,102,0.3)" }}
                >
                  <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Pošalji na WhatsApp
                </button>
                <button
                  type="button"
                  onClick={openViber}
                  disabled={!canSend}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#7360F2] py-3.5 font-semibold text-white shadow-lg transition-all hover:bg-[#6352e0] hover:shadow-xl disabled:opacity-50 active:scale-[0.98]"
                  style={{ boxShadow: "0 4px 14px rgba(0,0,0,0.25), 0 2px 6px rgba(115,96,242,0.35)" }}
                >
                  <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M11.4 0C7.5 0 4.2 2.7 2.8 6.6c-1.5 4 .2 8.4 3.5 11c.3.2.5.5.5.8l.1 2.8c0 .4.3.7.6.7.1 0 .2 0 .3-.1l2.6-1.4c.3-.1.6-.1.9.1 1.2.6 2.5 1 3.9 1 .3 0 .5 0 .8-.1.1 0 .2 0 .3.1l.9.5c.4.2.8.1 1-.2l1.2-1.5c.2-.3.2-.7 0-1l-1.1-1c-.2-.2-.3-.5-.2-.8.2-.6.3-1.2.3-1.9 0-6.4-5.2-11.6-11.6-11.6zm0 21.2c-1 0-2-.2-2.9-.6l-.4-.2-2.1 1.1.1-1.6-.2-.4c-2.6-2.2-3.8-5.6-3.1-9 .6-2.9 2.7-5.2 5.5-6.4 2.8-1.2 6-1 8.7.5 2.7 1.5 4.6 4.1 4.9 7.1.3 2.9-1 5.7-3.4 7.4-.6.4-1.3.7-2 .9z" />
                  </svg>
                  Pošalji na Viber
                </button>
              </div>

              <p className="text-center text-sm text-zinc-400">
                HITNO? Pozovite odmah:{" "}
                <a
                  href={CONTACT_PHONE_LINK}
                  className="font-medium text-white underline decoration-amber-500 underline-offset-2 hover:text-amber-400"
                >
                  {CONTACT_PHONE}
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
