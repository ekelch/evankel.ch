<script lang="ts">
    import AboutSubOption from "./AboutSubOption.svelte";
    import {AboutMenuOptions} from "./aboutTypes";

    let activeSub: string|undefined = $state(undefined)

    function setMenu(menu: string|undefined) {
        activeSub = menu
    }
</script>

<div class="about-main-container">
    {#if activeSub}
        <AboutSubOption closeMenu={() => setMenu(undefined)}/>
    {:else}
        <div class="about-option-btns">
            {#each AboutMenuOptions as op}
                <button class="about-option-btn" onclick={() => setMenu(op)}>{op}</button>
            {/each}
        </div>
    {/if}

</div>

<style>
    .about-main-container {
        display: flex;
        width: 560px;
        height: fit-content;
        padding: 20px;
        margin: 48px auto auto;
        background-color: hsl(240 25% 90%);
        border: 1px solid hsl(0 0 50%);
    }

    .about-option-btns {
        display: flex;
        flex-direction: column;
        text-transform: uppercase;
        width: 100%;
    }

    .about-option-btn {
        all: unset;
        font-size: 14px;
        width: 100%;
        padding: 12px;
        box-sizing: border-box;
        border: 1px solid transparent;
    }

    .about-option-btn:hover {
        cursor: pointer;
        border: 1px solid hsl(0 0 20%/50%);
        background-color: hsl(0 0 0/5%);
        border-radius: 2px;
        font-weight: bold;
    }
</style>