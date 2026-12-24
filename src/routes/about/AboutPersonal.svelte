<script lang="ts">
    import {fly} from "svelte/transition";
    import "./AboutStyles.css"
</script>

<div in:fly={{x:-100, duration: 500, delay: 400}}>
    <h1>Personal History</h1>
    <p>
        I grew up in Oberlin, OH. I studied at Purdue from 2017 - 2022. I took a semester off school in Fall 2021 to
        working Miguel's Pizza in Kentucky. I lived in my Subaru Forester and was rock climbing every day. After
        graduating, I lived in my car again in Wyoming and during this period I started to teach myself software.
    </p>
    <p>
        I'm very passionate about listening and playing music (guitar/singing/piano). I work at a music venue and try to
        see a lot of live music. I'm also very interested in creating music and have spent time this past year learning
        Ableton Live.
    </p>
    <p>I used to climb a lot and have spent a lot of time in the New River Gorge and Red River Gorge. I've had a lot of
    finger injuries so have mostly given up climbing and do yoga these days.</p>
</div>