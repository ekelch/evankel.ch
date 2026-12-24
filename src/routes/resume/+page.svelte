<script lang="ts">
    import ContactInfo from "./ContactInfo.svelte";
    import WorkHistory from "./WorkHistory.svelte";
    import Projects from "./Projects.svelte";
    import LastBox from "./LastBox.svelte";

    const steps: number = 4.0;
    let step: number = $state(0)
    let transform = $derived(`rotateY(${-360 * step / steps}deg)`)

    function onkeydown(e: KeyboardEvent) {
        if (e.key === ' ') {
            step++
        }
    }
</script>

<div class="resume-page">
    <div class="carousel-scene">
        <div class="sections" style:transform>
            <div class="section" style="--progress: {0/steps}">
                <ContactInfo />
            </div>
            <div class="section" style="--progress: {1/steps}">
                <WorkHistory />
            </div>
            <div class="section" style="--progress: {2/steps}">
                <Projects />
            </div>
            <div class="section" style="--progress: {3/steps}">
                <LastBox />
            </div>
        </div>
    </div>
</div>

<svelte:window {onkeydown} />

<style>
    :root {
        --card-width: 500px;
        --card-height: 300px;
    }

    .resume-page {
        width: 100vw;
        height: calc(100vh - 44px);
        display: flex;
        overflow: hidden;
    }

    .carousel-scene {
        width: var(--card-width);
        height: var(--card-height);
        margin: auto;
        perspective: 800px;
    }

    .sections {
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        transition: transform 800ms ease-in-out;
        will-change: transform;
    }

    .section {
        position: absolute;
        width: 100%;
        height: 100%;
        background-color: hsl(calc(var(--progress) * 360deg) 25% 70%/97%);

        transform:
                rotateY(calc(var(--progress) * 1turn))
                translateZ(calc(var(--card-width) / 2  + 70px));
    }
</style>