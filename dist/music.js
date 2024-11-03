const ap = new APlayer({
    container: document.getElementById('aplayer'),
    fixed: true,
    autoplay: true,
    audio: [{
        name: 'Can We Kiss Forever',
        artist: 'Kina _ Adriana Proenza',
        url: "/abc/Can We Kiss Forever.flac",
        cover: "/abc/Can We Kiss Forever.jpg",
    },
    {
        name: 'Daylight',
        artist: 'Seredris',
        url: "/abc/Seredris - Daylight.flac",
        cover: "/abc/Seredris - Daylight.jpg",
    },
]
});