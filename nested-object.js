const book = {
    pages: 250,
    "font Color": "black",
    paper_size: "medium",
    publisher: "penguin",
    cover_page_color: ["off-white", "blue", "peach", "green"],
    writer: {
        writer1: "mrinmoy sana",
        writer2: "anima sana",
        writer3: "rabindra nath sana",
        hometown: {
            ht1: "london",
            ht2: "canada",
            ht3: "usa"
        }


    }
}

book.writer.writer1 = "Rabindta Nath Tagore";
console.log(book);

book.cover_page_color[2] = "black";
console.log(book.cover_page_color);

// const properties = Object.keys(book.writer.hometown);
// console.log(properties);