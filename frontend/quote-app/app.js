let quotes = [];

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const quoteCategory = document.getElementById('quote-category');
const newQuoteBtn = document.getElementById('new-quote-btn');
const toggleFavoriteBtn = document.getElementById('fav-btn');
const quoteCard = document.querySelector('.quote-card');
const themeBtn = document.getElementById('theme-btn');
const favoriteStar = document.getElementById('favorite-star');


/*hämta quotes*/
fetch('quotes.json')
    .then(response => response.json())
    .then(data => {
        quotes = data;
        console.log(quotes);

        displayRandomQuote();
    });


function getRandomQuote() {
    const index = Math.floor(Math.random() * quotes.length)
    return quotes[index];
}

function displayRandomQuote() {

    const quote = getRandomQuote();
    quoteText.textContent = quote.quote;
    quoteAuthor.textContent = quote.author;
    quoteCategory.textContent = quote.category;
    quoteCard.classList.remove('is-favorite');
    toggleFavoriteBtn.textContent = 'Markera som favorit';
    favoriteStar.textContent = '☆';
}

/*nytt citat - button*/
newQuoteBtn.addEventListener("click", displayRandomQuote);

/*favorit*/
toggleFavoriteBtn.addEventListener("click", function () {
    quoteCard.classList.toggle('is-favorite');

    if (quoteCard.classList.contains('is-favorite')) {
        toggleFavoriteBtn.textContent ='Ta bort favorit';
        favoriteStar.textContent ='★'
    } else {
            toggleFavoriteBtn.textContent ='Markera som favorit';
            favoriteStar.textContent ='☆'
        }
});

/*dark-mode*/
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = 'Ljust läge';
    } else {
            themeBtn.textContent = 'Mörkt läge'
        }
});