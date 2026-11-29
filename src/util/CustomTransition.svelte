<script module lang="ts">
    import {quintInOut} from "svelte/easing";

    export interface flipParams {
        direction: 1 | -1,
    }
    export function flip(node: any, {direction}: flipParams) {
        const delay: number = 0
        const duration: number = 600
        const easing: any = quintInOut
        return {
            delay, duration, easing,
            css: (t: number, u: number) => `
                opacity: ${t};
                transform: perspective(1200px) rotateX(${u * 180 * direction}deg);
            `
        }
    }
</script>

