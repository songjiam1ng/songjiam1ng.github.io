const ap = new APlayer({
    container: document.getElementById('aplayer'),
    fixed: true,
    autoplay: true,
    loop: 'all',
    audio: [{
        name: 'Can We Kiss Forever',
        artist: 'Kina _ Adriana Proenza',
        url: "/abc/Can We Kiss Forever.mp3",
        cover: "/abc/Can We Kiss Forever.jpg",
    },
    {
        name: 'Daylight',
        artist: 'Seredris',
        url: "/abc/Seredris - Daylight.mp3",
        cover: "/abc/Seredris - Daylight.jpg",
    },
]
});