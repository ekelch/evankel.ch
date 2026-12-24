import AboutProfessional from "./AboutProfessional.svelte";
import AboutPersonal from "./AboutPersonal.svelte";
import AboutWebsites from "./AboutWebsites.svelte";

export interface AboutMenuInfo {
    header: string
    subHeader: string
    component: any
}

const websites: AboutMenuInfo = {
    header: "Custom Websites",
    subHeader: "work I'm looking to do",
    component: AboutWebsites
}

const personal: AboutMenuInfo = {
    header: "Personal History",
    subHeader: "how I got to my current point in life",
    component: AboutPersonal
}

const professional: AboutMenuInfo = {
    header: "Professional History",
    subHeader: "my professional work history",
    component: AboutProfessional
}


export const AboutMenus: Record<string, AboutMenuInfo> = {
    "custom websites": websites,
    "professional": professional,
    "personal": personal,
}