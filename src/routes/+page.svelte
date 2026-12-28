<script lang="ts">
	import svelteImg from '/src/lib/assets/icons/svelte.png'
	import resumeIcon from '/src/lib/assets/icons/resume.png'
	import carplayIcon from '/src/lib/assets/icons/carplay.png'
	import bunnyIcon from '/src/lib/assets/icons/bunny.gif'
	import crosshairIcon from '/src/lib/assets/icons/crosshair.png'
    import {type icon, type menuOptions} from "../types.ts/layouts.svelte";
    import br from "/src/lib/assets/icons/b.png"
    import fi from "/src/lib/assets/icons/f.jpg"
    import HomeListButton from "../components/HomeListButton.svelte";
    import HomeListExpanded from "../components/HomeListExpanded.svelte";
    import NameHeader from "../components/NameHeader.svelte";
    import {fly} from "svelte/transition";
    import {goto} from "$app/navigation";


    let icons: icon[] = $state([
		{displayName: "about", imgSrc: resumeIcon, route: "/about", menu: "about"},
		{displayName: "resume", imgSrc: resumeIcon, route: "/resume", menu: "about"},

        {displayName: "evankel.ch", imgSrc: svelteImg, route: "/sites/self", menu: "websites"},
        {displayName: "bradley", imgSrc: br, route: "/sites/bradley", menu: "websites"},
        {displayName: "fiona", imgSrc: fi, route: "/sites/fiona", menu: "websites"},

		{displayName: "carplay", imgSrc: carplayIcon, route: "/carplay", menu: "projects"},
		{displayName: "godot jam", imgSrc: bunnyIcon, route: "/b1tjam", menu: "projects"},
		{displayName: "crosshair", imgSrc: crosshairIcon, route: "/crosshair", menu: "projects"},

		{displayName: "inspiration", imgSrc: fi, route: "/inspiration", menu: "other"},
	])
    let openedMenu: menuOptions = $state('')

    function handleMenuItemClicked(item: menuOptions) {
        if (item === 'about') {
            goto("/about")
        } else if (item === 'resume') {
            goto("/resume")
        } else {
            openedMenu = openedMenu === item ? '' : item
        }
    }

</script>

<div id="app">
    <div class="home-content">
        <NameHeader />
        <div class="apps-list-container">
            {#if openedMenu}
                <div class="expanded-container" in:fly={{x: 150}} out:fly={{x: -150}}>
                    <HomeListExpanded apps={icons.filter(i => i.menu === openedMenu)} backClicked={() => handleMenuItemClicked('')} />
                </div>
            {:else}
                <div class="app-icons" in:fly={{x: 150}} out:fly={{x: -150}}>
                    <div class="icons-inner">
                        <HomeListButton menuOption='about' selected={openedMenu} clicked={() => handleMenuItemClicked('about')} />
                        <HomeListButton menuOption='resume' selected={openedMenu} clicked={() => handleMenuItemClicked('resume')} />
                        <HomeListButton menuOption='websites' selected={openedMenu} clicked={() => handleMenuItemClicked('websites')} />
                        <HomeListButton menuOption='projects' selected={openedMenu} clicked={() => handleMenuItemClicked('projects')} />
                        <HomeListButton menuOption='other' selected={openedMenu} clicked={() => handleMenuItemClicked('other')} />
                    </div>
                </div>
            {/if}
        </div>
    </div>
</div>


<style lang="postcss">
	#app {
        position: absolute;
        inset: 0;
        overflow-x: hidden;
        background-color: hsl(30 20% 90%);
        display: flex;
	}

    .home-content {
        width: clamp(500px, 40%, 800px);
        margin: 0 auto;
    }

    .apps-list-container {
        display: grid;
    }

    .expanded-container {
        width: 100%;
        grid-area: 1 / 1;
    }

    .app-icons {
        display: flex;
        grid-area: 1 / 1;
    }

    .icons-inner {
        display: flex;
        flex-direction: column;
        gap: 20px;
        flex: 1;
        margin: auto 12px;
    }
</style>
