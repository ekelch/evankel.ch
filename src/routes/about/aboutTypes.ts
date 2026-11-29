const websitesDesc = `<p>
I code fully custom websites using tools like javascript, html, css, and a framework named svelte.
Rather than using a template-based website builder like Squarespace, this lets me work outside of any predefined 
configuration or aesthetic, and allows for sites to be entirely unique and follow any creative vision. I'm interested
in working with artists and other people that want entirely custom sites that would not be achievable through a site
builder. I enjoy listening to the ideas of others and figuring out how to implement that into a useable product.
<br/><br/>
Testing again
</p>`

const personalDesc = `<p>
I grew up in Oberlin, OH. 
In 2017, I left to begin studying aerospace engineering at Purdue.
During fall 2019, I switched majors to planetary science and graduated with a BS in 2022.
I learned software and web development the summer after graduation, and started as a contractor
at JP Morgan in Columbus, OH in late 2022. I moved to Chicago with that job in summer 2025 and
decided I was done with corporate about 4 months later and quit. Now I work in food service at the Salt
Shed and Sushi San and continue to work in software on the side.
</p>`

const professionalDesc = `<p>
I worked at JP Morgan Chase as a software engineer for 3 years. The first 2.5 years was in Columbus, OH as part of
the legal technology team. I worked on internal tools for the company. Most of our userbase were lawyers and attorneys
sitting right next to us. I was a full stack engineer, using Java, Spring, SQL (Oracle), MongoDB, Angular, and React.
I delivered features from end to end, working on each the frontend, backend, and database. For a corporate position,
I was given a lot of freedom to approach problems how I'd like and it was overall a good job. I wanted to leave Ohio
and applied to transfer to teams at the company in Chicago and NYC. I got an offer to be part of the team working on,
to my knowledge, the largest payment system in the world. There was a lot less freedom and room for any creative
expression on this team, but it seemed like good opportunity to learn. However, the quality of the codebase was subpar
and AI tools were being forced on all developers, which I refused. I decided to submit my resignation and have been
working service jobs since. After about a year break form software, I've started to freelance and work on more
creative / artistic websites.
</p>`

export interface AboutMenuInfo {
    header: string
    subHeader: string
    description: string
}

const websites: AboutMenuInfo = {
    header: "Custom Websites",
    subHeader: "work I'm looking to do",
    description: websitesDesc
}

const personal: AboutMenuInfo = {
    header: "Personal History",
    subHeader: "how I got to my current point in life",
    description: personalDesc
}

const professional: AboutMenuInfo = {
    header: "Professional History",
    subHeader: "my professional work history",
    description: professionalDesc
}


export const AboutMenus: Record<string, AboutMenuInfo> = {
    "custom websites": websites,
    "professional": professional,
    "personal": personal,
}