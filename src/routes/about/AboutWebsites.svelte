<script lang="ts">
    import {fly} from "svelte/transition";
    import "./AboutStyles.css"
</script>

<div in:fly={{x:-100, duration: 500, delay: 400}}>
    <p>
        I code custom websites with javascript, html, css, and a framework named svelte.
        Compared to a template-based website builder like Squarespace, this workflow takes more time and effort, but
        lets me work outside of any predefined
        configurations or aesthetics. This allows for sites to be entirely unique and follow any creative vision.
    </p>
    <p>
        I'm interested
        in working with artists and other people that want entirely custom sites that would not be achievable through a site
        builder. I enjoy listening to the ideas of others and figuring out how to implement that into a useable product.
    </p>
    <p>I do not use AI. AI is one of the primary reasons I left the corporate workforce and do not plan to return.</p>
</div>