<script lang="ts">
    interface Props {
        closeMenu: () => void;
    }

    let {closeMenu}: Props = $props()
</script>

<div class="sub-container">
    <button class="plaintext-btn" onclick={closeMenu}>&laquo; back</button>
    <h4 class="sub-header-text">header label</h4>
    <div class="sub-content">
        my text for this entire section hello world hamsahdlashdlndsh
        my text for this entire section hello world hamsahdlashdlndsh
        my text for this entire section hello world hamsahdlashdlndsh
        my text for this entire section hello world hamsahdlashdlndsh
        my text for this entire section hello world hamsahdlashdlndsh
    </div>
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

    .sub-content {
        font-size: 14px;
    }
</style>

<!--<div class="about-inner">-->
<!--    <h2 class="header">about</h2>-->
<!--    <div class="about-section">-->
<!--        <h4>Work I want to do</h4>-->
<!--        <p>-->
<!--            This is what I do now.-->
<!--        </p>-->
<!--    </div>-->
<!--    <div class="about-section">-->
<!--        <h4>History</h4>-->
<!--        <h4>Oberlin &rarr; Purdue &rarr; Columbus &rarr; Chicago</h4>-->
<!--        <p>-->
<!--            I grew up in Oberlin, OH. In 2017, I left to begin studying aerospace engineering at Purdue.-->
<!--            In fall 2019, I switched my major to planetary science and graduated with a BS in 2022.-->
<!--            I learned software and web development the summer after graduation, and started as a contractor-->
<!--            at JP Morgan in Colombus, OH in late 2022. I moved to Chicago with that job in summer 2025 and-->
<!--            decided I was done with corporate by November of that year. Now I work in food service at the Salt-->
<!--            Shed and Sushi San in Lincoln Park and continue to work in software on the side.-->
<!--        </p>-->
<!--    </div>-->
<!--</div>-->

<!--.about-inner {-->
<!--    width: 95%;-->
<!--    margin: 0 auto;-->
<!--}-->

<!--.about-section {-->
<!--    text-align: center;-->
<!--}-->

<!--.about-section > h4 {-->
<!--    font-size: 24px;-->
<!--    margin: 0;-->
<!--}-->

<!--.about-section > p {-->
<!--    margin: 1rem;-->
<!--    font-size: 17px;-->
<!--}-->

<!--.header {-->
<!--    text-align: center;-->
<!--    font-size: 32px;-->
<!--}-->

<!--@media screen and (min-width: 768px) {-->
<!--    .about-inner {-->
<!--    width: 50%;-->
<!--}-->
<!--}-->

<!--@media screen and (min-width: 1268px) {-->
<!--    .about-inner {-->
<!--    width: 75%;-->
<!--}-->
<!--}-->