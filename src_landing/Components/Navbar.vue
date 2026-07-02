<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

function handleScroll() {
    isScrolled.value = window.scrollY > 32;
}

function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
    document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : '';
}

function closeMobileMenu() {
    isMobileMenuOpen.value = false;
    document.body.style.overflow = '';
}

function handleEscape(e) {
    if (e.key === 'Escape' && isMobileMenuOpen.value) {
        closeMobileMenu();
    }
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('keydown', handleEscape);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
    document.removeEventListener('keydown', handleEscape);
});
</script>

<template>
    <nav
        :class="[
            'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out',
            isScrolled
                ? 'bg-coffee-bg/80 backdrop-blur-md border-b border-coffee-dark/5 py-3'
                : 'bg-transparent py-5',
        ]"
        role="navigation"
        aria-label="Navigasi utama"
    >
        <div class="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
            <!-- Logo -->
            <a href="/" class="flex items-center gap-2 cursor-pointer" aria-label="AfterHours - Beranda">
                <svg class="w-5 h-5 text-coffee-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
                    <line x1="6" x2="6" y1="2" y2="4"/>
                    <line x1="10" x2="10" y1="2" y2="4"/>
                    <line x1="14" x2="14" y1="2" y2="4"/>
                </svg>
                <span class="font-serif font-bold text-xl text-coffee-dark tracking-tight">AfterHours</span>
            </a>

            <!-- Desktop Nav Links -->
            <div class="hidden md:flex items-center gap-10">
                <a href="#fitur" class="text-sm font-medium text-coffee-muted hover:text-coffee-dark transition-colors duration-200 cursor-pointer">Fitur</a>
                <a href="#alur-kerja" class="text-sm font-medium text-coffee-muted hover:text-coffee-dark transition-colors duration-200 cursor-pointer">Alur Kerja</a>
                <a href="#harga" class="text-sm font-medium text-coffee-muted hover:text-coffee-dark transition-colors duration-200 cursor-pointer">Harga</a>
            </div>

            <!-- Desktop CTAs -->
            <div class="hidden md:flex items-center gap-4">
                <a href="#" class="text-sm font-medium text-coffee-muted hover:text-coffee-dark transition-colors duration-200 cursor-pointer">
                    Masuk Karyawan
                </a>
                <a
                    href="#mulai"
                    class="inline-flex items-center px-6 py-2.5 border border-coffee-dark text-sm font-semibold text-coffee-dark rounded-none hover:bg-coffee-dark hover:text-coffee-bg transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-coffee-terra focus-visible:outline-offset-2"
                >
                    Coba Gratis
                </a>
            </div>

            <!-- Mobile Menu Button -->
            <button
                class="md:hidden flex items-center justify-center w-10 h-10 cursor-pointer text-coffee-dark"
                @click="toggleMobileMenu"
                :aria-expanded="isMobileMenuOpen"
                aria-label="Buka menu navigasi"
            >
                <svg v-if="!isMobileMenuOpen" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="3" x2="21" y1="6" y2="6"/>
                    <line x1="3" x2="21" y1="12" y2="12"/>
                    <line x1="3" x2="21" y1="18" y2="18"/>
                </svg>
                <svg v-else class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 6 6 18"/>
                    <path d="m6 6 12 12"/>
                </svg>
            </button>
        </div>
    </nav>

    <!-- Mobile Menu Overlay -->
    <Transition
        enter-active-class="transition-opacity duration-500 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-300 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
    >
        <div
            v-if="isMobileMenuOpen"
            class="fixed inset-0 z-40 bg-coffee-bg/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
            role="dialog"
            aria-label="Menu navigasi mobile"
        >
            <a href="#fitur" @click="closeMobileMenu" class="text-2xl font-serif font-medium text-coffee-dark hover:text-coffee-terra transition-colors duration-200 cursor-pointer">Fitur</a>
            <a href="#alur-kerja" @click="closeMobileMenu" class="text-2xl font-serif font-medium text-coffee-dark hover:text-coffee-terra transition-colors duration-200 cursor-pointer">Alur Kerja</a>
            <a href="#harga" @click="closeMobileMenu" class="text-2xl font-serif font-medium text-coffee-dark hover:text-coffee-terra transition-colors duration-200 cursor-pointer">Harga</a>
            <a href="#mulai" @click="closeMobileMenu" class="mt-4 inline-flex items-center px-8 py-3 border border-coffee-dark text-base font-semibold text-coffee-dark rounded-none cursor-pointer">
                Coba Gratis
            </a>
        </div>
    </Transition>
</template>
