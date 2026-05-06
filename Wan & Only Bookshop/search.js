
let booksArr = [];

function loadBooks() {
  fetch("books.xml")
    .then(response => response.text())
    .then(data => {
      const parser = new DOMParser();
      const xml = parser.parseFromString(data, "text/xml");
      const booksXML = xml.getElementsByTagName("book");
      booksArr = [];

      for (let i = 0; i < booksXML.length; i++) {
        let book = {
          title: booksXML[i].getElementsByTagName("title")[0].textContent,
          author: booksXML[i].getElementsByTagName("author")[0].textContent,
          genre: booksXML[i].getElementsByTagName("genre")[0].textContent,
          price: booksXML[i].getElementsByTagName("price")[0].textContent,
          cover: booksXML[i].getElementsByTagName("cover")[0].textContent,
          year: booksXML[i].getElementsByTagName("year")[0].textContent,
          rating: booksXML[i].getElementsByTagName("rating")[0].textContent,
          summary: booksXML[i].getElementsByTagName("summary")[0].textContent
        };
        booksArr.push(book);
      }

      // Dispatch event to notify books are loaded
      document.dispatchEvent(new CustomEvent("booksLoaded"));
    });
}

function updateSearchSuggestions() {
  const suggestionsContainer = document.getElementById("searchSuggestions");
  const query = document.getElementById("searchBar").value.trim();
  const clearIcon = document.getElementById("clearSearch");

  suggestionsContainer.innerHTML = "";

  if (clearIcon) clearIcon.style.display = query ? "block" : "none";

  if (!query) {
    suggestionsContainer.style.display = "none";
    return;
  }

  suggestionsContainer.style.display = "block";

  let headerDiv = document.createElement("div");
  headerDiv.classList.add("search-header");
  headerDiv.textContent = "Products";
  suggestionsContainer.appendChild(headerDiv);

  const lowerQuery = query.toLowerCase();
  let matchingBooks = booksArr.filter(book =>
    book.title.toLowerCase().includes(lowerQuery) ||
    book.author.toLowerCase().includes(lowerQuery) ||
    book.year.toLowerCase().includes(lowerQuery) 
  
  );

  if (matchingBooks.length === 0) {
    let noResult = document.createElement("div");
    noResult.classList.add("suggestion-item");
    noResult.textContent = "No results found";
    suggestionsContainer.appendChild(noResult);
  } else {
    matchingBooks.slice(0, 4).forEach(book => {
      let suggestion = document.createElement("div");
      suggestion.classList.add("suggestion-item");

      let thumb = document.createElement("img");
      thumb.classList.add("search-thumb");
      thumb.src = book.cover;
      thumb.alt = book.title;

      let infoDiv = document.createElement("div");
      infoDiv.classList.add("search-info");

      let titleP = document.createElement("p");
      titleP.classList.add("search-title");
      titleP.textContent = book.title;

      let authorP = document.createElement("p");
      authorP.classList.add("search-author");
      authorP.textContent = "Author: " + book.author;

      infoDiv.appendChild(titleP);
      infoDiv.appendChild(authorP);
      suggestion.appendChild(thumb);
      suggestion.appendChild(infoDiv);

      suggestion.addEventListener("click", function () {
        localStorage.setItem("selectedBook", JSON.stringify(book));
        window.location.href = "details.html";
      });

      suggestionsContainer.appendChild(suggestion);
    });
  }

  let footerDiv = document.createElement("div");
  footerDiv.classList.add("search-footer");
  footerDiv.innerHTML = `Search all "<strong>${query}</strong>"`;
  footerDiv.addEventListener("click", function () {
    window.location.href = `index.html?search=${encodeURIComponent(query)}`;
  });
  suggestionsContainer.appendChild(footerDiv);
}

function redirectSearch() {
  const query = document.getElementById("searchBar").value.trim();
  if (query) {
    window.location.href = `index.html?search=${encodeURIComponent(query)}`;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  loadBooks();

  const searchInput = document.getElementById("searchBar");
  const searchBtn = document.getElementById("searchButton");
  const clearBtn = document.getElementById("clearSearch");

  if (searchInput) {
    searchInput.addEventListener("input", updateSearchSuggestions);
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        redirectSearch();
      }
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", redirectSearch);
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      searchInput.value = "";
      clearBtn.style.display = "none";
      document.getElementById("searchSuggestions").innerHTML = "";
      document.getElementById("searchSuggestions").style.display = "none";
    });
  }
});
