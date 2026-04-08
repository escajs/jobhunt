// Powered by Quotes api
// https://github.com/well300/quotes-api

document.addEventListener("DOMContentLoaded", () => {
    // DOM elements
    const button = document.querySelector(".quotes__button");
    const quote = document.querySelector(".quotes-item__text");
    const cite = document.querySelector(".quotes-item__author");
    const api_url ="https://quotes-api-self.vercel.app/quote";

    function updateQuote() {
        const randomIndex = Math.floor(Math.random() * localQuotes.length);
        const randomQuote = localQuotes[randomIndex];
        
        // Add a fade effect
        quote.style.opacity = 0;
        cite.style.opacity = 0;
        
        setTimeout(() => {
            quote.textContent = randomQuote.quote;
            cite.textContent = randomQuote.author;
            quote.style.opacity = 1;
            cite.style.opacity = 1;
        }, 300);
    }
  
    // Attach an event listener to the `button`
    button.addEventListener("click", function() {
        button.style.transform = `rotate(${parseInt(button.style.transform.replace('rotate(', '') || 0) - 360}deg)`;
        updateQuote();
    });
  
    // call updateQuote once when page loads
    updateQuote();
});