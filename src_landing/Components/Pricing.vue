<template>
    <section id="harga" class="py-24 bg-coffee-bg">
        <div class="max-w-7xl mx-auto px-6 lg:px-8">
            <div class="text-center max-w-2xl mx-auto mb-16 reveal-element">
                <span class="inline-block text-coffee-accent font-sans uppercase tracking-[0.2em] text-xs font-semibold mb-4">Investasi Transparan</span>
                <h2 class="font-serif text-3xl md:text-4xl text-coffee-dark mb-4">Pilih Kapasitas Mesin Anda</h2>
                <p class="text-coffee-muted">Harga jujur tanpa manipulasi psikologis. Semua paket menggunakan infrastruktur cloud terdedikasi.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <!-- Tier 1: Espresso Rate -->
                <div class="border border-coffee-dark/10 bg-coffee-card p-10 flex flex-col hover:border-coffee-dark/30 transition-colors duration-300 reveal-element delay-[100ms]">
                    <div class="mb-8">
                        <h3 class="font-serif text-2xl text-coffee-dark mb-2">Espresso Rate</h3>
                        <p class="text-coffee-muted text-sm h-10">Kapasitas yang tepat untuk kedai kopi rintisan yang memprioritaskan efisiensi.</p>
                        <div class="mt-6 flex items-baseline gap-1">
                            <span class="text-4xl font-serif text-coffee-dark font-medium">Rp199rb</span>
                            <span class="text-coffee-muted text-sm">/bulan</span>
                        </div>
                    </div>
                    
                    <ul class="space-y-4 flex-grow text-sm text-coffee-dark">
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-coffee-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                            <span>Akses 1 Akun Kasir POS Aktif</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-coffee-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                            <span>Fitur Kitchen Order Ticket (Dasar)</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-coffee-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                            <span>Menu Digital QR Statis di meja</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-coffee-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                            <span>Laporan Penjualan Harian</span>
                        </li>
                    </ul>

                    <button class="mt-10 w-full border border-coffee-dark text-coffee-dark py-3 font-medium hover:bg-coffee-dark hover:text-coffee-bg transition-colors">
                        Pilih Paket Espresso
                    </button>
                </div>

                <!-- Tier 2: Roastery Master -->
                <div class="bg-coffee-dark p-10 flex flex-col relative reveal-element delay-[200ms]">
                    <!-- Highlight Badge -->
                    <div class="absolute top-0 right-0 bg-coffee-terra text-coffee-bg text-xs font-bold uppercase tracking-wider py-1 px-4 transform translate-x-2 -translate-y-2">
                        Pilihan Ideal
                    </div>

                    <div class="mb-8">
                        <h3 class="font-serif text-2xl text-coffee-bg mb-2">Roastery Master</h3>
                        <p class="text-[#E8E1D6] text-sm h-10">Infrastruktur penuh untuk roastery atau kedai dengan volume operasional tinggi.</p>
                        <div class="mt-6 flex items-baseline gap-1">
                            <span class="text-4xl font-serif text-coffee-bg font-medium">Rp499rb</span>
                            <span class="text-[#E8E1D6] text-sm">/bulan</span>
                        </div>
                    </div>
                    
                    <ul class="space-y-4 flex-grow text-sm text-[#F5F1E9]">
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-coffee-terra shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                            <span>Akses Kasir & Barista <strong>Tanpa Batas</strong></span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-coffee-terra shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                            <span>Manajemen Stok Bahan Baku Komposit (Gram/Ml)</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-coffee-terra shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                            <span>Integrasi QRIS Otomatis (Xendit/Duitku)</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-coffee-terra shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                            <span>Analitik Jam Sibuk & Prediksi Inventaris</span>
                        </li>
                    </ul>

                    <button class="mt-10 w-full bg-coffee-bg text-coffee-dark py-3 font-medium hover:bg-coffee-card transition-colors">
                        Mulai Skala Operasional
                    </button>
                </div>
            </div>
            
            <!-- Custom Request -->
            <div class="mt-12 text-center reveal-element delay-[300ms]">
                <p class="text-sm text-coffee-muted">Punya lebih dari 5 cabang kedai? <a href="#" class="text-coffee-dark font-medium underline underline-offset-4 decoration-coffee-dark/30 hover:decoration-coffee-dark transition-colors">Hubungi kami untuk paket Enterprise.</a></p>
            </div>
        </div>
    </section>
</template>
