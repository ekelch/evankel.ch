<script lang="ts">
    import favicon from "$lib/assets/icons/svelte.png"
    import "../app.css"
    import {page} from "$app/state"
    import {goto, onNavigate} from "$app/navigation";
    import {fly} from "svelte/transition";

    let { children } = $props();

    onNavigate(navigation => {
        if (!document.startViewTransition) return;
        return new Promise(resolve => {
            document.startViewTransition(async () => {
                resolve()
                await navigation.complete
            })
        })
    })

    let paths = $derived.by(() => {
        if (!page.route.id || page.route.id === "/")
            return []
        return page.route.id.split("/")
    })

    function handlePathClick(pathIndex: number) {
        if (pathIndex == 0) {
            goto("/")
        } else if (pathIndex === paths.length - 1) {
            return
        } else {
            goto(paths.slice(0, pathIndex + 1).join('/'))
        }
    }
</script>

<svelte:head>
    <title>Evan Kelch</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <link rel="icon" href={favicon} />
</svelte:head>

{#if paths.length}
    <div class="nav-header" in:fly={{duration: 500, delay: 100, x: 1000}}>
        <div class="nav-paths">
            {#each paths as path, i}
                <button class="path" onclick={() => handlePathClick(i)}>{i ? path : 'home'}</button>
            {/each}
        </div>
    </div>
{/if}

{@render children()}

<style>
    :global(html) {
        font-family: monospace;
    }
    :global(body) {
        margin: 0;
        background-color: hsl(30 20% 90%);
    }

    :global(p) {
        font-size: 18px;
    }

    .nav-header {
        display: flex;
        background-color: hsl(30 20% 95%);
        padding: 4px 6px 2px;
        gap: 16px;
        height: 36px;
        border-bottom: 1px solid hsl(0 0 0/30%);
    }

    .nav-paths {
        margin: 0 auto;
        display: flex;
        gap: 1px;
    }

    .path {
        all: unset;
        color: hsl(200 20% 30%);
        text-shadow: 2px 2px 3px hsl(0 0 30%/50%);
        font-size: 18px;
        user-select: none;
    }

    .path:hover {
        text-decoration: underline;
        cursor: pointer;
    }
    .path:hover:last-child {
        text-decoration: none;
        cursor: initial;
    }

    .path:after {
        content: "/";
    }

    .path:after:hover {
        text-decoration: none;
    }

    .path:last-child:after {
        content: ""
    }

    @keyframes rotate-old {
        from {
            transform: translate3d(0,0,0);
        }
        to {
            transform: translate3d(-100%, 0, 0);
        }
    }

    @keyframes rotate-new {
        from {
            transform: translate3d(100%,0,0);
        }
        to {
            transform: translate3d(0, 0, 0);
        }
    }

    :root::view-transition-old(root) {
        animation:
                600ms ease-in-out forwards rotate-old;
    }

    :root::view-transition-new(root) {
        animation:
                600ms ease-in-out forwards rotate-new;
    }
</style>