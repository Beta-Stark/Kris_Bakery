let occasionChoice = 'Cumpleaños';
const occasionButtons = document.querySelectorAll('[data-occasion]');

function selectOccasion(choice) {
  occasionChoice = choice;
  const [photo, alt, title, description, action] = occasions[choice];
  const image = document.getElementById('occasionPhoto');
  image.src = photo;
  image.alt = alt;
  document.getElementById('occasionHeading').textContent = title;
  document.getElementById('occasionText').textContent = description;
  document.getElementById('occasionQuote').textContent = action;
  for (const button of occasionButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.occasion === choice));
  }
}

for (const button of occasionButtons) {
  button.onclick = () => selectOccasion(button.dataset.occasion);
}
document.getElementById('occasionQuote').onclick = () => {
  document.getElementById('quote').elements.occasion.value = occasionChoice;
};
selectOccasion(occasionChoice);
