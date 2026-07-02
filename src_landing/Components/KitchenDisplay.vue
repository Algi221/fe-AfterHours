<template>
    <section id="alur-kerja" class="py-24 bg-coffee-dark text-coffee-bg transition-colors duration-1000">
        <div class="max-w-7xl mx-auto px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                
                <!-- Left Section (The Logic) -->
                <div class="max-w-xl reveal-element">
                    <span class="inline-block text-coffee-terra font-sans uppercase tracking-[0.2em] text-xs font-semibold mb-4">
                        KDS & WebSocket
                    </span>
                    <h2 class="font-serif text-3xl md:text-5xl mb-6 text-[#F5F1E9] leading-tight">Dari Meja ke Bar dalam Kedipan Mata.</h2>
                    
                    <div class="space-y-6 text-[#E8E1D6] font-sans">
                        <p class="leading-relaxed">
                            Hilangkan interupsi suara printer struk yang bising. Sistem KOT (Kitchen Order Ticket) digital AfterHours menampilkan pesanan yang masuk secara real-time langsung ke tablet barista Anda.
                        </p>
                        <p class="leading-relaxed">
                            Didukung oleh <strong>Laravel Reverb WebSocket</strong>, sinkronisasi data terjadi dalam ukuran milidetik. Saat kasir menekan tombol bayar, atau pengunjung menscan QR, tiket order langsung muncul tanpa perlu memuat ulang halaman.
                        </p>
                    </div>

                    <div class="mt-10 flex items-center gap-6">
                        <div class="flex items-center gap-2">
                            <div class="w-3 h-3 rounded-full bg-red-400 relative">
                                <div class="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-75"></div>
                            </div>
                            <span class="text-sm">Baru Masuk</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <span class="text-sm">Disiapkan</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="w-3 h-3 rounded-full bg-green-400"></div>
                            <span class="text-sm">Selesai</span>
                        </div>
                    </div>
                </div>

                <!-- Right Section (Interactive Mockup UI) -->
                <div class="relative reveal-element delay-[200ms]">
                    <!-- KDS Tablet Frame -->
                    <div class="bg-[#15100C] border border-white/10 rounded-2xl p-4 md:p-6 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
                        
                        <!-- Tablet Header -->
                        <div class="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
                            <div class="font-serif text-lg tracking-wide">Bar Station 01</div>
                            <div class="text-xs text-white/50 bg-white/5 px-3 py-1 rounded-full">WebSocket: Connected (12ms)</div>
                        </div>

                        <!-- Ticket Grid -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            
                            <!-- Ticket 1: Urgent (Red) -->
                            <div class="bg-red-950/20 border border-red-500/20 p-4 rounded-lg transform hover:-translate-y-1 transition-transform cursor-default">
                                <div class="flex justify-between items-start mb-3 border-b border-red-500/20 pb-2">
                                    <div>
                                        <span class="text-red-400 font-bold text-lg">Meja 04</span>
                                        <div class="text-xs text-white/50 mt-1">Order #8829</div>
                                    </div>
                                    <div class="text-red-400 font-mono text-sm bg-red-500/10 px-2 py-1 rounded">08:42</div>
                                </div>
                                <div class="space-y-3">
                                    <div class="flex items-start gap-3">
                                        <span class="font-medium text-white/90 text-sm mt-0.5">1x</span>
                                        <div>
                                            <div class="text-white/90">Iced Americano</div>
                                            <div class="text-red-300/70 text-xs mt-1 space-y-0.5">
                                                <div>- Less Ice</div>
                                                <div>- Extra Shot</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <span class="font-medium text-white/90 text-sm mt-0.5">2x</span>
                                        <div class="text-white/90">Butter Croissant</div>
                                    </div>
                                </div>
                                <button class="w-full mt-4 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-300 py-2 text-sm transition-colors rounded">Mulai Siapkan</button>
                            </div>

                            <!-- Ticket 2: In Progress (Yellow) -->
                            <div class="bg-yellow-950/20 border border-yellow-500/20 p-4 rounded-lg transform hover:-translate-y-1 transition-transform cursor-default">
                                <div class="flex justify-between items-start mb-3 border-b border-yellow-500/20 pb-2">
                                    <div>
                                        <span class="text-yellow-400 font-bold text-lg">Takeaway</span>
                                        <div class="text-xs text-white/50 mt-1">Naufal (Grab)</div>
                                    </div>
                                    <div class="text-yellow-400 font-mono text-sm bg-yellow-500/10 px-2 py-1 rounded">03:15</div>
                                </div>
                                <div class="space-y-3">
                                    <div class="flex items-start gap-3">
                                        <span class="font-medium text-white/90 text-sm mt-0.5">1x</span>
                                        <div>
                                            <div class="text-white/90">V60 Pour Over</div>
                                            <div class="text-yellow-300/70 text-xs mt-1">Beans: Ethiopia Yirgacheffe</div>
                                        </div>
                                    </div>
                                </div>
                                <button class="w-full mt-4 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 py-2 text-sm transition-colors rounded font-medium">Selesai (Panggil)</button>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>
