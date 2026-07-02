<template>
    <section id="fitur" class="py-24 bg-coffee-card transition-colors duration-1000">
        <div class="max-w-7xl mx-auto px-6 lg:px-8">
            <div class="text-center max-w-2xl mx-auto mb-16 reveal-element">
                <h2 class="font-serif text-3xl md:text-4xl text-coffee-dark mb-4">Efisiensi Di Balik Meja Bar</h2>
                <p class="text-coffee-muted">Filosofi desain yang meminimalkan interaksi tidak perlu agar barista Anda bisa fokus pada kualitas seduhan.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <!-- Card 1 -->
                <div class="bg-coffee-bg border border-coffee-dark/5 p-8 rounded-none hover:-translate-y-0.5 hover:bg-coffee-card/50 transition-all duration-500 reveal-element delay-[100ms]">
                    <div class="w-12 h-12 flex items-center justify-center border border-coffee-dark/10 rounded-full mb-6 text-coffee-accent">
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
                            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
                            <line x1="6" x2="6" y1="2" y2="4"/>
                            <line x1="10" x2="10" y1="2" y2="4"/>
                            <line x1="14" x2="14" y1="2" y2="4"/>
                        </svg>
                    </div>
                    <h3 class="font-serif text-xl text-coffee-dark mb-3">Kasir Senyap</h3>
                    <p class="text-coffee-muted text-sm leading-relaxed">
                        Antarmuka POS reaktif berbasis Vue 3. Transaksi instan secepat barista meracik espresso. Tanpa jeda muat, tanpa kebingungan navigasi.
                    </p>
                </div>

                <!-- Card 2 -->
                <div class="bg-coffee-bg border border-coffee-dark/5 p-8 rounded-none hover:-translate-y-0.5 hover:bg-coffee-card/50 transition-all duration-500 reveal-element delay-[200ms]">
                    <div class="w-12 h-12 flex items-center justify-center border border-coffee-dark/10 rounded-full mb-6 text-coffee-terra">
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <rect width="5" height="5" x="3" y="3" rx="1"/>
                            <rect width="5" height="5" x="16" y="3" rx="1"/>
                            <rect width="5" height="5" x="3" y="16" rx="1"/>
                            <path d="M21 16h-3a2 2 0 0 0-2 2v3"/>
                            <path d="M21 21v.01"/>
                            <path d="M12 7v3a2 2 0 0 1-2 2H7"/>
                            <path d="M3 12h.01"/>
                            <path d="M12 3h.01"/>
                            <path d="M12 16v.01"/>
                            <path d="M16 12h1"/>
                            <path d="M21 12v.01"/>
                            <path d="M12 21v-1"/>
                        </svg>
                    </div>
                    <h3 class="font-serif text-xl text-coffee-dark mb-3">Meja Mandiri</h3>
                    <p class="text-coffee-muted text-sm leading-relaxed">
                        Pelanggan memesan langsung dari meja lewat scan QR. Kurangi beban antrean kasir secara senyap, tingkatkan kepuasan pengunjung.
                    </p>
                </div>

                <!-- Card 3 -->
                <div class="bg-coffee-bg border border-coffee-dark/5 p-8 rounded-none hover:-translate-y-0.5 hover:bg-coffee-card/50 transition-all duration-500 reveal-element delay-[300ms]">
                    <div class="w-12 h-12 flex items-center justify-center border border-coffee-dark/10 rounded-full mb-6 text-coffee-dark">
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="m12 14 4-4"/>
                            <path d="M3.34 19a10 10 0 1 1 17.32 0"/>
                        </svg>
                    </div>
                    <h3 class="font-serif text-xl text-coffee-dark mb-3">Presisi Stok</h3>
                    <p class="text-coffee-muted text-sm leading-relaxed">
                        Pengurangan stok otomatis hingga satuan gram dan mililiter untuk setiap cup yang terjual. Cegah kebocoran inventaris bahan baku bernilai tinggi.
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>
