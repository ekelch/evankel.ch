<script>

import AboutMainOptions from "./AboutMainOptions.svelte";
</script>

<div id="about-container">
    <AboutMainOptions />
</div>

<style>
    #about-container {
        display: flex;
        font-family: monospace;
        background-color: hsl(30 20% 90%);
        min-height: calc(100vh - 44px);
    }
</style>