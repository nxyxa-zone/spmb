
import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { 
  PRINCIPAL, 
  SCHOOL_NAME, 
  SCHEDULES, 
  PROGRAMS, 
  GALLERY_ITEMS, 
  FORM_LINK,
  ADDRESS,
  PHONE
} from './constants';

const App: React.FC = () => {
  const fasilitasItems = GALLERY_ITEMS.filter(item => item.category === 'fasilitas');
  const ekskulItems = GALLERY_ITEMS.filter(item => item.category === 'ekstrakurikuler');

  return (
    <div className="min-h-screen flex flex-col scroll-smooth selection:bg-blue-100">
      <Navbar />

      <main className="flex-grow pt-16">
        
        {/* Hero Section */}
        <section id="beranda" className="relative h-[80vh] flex items-center justify-center text-white overflow-hidden">
          <div className="absolute inset-0 bg-blue-900/60 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover"
            alt="School background"
          />
          <div className="relative z-20 text-center px-4 max-w-4xl animate-fade-in">
            <h2 className="text-blue-400 font-bold uppercase tracking-widest mb-4">SPMB T.A 2026/2027</h2>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Selamat Datang di <br/> {SCHOOL_NAME}
            </h1>
            <p className="text-lg md:text-xl mb-8 text-slate-200">
              Membangun Masa Depan Gemilang dengan Keterampilan Digital dan Otomotif yang Handal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#ppdb" className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30">
                Info Pendaftaran
              </a>
              <a href={FORM_LINK} className="bg-white text-blue-900 hover:bg-slate-100 px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg">
                Formulir Online
              </a>
            </div>
          </div>
        </section>

        {/* Sambutan & Profil Section */}
        <section id="profil" className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
              
              {/* Left: Principal Animated Photo */}
              <div className="lg:col-span-5 flex justify-center lg:justify-start">
                <div className="relative w-full max-w-[380px]">
                  {/* Decorative backgrounds */}
                  <div className="absolute -top-12 -left-12 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
                  <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse delay-700"></div>
                  
                  {/* Floating Avatar Container */}
                  <div className="animate-float relative z-10">
                    <div className="bg-white p-3 rounded-[2.5rem] shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border border-slate-100">
                      <div className="bg-gradient-to-b from-blue-50 to-white rounded-[2rem] overflow-hidden">
                        <img 
                          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Nengah&backgroundColor=b6e3f4" 
                          alt="Kepala Sekolah Animasi"
                          className="w-full h-auto aspect-square object-contain transform hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    
                    {/* Integrated Name Badge */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[90%] bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl shadow-blue-900/10 border border-slate-100 z-20">
                      <div className="text-center">
                        <h4 className="font-bold text-blue-900 text-base md:text-lg leading-tight mb-1">{PRINCIPAL}</h4>
                        <div className="h-px w-12 bg-blue-200 mx-auto my-2"></div>
                        <p className="text-xs md:text-sm font-medium text-slate-400 uppercase tracking-wider">Kepala Sekolah</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Content */}
              <div className="lg:col-span-7 mt-12 lg:mt-0 space-y-10">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold rounded-full tracking-widest uppercase">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
                    Sambutan
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                    Tabik Pun...
                  </h2>
                  <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-light italic border-l-4 border-blue-600 pl-6 py-2">
                    "Menjadi bagian dari keluarga besar SMK Pancasila Seputih Mataram berarti melangkah menuju kemandirian. Kami berkomitmen memberikan pendidikan terbaik yang relevan dengan tuntutan industri global."
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                  <div className="group space-y-4 p-6 rounded-3xl bg-slate-50 border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
                      📜
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Sejarah Singkat</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Didirikan pada tahun 2009, kami telah bertransformasi menjadi sekolah vokasi unggulan yang fokus pada kualitas lulusan siap kerja.
                    </p>
                  </div>

                  <div className="group space-y-4 p-6 rounded-3xl bg-slate-50 border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
                      🎯
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Visi Kami</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      "Menjadi sekolah yang mencetak insan profesional, bertaqwa, dan berjiwa Pancasila untuk masa depan Indonesia."
                    </p>
                  </div>
                </div>

                {/* Locations Quick Link */}
                <div className="pt-6">
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex -space-x-3 overflow-hidden">
                      <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=100&h=100&fit=crop" alt="" />
                      <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop" alt="" />
                      <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop" alt="" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Lokasi Strategis</p>
                      <p className="text-xs text-slate-500">{ADDRESS.split(',')[1]}, {ADDRESS.split(',')[2]}</p>
                    </div>
                    <a href="#lokasi" className="ml-auto text-blue-600 font-bold text-sm hover:underline flex items-center gap-1">
                      Detail Lokasi <span className="text-lg">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Program Keahlian */}
        <section id="jurusan" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 text-xs font-bold rounded-full mb-4">PILIHAN MASA DEPAN</div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Program Keahlian</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Kurikulum berbasis industri yang dirancang khusus untuk mencetak tenaga kerja handal dan siap bersaing.</p>
          </div>
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {PROGRAMS.map(prog => (
              <div key={prog.id} className="group relative bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200 border border-slate-100 hover:border-blue-200 transition-all duration-500 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[5rem] -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-blue-50 text-white rounded-2xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform duration-300">
                    <span className="drop-shadow-sm">{prog.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">{prog.title}</h3>
                  <p className="text-slate-500 mb-8 text-sm leading-relaxed">{prog.description}</p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-1.5 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded-lg border border-blue-100">Ready to Work</span>
                    <span className="px-4 py-1.5 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded-lg border border-blue-100">Certified Curriculum</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Info PPDB */}
        <section id="ppdb" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 text-xs font-bold rounded-full mb-4">PENERIMAAN SISWA BARU</div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Informasi PPDB 2026/2027</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Syarat & Jalur */}
              <div className="space-y-10">
                <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                    <span className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">📄</span>
                    Syarat Pendaftaran
                  </h3>
                  <ul className="grid grid-cols-1 gap-5 text-slate-600">
                    {[
                      "Fotokopi Akta Kelahiran (1 lembar)",
                      "Fotokopi Kartu Keluarga (1 lembar)",
                      "Pas foto ukuran 3x4 (2 lembar)",
                      "Surat keterangan lulus (bisa menyusul)",
                      "Fotokopi KIP/KKS/PKH (jika ada)"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4 items-center p-3 rounded-2xl bg-white border border-slate-100 shadow-sm transition-transform hover:translate-x-2">
                        <div className="w-6 h-6 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold">0{i+1}</div>
                        <span className="text-sm font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: "Jalur Umum", desc: "Seleksi reguler lulusan SMP/MTs" },
                    { title: "Jalur Prestasi", desc: "Akademik & Non-Akademik" },
                    { title: "Jalur Afirmasi", desc: "Pemegang KIP/KKS/PKH" },
                    { title: "Beasiswa Yatim", desc: "Khusus bagi yang membutuhkan" }
                  ].map((jalur, i) => (
                    <div key={i} className="p-6 bg-white border border-slate-100 rounded-[2rem] shadow-md hover:shadow-xl hover:border-blue-100 transition-all text-center group">
                      <div className="font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform">{jalur.title}</div>
                      <p className="text-[10px] text-slate-400 font-medium leading-tight">{jalur.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Jadwal */}
              <div className="bg-slate-900 text-white p-10 lg:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                <h3 className="text-2xl font-bold mb-10 flex items-center gap-3 relative z-10">
                  <span className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-blue-400 backdrop-blur-md">📅</span>
                  Jadwal Pelaksanaan
                </h3>
                <div className="relative z-10 space-y-8 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-white/10">
                  {SCHEDULES.map((s, idx) => (
                    <div key={idx} className="flex gap-8 items-start group">
                      <div className="relative shrink-0">
                        <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-500 group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white transition-all duration-300">
                          {idx + 1}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-blue-400 font-bold text-xs tracking-widest uppercase">{s.date}</div>
                        <div className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">{s.event}</div>
                        <p className="text-xs text-slate-400 font-medium leading-relaxed">{s.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Galeri Section */}
        <section id="galeri" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 text-xs font-bold rounded-full mb-4">GALLERY</div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Galeri Sekolah</h2>
              <div className="h-1 w-12 bg-blue-600 mx-auto mt-4 rounded-full"></div>
            </div>
            
            {/* Fasilitas Group */}
            <div className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-slate-200 flex-grow"></div>
                <h3 className="text-2xl font-bold text-blue-900 flex items-center gap-3 shrink-0">
                  <span className="text-blue-600 text-3xl">🏫</span> Fasilitas Sekolah
                </h3>
                <div className="h-px bg-slate-200 flex-grow"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {fasilitasItems.map((item, idx) => (
                  <div key={idx} className="group relative overflow-hidden rounded-[2rem] shadow-xl bg-white border border-slate-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6 text-center">
                      <p className="text-slate-800 font-bold text-sm tracking-tight">{item.title}</p>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">Fasilitas</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ekstrakurikuler Group */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-slate-200 flex-grow"></div>
                <h3 className="text-2xl font-bold text-blue-900 flex items-center gap-3 shrink-0">
                  <span className="text-blue-600 text-3xl">🎨</span> Ekstrakurikuler
                </h3>
                <div className="h-px bg-slate-200 flex-grow"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {ekskulItems.map((item, idx) => (
                  <div key={idx} className="group relative overflow-hidden rounded-[2rem] shadow-xl bg-white border border-slate-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6 text-center">
                      <p className="text-slate-800 font-bold text-sm tracking-tight">{item.title}</p>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-blue-400 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">Ekskul</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="daftar" className="py-24 bg-blue-600 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full -mr-[250px] -mt-[250px] blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full -ml-[250px] -mb-[250px] blur-3xl"></div>
          
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tighter">
              Mulai Petualangan <br className="hidden md:block" /> Masa Depanmu Hari Ini!
            </h2>
            <p className="text-blue-100 mb-12 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
              Bergabunglah dengan ratusan siswa lainnya di SMK Pancasila Seputih Mataram and raih mimpimu menjadi tenaga profesional kelas dunia.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a 
                href={FORM_LINK} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-blue-600 hover:bg-slate-50 px-12 py-5 rounded-2xl font-black shadow-2xl shadow-blue-900/30 text-lg transition-all transform hover:-translate-y-1 active:scale-95"
              >
                DAFTAR ONLINE SEKARANG
              </a>
              <a 
                href={`tel:${PHONE}`}
                className="bg-blue-700/50 backdrop-blur-sm text-white hover:bg-blue-700 px-10 py-5 rounded-2xl font-bold border border-blue-400/30 transition-all flex items-center justify-center gap-3"
              >
                Konsultasi Pendaftaran
              </a>
            </div>
          </div>
        </section>

        {/* Google Maps Section */}
        <section id="lokasi" className="bg-slate-50 pt-16 pb-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 text-[10px] font-bold rounded-full mb-3 uppercase tracking-[0.2em]">Temukan Kami</div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Lokasi Sekolah</h2>
              <div className="h-1 w-12 bg-blue-600 mx-auto mt-4 rounded-full"></div>
            </div>
            
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-900/10 border border-white bg-white">
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 h-[300px] md:h-[450px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.244799015093!2d105.1834229!3d-4.8996504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3f69910d68f7b3%3A0xc06e300d8a4e3c9c!2sSMK%20Pancasila%20Seputih%20Mataram!5e0!3m2!1sid!2sid!4v1715456000000!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Lokasi SMK Pancasila Seputih Mataram"
                  ></iframe>
                </div>
                <div className="md:col-span-5 bg-slate-900 p-8 lg:p-10 text-white flex flex-col justify-center space-y-6 relative">
                  <div className="absolute top-0 right-0 p-4 opacity-[0.03] select-none pointer-events-none">
                    <svg className="w-32 h-32 text-white fill-current" viewBox="0 0 24 24">
                      <path d="M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/>
                    </svg>
                  </div>
                  <div className="space-y-3 relative z-10">
                    <h3 className="text-xl lg:text-2xl font-bold leading-tight">Ayo Berkunjung ke Sekolah Kami</h3>
                    <p className="text-slate-400 text-xs lg:text-sm leading-relaxed">
                      Kami berlokasi di pusat Seputih Mataram. Silakan kunjungi kampus kami untuk melihat fasilitas secara langsung.
                    </p>
                  </div>
                  
                  <div className="space-y-4 relative z-10">
                    <div className="flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="text-blue-500 font-bold shrink-0 text-lg">📍</div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Alamat Lengkap</p>
                        <p className="text-xs font-medium leading-relaxed text-slate-200">{ADDRESS}</p>
                      </div>
                    </div>
                  </div>
                  
                  <a 
                    href="https://maps.app.goo.gl/SMKPancasila" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-blue-600 text-white px-6 py-4 rounded-xl font-bold text-xs shadow-xl shadow-blue-600/10 hover:bg-blue-700 transition-all transform hover:-translate-y-1 group"
                  >
                    Buka Google Maps 
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default App;
