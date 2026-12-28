<script lang="ts">
    import {type menuOptions} from "../types.ts/layouts.svelte";

    interface props {
        menuOption: menuOptions,
        selected: menuOptions,
        clicked: () => void
    }

    let {menuOption, selected, clicked}: props = $props()
    let expanded: boolean = $derived(menuOption === selected);

    function handleOnClick() {
        if (!['resume', 'about'].includes(menuOption)) {
            expanded = !expanded;
        }
        clicked();
    }

</script>

<button class:expanded class="dropdown" onclick={handleOnClick}>
    {#if expanded}
        <span>close: {menuOption}</span>
    {:else}
        <span>{menuOption}</span>
    {/if}
</button>

<style>
    .dropdown {
        all: unset;
        cursor: pointer;
        font-family: monospace;
        font-size: 18px;
    }

    .dropdown:hover {
        font-weight: bold;
    }

    .expanded:hover{
        font-weight: bold;
    }

    .expanded::after {
        content: " ✕"
    }

</style>