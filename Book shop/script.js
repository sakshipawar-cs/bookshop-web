// CART

let count = 0;

document.querySelectorAll(".cart-btn")
.forEach(btn => {

    btn.addEventListener("click", () => {

        count++;

        document.getElementById("cartCount")
        .innerText = count;

    });

});

// SEARCH

function searchBooks(){

    let input =
    document.getElementById("searchInput")
    .value.toLowerCase();

    let books =
    document.querySelectorAll(".book");

    books.forEach(book=>{

        let title =
        book.querySelector("h3")
        .innerText.toLowerCase();

        if(title.includes(input))
        {
            book.style.display="block";
        }
        else
        {
            book.style.display="none";
        }

    });

}

// FILTER

function filterBooks(category){

    let books =
    document.querySelectorAll(".book");

    books.forEach(book=>{

        if(category==="all")
        {
            book.style.display="block";
        }
        else if(book.classList.contains(category))
        {
            book.style.display="block";
        }
        else
        {
            book.style.display="none";
        }

    });

}

// DARK MODE

document.getElementById("darkBtn")
.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

});

// POPUP

function showBook(title){

    document.getElementById("popup")
    .style.display="block";

    document.getElementById("bookTitle")
    .innerText=title;

}

function closePopup(){

    document.getElementById("popup")
    .style.display="none";

}

// NEWSLETTER

function subscribe(){

    alert(
    "Thank you for subscribing!"
    );

}