<template>
    <section class="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div class="max-w-7xl mx-auto px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[85vh]">
                
                <!-- Left Column (Copywriting & CTA) -->
                <div class="max-w-2xl">
                    <span class="inline-block text-coffee-accent font-sans uppercase tracking-[0.2em] text-xs font-semibold mb-4 reveal-element">
                        SaaS Cloud POS Khusus Kedai Kopi Modern
                    </span>
                    
                    <h1 class="font-serif text-4xl md:text-5xl lg:text-6xl text-coffee-dark leading-[1.15] font-medium reveal-element delay-[100ms]">
                        Atur Kedai Kopimu Tanpa Kebisingan.
                    </h1>
                    
                    <p class="font-sans text-coffee-muted text-lg mt-6 max-w-lg leading-relaxed reveal-element delay-[200ms]">
                        Sistem POS cloud dan Self-Ordering real-time yang dirancang khusus untuk kenyamanan operasional AfterHours kafe Anda. Tenang, presisi, dan andal.
                    </p>
                    
                    <div class="mt-10 flex flex-col sm:flex-row gap-4 reveal-element delay-[300ms]">
                        <a href="#harga" class="inline-flex justify-center items-center bg-coffee-dark text-coffee-bg px-8 py-4 rounded-none hover:opacity-90 transition-opacity font-medium">
                            Mulai Seduh Bisnis Anda
                        </a>
                        <a href="#alur-kerja" class="inline-flex justify-center items-center border border-coffee-border text-coffee-dark px-8 py-4 rounded-none hover:bg-coffee-card transition-colors font-medium">
                            Lihat Cara Kerja
                        </a>
                    </div>
                    
                    <!-- Trust Metrics -->
                    <div class="mt-16 pt-8 border-t border-coffee-dark/5 grid grid-cols-2 gap-8 reveal-element delay-[400ms]">
                        <div>
                            <p class="text-3xl font-serif text-coffee-dark">99.9%</p>
                            <p class="text-sm text-coffee-muted mt-1">Uptime Server</p>
                        </div>
                        <div>
                            <p class="text-3xl font-serif text-coffee-dark">&lt; 50ms</p>
                            <p class="text-sm text-coffee-muted mt-1">Latensi Order KDS</p>
                        </div>
                    </div>
                </div>

                <!-- Right Column (Visual Showcase) -->
                <div class="relative lg:ml-auto w-full max-w-lg lg:max-w-none reveal-element delay-[300ms]">
                    <!-- Asymmetric Frame for Image -->
                    <div class="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] bg-coffee-card">
                        <img 
                            src="/images/hero-coffee.png" 
                            alt="Warm interior lighting of a modern coffee shop" 
                            class="absolute inset-0 w-full h-full object-cover shadow-2xl mix-blend-multiply"
                        />
                        
                        <!-- Floating POS Mockup -->
                        <div class="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 w-3/4 bg-coffee-bg p-4 border border-coffee-dark/5 shadow-2xl transform hover:-translate-y-1 transition-transform duration-500">
                            <div class="flex items-center gap-2 mb-4 border-b border-coffee-dark/5 pb-2">
                                <div class="w-2 h-2 rounded-full bg-red-400"></div>
                                <div class="w-2 h-2 rounded-full bg-yellow-400"></div>
                                <div class="w-2 h-2 rounded-full bg-green-400"></div>
                                <span class="ml-2 text-xs text-coffee-muted font-medium">POS Terminal</span>
                            </div>
                            <div class="grid grid-cols-3 gap-2">
                                <div class="col-span-2 space-y-2">
                                    <div class="h-16 bg-coffee-card flex items-center justify-center p-2">
                                        <div class="w-full text-center">
                                            <div class="h-2 bg-coffee-dark/20 w-1/2 mx-auto mb-1"></div>
                                            <div class="h-2 bg-coffee-dark/10 w-3/4 mx-auto"></div>
                                        </div>
                                    </div>
                                    <div class="h-16 bg-coffee-card flex items-center justify-center p-2">
                                        <div class="w-full text-center">
                                            <div class="h-2 bg-coffee-dark/20 w-1/2 mx-auto mb-1"></div>
                                            <div class="h-2 bg-coffee-dark/10 w-3/4 mx-auto"></div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-span-1 bg-coffee-dark flex flex-col justify-between p-3">
                                    <div class="space-y-1">
                                        <div class="h-1.5 bg-white/20 w-full"></div>
                                        <div class="h-1.5 bg-white/20 w-3/4"></div>
                                        <div class="h-1.5 bg-white/20 w-5/6"></div>
                                    </div>
                                    <div class="h-6 bg-coffee-terra mt-4 flex items-center justify-center">
                                        <div class="h-1 bg-white/50 w-1/2"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>
