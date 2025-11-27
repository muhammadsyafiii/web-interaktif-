// Smooth scroll ke section
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({behavior: 'smooth'});
}

// Toggle kartu detail
function toggleCard(card) {
    card.classList.toggle('active');
}
