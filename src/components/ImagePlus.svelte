<script lang="ts">
    interface Props {
        src: any;
        alt: string;
        title: string;
        description?: string | undefined;
        minY?: number;
        navTo?: string;
    }

    let {
        src,
        alt,
        title,
        description = undefined,
        minY = 100,
        navTo,
    }: Props = $props();

    let showModal: boolean = $state(false)

    function handleImgClicked() {
        if (navTo) {
            window.open(navTo, "_blank")
        } else {
            toggleModal()
        }
    }

    function toggleModal() {
        showModal = !showModal
    }

    function onkeydown(e: any) {
        if (e.key === 'Escape' && showModal) {
            toggleModal()
        }
    }
</script>

<div class="img-plus-container">
    <h3>{title}</h3>
    <button class="img-btn" onclick={handleImgClicked}>
        <img class="default-img" {src} {alt} style="min-height: {minY}px"/>
    </button>
    {#if description}
        <p>{description}</p>
    {/if}

    {#if showModal}
        <div class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <span class="modal-header-txt">{title}</span>
                    <button class="modal-close-btn" onclick={toggleModal}>✕</button>
                </div>
                <img class="modal-img" {src} {alt} />
            </div>
        </div>
    {/if}
</div>

<svelte:window {onkeydown} />

<style lang="css">
    h3 {
        margin: 0 32px;
        font-size: 20px;
    }
    p {
        margin: 0 32px;
        font-size: 14px;
    }
    .img-plus-container {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
        text-align: center;
    }

    .img-btn {
        all: unset;
        flex: 1;
    }

    .default-img {
        width: 100%;
        cursor: pointer;
        box-shadow: 4px 4px 4px hsl(0 0 50%);
    }

    .modal::before {
        content: "";
        z-index: 1;
        position: fixed;
        inset: 0;
        background-color: hsl(0 0 0%/70%);
    }

    .modal-content {
        z-index: 2;
        background-color: hsl(100 3% 25%);
        position: fixed;
        inset: 4vh 3vw;
        display: flex;
        flex-direction: column;
    }

    .modal-header {
        display: flex;
        padding: 12px 16px;
        font-size: 18px;
        font-weight: bold;
        color: hsl(0 0 85%);
        font-family: monospace;
    }

    .modal-header-txt {
        flex: 1;
    }

    .modal-img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        margin-bottom: 24px;
    }

</style>