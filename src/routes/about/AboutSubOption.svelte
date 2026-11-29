<script lang="ts">
    import {fly} from "svelte/transition";
    import {AboutMenus} from "./aboutTypes";
    interface Props {
        activeMenu: string
        closeMenu: () => void
    }

    let {activeMenu, closeMenu}: Props = $props()
</script>

<div class="sub-container">
    <button class="plaintext-btn" onclick={closeMenu}>&laquo; back</button>
    <h4 class="sub-header-text">{AboutMenus[activeMenu].header}</h4>
    <p class="sub-content" in:fly={{x:-100, duration: 500, delay: 400}}>{@html AboutMenus[activeMenu].description}</p>
</div>

<style>
    .sub-container {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 12px;
    }

    .sub-header-text {
        font-size: 16px;
        text-align: center;
        margin: 0 0 16px;
    }

    .sub-content :global(p) {
        font-size: 14px;
    }
</style>