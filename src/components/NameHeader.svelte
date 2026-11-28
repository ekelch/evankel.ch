<script lang="ts">
    import {onMount} from "svelte";

    const shadowLength: number = .2;
    const shadowStrength: number = 1000;
    let textComponent: any = $state()
    let textWidth: number = $state(0)
    let textHeight: number = $state(0)
    let mouseCoords: {x: number, y: number} = $state({x: 0, y: 0})
    let textCoords: {x: number, y: number} = $state({x: 0, y: 0})
    let displacement: {x: number, y: number} = $state({x: 0, y: 0})
    let textShadow = $derived(`${displacement.x * shadowLength}px ${displacement.y * shadowLength}px ${(displacement.x * displacement.x + displacement.y + displacement.y) / shadowStrength}px hsl(290 5% 50%)`)



    onMount(() => {
        if (textComponent) {
            const rect = textComponent.getBoundingClientRect();
            textCoords = {x: rect.left + textWidth / 2, y: rect.top + textHeight / 2}
        }
    })

    function handleMouseMove(e: MouseEvent) {
        mouseCoords = {x: e.clientX, y: e.clientY}
        displacement = {x: textCoords.x - mouseCoords.x, y: textCoords.y - mouseCoords.y}
    }
</script>

<svelte:window on:mousemove={handleMouseMove} />

<h1 class="name-banner-txt"
    style:text-shadow={textShadow}
    bind:this={textComponent}
    bind:clientWidth={textWidth}
    bind:clientHeight={textHeight}
>evankel.ch</h1>

<style>

    .name-banner-txt {
        text-align: center;
        font-size: 80px;
        font-family: monospace;
        color: black;
        user-select: none;
        margin: 5vh 0 10vh;
    }
</style>