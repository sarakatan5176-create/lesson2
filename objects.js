//חלק ב

//ב1
const book = {
    title: "מבוך הבדולח",
    author: "מיה קינן",
    pages: 320,
    price: 55
};
console.log(`${book.title}-${book.pages}`);
book.inStock = true;
book.price = 70;

//ב2
function bookCard(b) {
return `
    <div>
        <h2>${b.title}</h2>
        <p>${b.author}</p>
        <p>${b.pages} עמודים</p>
        <p>${b.price} ש"ח</p>
    </div>`;
}
document.body.innerHTML = bookCard(book);

//ב3
function createBook(title, author, pages, price =50){
return {  title: title,
        author: author,
        pages: pages,
        price: price
    };
}
const book2 = createBook("דם קר", "יונה ספיר", 652, 86);
document.body.innerHTML = `
    <div style="display: flex; gap:25px;">
        ${bookCard(book)}
        ${bookCard(book2)}
    </div>`;

    //ב4
function discount(b, percent) {
    b.price = b.price - (b.price * percent / 100);
}
function giveDiscount() {
    discount(book, 15);
    renderBooks();
}
function renderBooks() {
    document.body.innerHTML = `
        <div style="display: flex; gap: 20px;">
            ${bookCard(book)}
            ${bookCard(book2)}
        </div>
        <button onclick="giveDiscount()">הנחה</button>
    `;
}
renderBooks();

function addOne(n) {
    n = n + 1;
}

let x = 5;
addOne(x);
console.log(x);