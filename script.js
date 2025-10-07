document.getElementById("readNowBtn")?.addEventListener("click", function () {
  window.open("books/lockedinlove.pdf", "_blank");
});

document.getElementById("searchBox")?.addEventListener("input", function () {
  let filter = this.value.toLowerCase();
  let books = document.querySelectorAll("#bookList .book");
  books.forEach(book => {
    let title = book.querySelector("h3").textContent.toLowerCase();
    book.style.display = title.includes(filter) ? "block" : "none";
  });
});

document.getElementById("poemSearchBox")?.addEventListener("input", function () {
  let filter = this.value.toLowerCase();
  let poems = document.querySelectorAll("#poemList .book");
  poems.forEach(poem => {
    let title = poem.querySelector("h3").textContent.toLowerCase();
    poem.style.display = title.includes(filter) ? "block" : "none";
  });
});
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js').then((reg) => {
    reg.update(); // Forces update check
  });
}
