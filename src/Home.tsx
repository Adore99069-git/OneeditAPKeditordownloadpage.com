import { Download } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex-grow flex flex-col px-6 md:px-16 justify-center py-16 md:py-12">
      <section className="max-w-4xl">
        <span className="font-sans text-[12px] uppercase tracking-[0.5em] text-[#c5a059] block mb-6">
          Version 2.4.1 Available
        </span>
        <h1 className="text-6xl md:text-8xl font-light leading-[0.9] tracking-tight mb-8">
          Modify with<br /><i className="font-serif">Precision.</i>
        </h1>
        <p className="font-sans text-lg text-white/40 max-w-xl leading-relaxed font-light mb-12">
          A premium toolkit for decompiling, modifying, and signing Android applications directly on your device. Built for enthusiasts who demand complete control.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a href="/downloads/one-edit.apk" className="border border-[#c5a059] text-[#c5a059] px-8 py-4 font-sans text-[11px] uppercase tracking-[0.3em] hover:bg-[#c5a059] hover:text-[#0a0a0a] transition-colors flex items-center gap-3">
            <Download size={16} />
            <span>Download APK</span>
          </a>
          <a href="#" className="font-sans text-[11px] uppercase tracking-[0.3em] text-white/60 hover:text-white transition-colors">
            Read Documentation
          </a>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24 border-t border-white/10 pt-12">
        <div className="space-y-4">
          <h3 className="text-[#c5a059] text-xl font-light italic">Decompile</h3>
          <p className="font-sans text-[13px] leading-relaxed text-white/50">
            Extract resources, manifest files, and smali code with exact precision. Navigate the raw structure of any application seamlessly.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-[#c5a059] text-xl font-light italic">Modify</h3>
          <p className="font-sans text-[13px] leading-relaxed text-white/50">
            Built-in syntax-highlighting editor tailored for Android XML and Smali. Alter layouts, strings, and logic on the fly without a PC.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-[#c5a059] text-xl font-light italic">Build & Sign</h3>
          <p className="font-sans text-[13px] leading-relaxed text-white/50">
            Recompile modified resources effortlessly. Sign your newly built APK with custom keystores to test your changes instantly.
          </p>
        </div>
      </section>
    </main>
  );
}
