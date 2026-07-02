import { onMounted, onUnmounted } from 'vue';

/**
 * Composable that applies Intersection Observer-based scroll reveal
 * to all elements with the .reveal-element class.
 *
 * Uses GPU-accelerated transforms with 1000ms fluid ease-out transitions
 * as specified in the PRD animation requirements.
 */
export function useScrollReveal() {
    let observer = null;

    onMounted(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const elements = document.querySelectorAll('.reveal-element');

        if (prefersReducedMotion) {
            elements.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -60px 0px',
            }
        );

        elements.forEach((el) => observer.observe(el));
    });

    onUnmounted(() => {
        if (observer) {
            observer.disconnect();
        }
    });
}
