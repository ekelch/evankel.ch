<script>
    import brHome from "/src/lib/assets/images/bradleysite/bradleyPreview.jpg"
    import brArt from "/src/lib/assets/images/bradleysite/brArt.png"
    import brArt2 from "/src/lib/assets/images/bradleysite/brArt2.png"
    import brArtBlue from "/src/lib/assets/images/bradleysite/brArtBlue.png"
    import brMusic from "/src/lib/assets/images/bradleysite/brMusic.png"
    import ImagePlus from "../../../components/ImagePlus.svelte";
</script>

<div class="rows">
    <div class="rows w-60">
        <h2>Bradley Traeger's Website</h2>
        <p>
            Bradley is a Chicago based artist studying at DePaul University. His website has one page that serves as a gallery
            for sculpture, photography, and digital art. The other page showcases music production, with a custom
            media player and embedded youtube/soundcloud/bandcamp players.
        </p>
        <ImagePlus src={brHome}
                   alt="bradley website home"
                   title="click preview below to enter site:"
                   description=""
                   navTo="https://br.evankel.ch"
        />
        <p>
            This is also hosted on cloudflare on a subdomain of this site.
            Images are hosted on cloudflare images and referenced in a sqlite database. The database and the Go/Gin
            backend itself is hosted on an aws ec2 micro instance.
        </p>
    </div>

    <div class="side-by-side">
        <ImagePlus src={brArt}
                   alt="preview of bradley art"
                   title="gallery page - all images"
                   description="The gallery page shows all images floating around the screen
                   according to mouse position and repeat after leaving the screen. Clicking an image opens a larger
                   view of it and displays the title and description.
    "
                   navTo="https://br.evankel.ch/gallery"
        />
        <ImagePlus src={brArt2}
                   alt="preview of bradley art"
                   title="gallery page - category selected"
                   description="If a category is selected, non-moving images from that category are displayed in a grid.
                   The user can change the row height and number of columns if desired.
    "
                   navTo="https://br.evankel.ch/gallery"
        />
    </div>

    <div class="side-by-side">
        <ImagePlus src={brArtBlue}
                   alt="image edit page"
                   title="Admin edit page"
                   description="There is a passworded admin-only page that allows for new image uploads, edits to
                   title, description, category, and the deletion of images.
    "
        />
        <ImagePlus src={brMusic}
                   alt="bradley music page"
                   title="music page"
                   description="music page - work in progress !"
                   navTo="https://br.evankel.ch/music"
        />
    </div>


</div>

<style>
    .rows {
        display: flex;
        flex-direction: column;
        gap: 32px;
    }

    .w-60 {
        width: 60%;
        margin: auto;
    }

    .side-by-side {
        display: flex;
        gap: 32px;
        width: 80%;
        margin: auto;
    }
</style>