<script lang="ts">
    import AboutSubOption from "./AboutSubOption.svelte";
    import {AboutMenus, type AboutMenuInfo} from "./aboutTypes";
    import { flip } from "../../util/CustomTransition.svelte";

    let activeMenu: string|undefined = $state(undefined)

    function setMenu(menu: string|undefined) {
        activeMenu = menu
    }

</script>

<div class="about-main-container">
    <h2 class="about-header">About</h2>
    <div class="about-grid-container">
        {#if activeMenu}
            <div class="transition-wrap" transition:flip={{direction: 1}}>
                <AboutSubOption {activeMenu} closeMenu={() => setMenu(undefined)} />
            </div>
        {:else}
            <div class="about-option-btns transition-wrap" transition:flip={{direction: -1}}>
                {#each Object.keys(AboutMenus) as k}
                    <button class="about-option-btn" onclick={() => setMenu(k)}>
                        <span class="btn-header">{AboutMenus[k].header}</span>
                        <br/>
                        <span class="btn-subheader">{AboutMenus[k].subHeader}</span>
                    </button>

                {/each}
            </div>
        {/if}
    </div>
</div>

<style>
    .about-main-container {
        width: 50%;
        margin: 0 auto auto;
        display: flex;
        flex-direction: column;
    }

    .about-header {
        text-align: center;
        font-size: 28px;
        margin: 32px 0;
    }

    .about-grid-container {
        display: grid;
    }

    .transition-wrap {
        grid-area: 1 / 1;
        height: fit-content;
        display: grid;
        padding: 20px;
        background-color: hsl(240 25% 90%);
        border: 1px solid hsl(0 0 50%);
        overflow: hidden;
    }

    .about-option-btns {
        display: flex;
        flex-direction: column;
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

    .btn-header {
        text-transform: uppercase;
    }

    .btn-subheader {
        font-size: 10px;font-weight: lighter;
        margin-left: 12px;
    }

    .about-option-btn:hover {
        cursor: pointer;
        border: 1px solid hsl(0 0 20%/50%);
        background-color: hsl(0 0 0/5%);
        border-radius: 2px;
        font-weight: bold;
    }
</style>