window.addEventListener('scroll', () => {
    const container = document.querySelector('.belt-animation-container');
    const leftHalf = document.querySelector('.belt-half.left');
    const rightHalf = document.querySelector('.belt-half.right');

    const rect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // სქროლვის პროგრესი
    let progress = (windowHeight - rect.top) / (rect.height + windowHeight);
    progress = Math.max(0, Math.min(1, progress));

    // მოძრაობის ლოგიკა (100%-დან 0%-მდე)
    const moveAmount = 100 - (progress * 100);

    leftHalf.style.transform = `translateX(${-moveAmount}%)`;
    rightHalf.style.transform = `translateX(${moveAmount}%)`;
});