<script lang="ts">
    import {type icon} from "../types.ts/layouts.svelte";
    import {goto} from "$app/navigation";

    interface props {
        apps: icon[],
        backClicked: () => void
    }

    let {apps, backClicked}: props = $props()

</script>

<div class="expanded-menu">
    <button class="plaintext-btn" onclick={backClicked}>&laquo; back</button>
    {#each apps as app}
        <button class="plaintext-btn" onclick={() => goto(app.route)}>
            &nbsp;{app.displayName}
        </button>
    {/each}
</div>

<style>
    .expanded-menu {
        display: flex;
        flex-direction: column;
        gap: 20px;
        min-width: 160px;
    }

</style>