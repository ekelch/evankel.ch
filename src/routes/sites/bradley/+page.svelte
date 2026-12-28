<script>
    import brHome from "/src/lib/assets/images/bradleysite/bradleyPreview.jpg"
    import brArt from "/src/lib/assets/images/bradleysite/brArt.png"
    import brMusic from "/src/lib/assets/images/bradleysite/brMusic.png"
    import ImagePlus from "../../../components/ImagePlus.svelte";
</script>

<div id="bradley-container">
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
    <ImagePlus src={brArt}
               alt="preview of bradley art"
               title="click preview to enter art page"
               description="The gallery page "
               navTo="https://br.evankel.ch/gallery"
    />
    <p>
        This site has a backend so bradley can upload, delete,
        and edit images by himself. There is a passworded admin page that
    </p>
    <ImagePlus src={brMusic}
               alt="bradley music page"
               title="click preview to enter music page"
               description=""
               navTo="https://br.evankel.ch/music"
    />
    <p>
        The couple of songs are hosted by Cloudflare R2 buckets.
    </p>
</div>

<style>
    #bradley-container {
        display: flex;
        flex-direction: column;
        gap: 20px;
        width: 50%;
        margin: auto;
    }
</style>