<script>

import AboutMainOptions from "./AboutMainOptions.svelte";
</script>

<div id="about-container">
    <AboutMainOptions />
</div>

<style>
    #about-container {
        display: flex;
        padding: 1rem;
        font-family: monospace;
        background-color: hsl(30 5% 90%);
        min-height: calc(100vh - 44px - 2rem);
    }
</style>