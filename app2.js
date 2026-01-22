const bookInput = document.querySelector("#book");
const addBtn = document.querySelector("#add-book");
const bookList = document.querySelector("#book-list");
const bookForm = document.querySelector("#book-form");

//addBtn.addEventListener("click", function () {
//const book = document.createElement("li");

//book.textContent = bookInput.value;
//book.classList.add("book");

//bookList.appendChild(book);

// bookInput.value = "";
//});
const books=[]

document.addEventListener("DOMContentLoaded", function(){
  books=JSON.parse(localStorage.getItem("books"))
})

bookForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const book = document.createElement("li");

  book.innerHTML = document.createElement("li");

  book.innerHTML = `
  <p>${bookInput.value}</p>
  <button class="delete-btn bg-red-300 rounded-lg p-3 ml-auto block">Delete</button>`;

  const deleteBtn = book.querySelector(".delete-btn");

  deleteBtn.addEventListener("click", function () {
    this.parentElement.remove();
  });

  //book.textContent = bookInput.value;
  book.classList.add("book");

  bookList.appendChild(book);

  bookInput.value = "";

  console.log(books);
  localStorage.setItem(key, JSON.stringify(books));
});
