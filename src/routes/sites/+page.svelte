<script>
import {goto} from "$app/navigation";
</script>

<div class="sites-container">
    <h2 class="header">sites I am working on:</h2>

    <div class="list-item">
        <button onclick={() => goto("/sites/self")} class="site-btn">this one</button>
    </div>
    <div class="list-item">
        <button onclick={() => goto("/sites/bradley")} class="site-btn">bradley</button>
    </div>
    <div class="list-item">
        <button onclick={() => goto("/sites/fiona")} class="site-btn">fiona</button>
    </div>
</div>


<style>
    .sites-container {
        width: 50%;
        margin: 12px auto auto;
        text-align: center;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .site-btn {
        all: unset;
        cursor: pointer;
        background-color: hsl(350 13% 85%);
        padding: 6px 16px;
        border-radius: 8px;
        border: 1px solid transparent;
    }

    .site-btn:hover {
        background-color: hsl(0 10% 85%);
        border: 1px solid hsl(0 0 50%);
    }
</style>