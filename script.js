var typedHeadline = new Typed("#typed-headline", {
    strings: [
        "Design is intelligence made visible",""],
    typeSpeed: 50,
    showCursor: true,
    cursorChar: '🖊️',
    loop: false, 
    onComplete: (self) => {
        setTimeout(() => {
            var typedSubtext = new Typed("#typed-subtext", {
                strings: ["Make your headlines stand out","Interaction design isn’t merely a matter of aesthetic choice; rather, it is based on an understanding of users and cognitive principles",],
                typeSpeed: 30,
                showCursor: true,
                cursorChar: '|',
                loop: false,
            });
        }, 500); 
    }
});