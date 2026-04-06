const artist = {

  name: "NOVA",
  tagline: "Between Silence & Sound",
  heroSubtitle: "An exploration of sound, space, and the stories that live in between.",
  established: "2019",
  email: "nova@music.com",
  bookingLabel: "Book a Show",

  origin: {
    chapterLabel: "Chapter 01",
    quote: '"Music is the space between the notes."',
    paragraph1: `Nova grew up in the rain-soaked lanes of Mumbai, where Bollywood 
bleeds into jazz and street musicians play like the city depends on it. 
What started as bedroom recordings on a borrowed laptop became a sound 
that refuses to be put in a box.`,
    paragraph2: `Three EPs. One album. Forty stages across India. 
Nova's music sits somewhere between cinematic and confessional — 
layered soundscapes built for 2 AM and long train rides home.`,
    stats: [
      { num: "3",    label: "EPs Released" },
      { num: "1",    label: "Full-Length Album" },
      { num: "40+",  label: "Live Performances" },
      { num: "2019", label: "Year Established" },
    ],
  },

  albums: [
    {
      id: 1,
      title: "Between Silence & Sound",
      year: "2025",
      type: "Full-Length Album",
      tracks: 11,
      color: "#c8a97e",
      listenUrl: "https://open.spotify.com",
    },
    {
      id: 2,
      title: "Nocturne Studies",
      year: "2023",
      type: "EP",
      tracks: 6,
      color: "#8fa8b8",
      listenUrl: "https://open.spotify.com",
    },
    {
      id: 3,
      title: "Raw Sessions Vol. 1",
      year: "2022",
      type: "EP",
      tracks: 5,
      color: "#c49a6c",
      listenUrl: "https://open.spotify.com",
    },
    {
      id: 4,
      title: "First Light",
      year: "2020",
      type: "EP",
      tracks: 4,
      color: "#b8c4a0",
      listenUrl: "https://open.spotify.com",
    },
  ],

  shows: [
    { id: 1, date: "Apr 18", city: "Mumbai",    venue: "Blue Frog",          soldOut: false, ticketUrl: "https://bookmyshow.com" },
    { id: 2, date: "Apr 25", city: "Delhi",     venue: "Auro Kitchen & Bar", soldOut: false, ticketUrl: "https://bookmyshow.com" },
    { id: 3, date: "May 03", city: "Bengaluru", venue: "Humming Tree",       soldOut: true,  ticketUrl: "" },
    { id: 4, date: "May 17", city: "Pune",      venue: "Hard Rock Cafe",     soldOut: false, ticketUrl: "https://bookmyshow.com" },
    { id: 5, date: "Jun 06", city: "Chennai",   venue: "Bike & Barrel",      soldOut: false, ticketUrl: "https://bookmyshow.com" },
    { id: 6, date: "Jun 22", city: "Kolkata",   venue: "Someplace Else",     soldOut: false, ticketUrl: "https://bookmyshow.com" },
  ],

  socials: [
    { label: "Instagram",  url: "https://instagram.com" },
    { label: "Spotify",    url: "https://open.spotify.com" },
    { label: "YouTube",    url: "https://youtube.com" },
    { label: "SoundCloud", url: "https://soundcloud.com" },
  ],

  navLinks: [
    { label: "Origin",           id: "origin" },
    { label: "Sonic Objects",    id: "sonic-objects" },
    { label: "Live Experiences", id: "live-experiences" },
    { label: "Contact",          id: "contact" },
  ],

}

export default artist
