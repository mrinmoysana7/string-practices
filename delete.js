const book = {
    pages: 250,
    fontColor: "black",
    paper_size: "medium",
    publisher: "penguin",
    cover_page_color: ["off-white", "blue", "peach", "green"],
}

// const remove = delete(book.pages);
// console.log(remove);

delete book["pages"];
console.log(book);