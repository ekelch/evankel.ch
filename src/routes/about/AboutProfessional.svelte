<script lang="ts">
    import {fly} from "svelte/transition";
    import "./AboutStyles.css"
</script>

<div in:fly={{x:-100, duration: 500, delay: 400}}>
    <h1>Professional History</h1>
    <h2>JP Morgan Chase - Chicago, IL (Dec 2022 - Nov 2025)</h2>
    <p>
        I worked at JP Morgan Chase as a software engineer for 3 years. The first 2.5 years was in Columbus, OH as part of
        the legal technology team. I worked on internal tools for the company. I was a full stack engineer and used Java,
        Spring, SQL (Oracle), MongoDB, Angular, and React.
    </p>
    <p>
        I wanted to leave Ohio so transferred to a Chicago based team in 2025.
        I worked on the largest payment system in the world for a few months, but got burned out on the lack of meaning
        in my work and the widespread adoption of AI.
    </p>
    <p>
        I submitted my resignation in Nov 2025 and have been
        working service jobs since - at the Salt Shed and Sushi San.
        After taking a year away from software, I've started to freelance and work on more creative / artistic websites.
        I find this work more fulfilling and creative, and am not forced to use AI.
    </p>
    <h2>
        Purdue University - Planetary Science (Aug 2017 - May 2022)
    </h2>
    <p>I studied Aerospace Engineering for 2 years and then switched majors to Planetary Science and graduated
        2022. I learned software engineering starting the summer after school whilst living in my car in Wyoming.
        I worked with a contractor for initial training and to be placed at Chase but consider myself mostly self taught.
    </p>
</div>