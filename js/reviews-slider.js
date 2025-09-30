// This file implements the slider functionality for the reviews section.
// It allows users to swipe through reviews on tablet and mobile devices.

document.addEventListener('DOMContentLoaded', function () {
    const reviewItems = document.querySelectorAll('.review-item');
    const nextButton = document.querySelector('.reviews .next');
    const prevButton = document.querySelector('.reviews .prev');
    let currentIndex = 0;

    function showReview(index) {
        reviewItems.forEach((item, i) => {
            item.style.display = i === index ? 'block' : 'none';
        });
    }

    function nextReview() {
        currentIndex = (currentIndex + 1) % reviewItems.length;
        showReview(currentIndex);
    }

    function prevReview() {
        currentIndex = (currentIndex - 1 + reviewItems.length) % reviewItems.length;
        showReview(currentIndex);
    }

    nextButton.addEventListener('click', nextReview);
    prevButton.addEventListener('click', prevReview);

    // Initialize the slider by showing the first review
    showReview(currentIndex);
});