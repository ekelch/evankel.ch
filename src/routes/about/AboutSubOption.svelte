<script lang="ts">
    import {AboutMenus} from "./aboutTypes";
    interface Props {
        activeMenu: string
        closeMenu: () => void
    }

    let {activeMenu, closeMenu}: Props = $props()
    let SubComponent = $derived(AboutMenus[activeMenu].component)
</script>

<div class="sub-container">
    <button class="plaintext-btn" onclick={closeMenu}>&laquo; back</button>
    <SubComponent />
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
</style>