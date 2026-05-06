// request-modal.js

fetch("request-modal.html")
  .then(res => res.text())
  .then(html => {
    const container = document.getElementById("modal-container");
    if (!container) return;
    container.innerHTML = html;

    const requestModal = document.getElementById("requestModal");
    const requestLink = document.getElementById("requestNav");

    if (requestLink) {
      requestLink.addEventListener("click", function (e) {
        e.preventDefault();
        requestModal.style.display = "block";
      });
    }

    const closeModal = requestModal.querySelector(".close");
    if (closeModal) {
      closeModal.addEventListener("click", () => {
        requestModal.style.display = "none";
      });
    }

    window.addEventListener("click", function (e) {
      if (e.target === requestModal) {
        requestModal.style.display = "none";
      }
    });

    const requestForm = document.getElementById("requestForm");
    if (requestForm) {
      requestForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const bookName = document.getElementById("bookName").value;
        const bookAuthor = document.getElementById("bookAuthor").value;
        const bookLanguage = document.getElementById("bookLanguage").value;
        const contactName = document.getElementById("contactName").value;
        const telephone = document.getElementById("telephone").value;

        const fileContent = `Book Request:
-------------------------
Book Name: ${bookName}
Author: ${bookAuthor}
Language: ${bookLanguage}

Contact Details:
Name: ${contactName}
Telephone Number: ${telephone}

Requested on: ${new Date().toLocaleString()}
`;

        const blob = new Blob([fileContent], { type: "text/plain" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `book_request_${Date.now()}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);

        alert("Your request has been submitted.");
        requestModal.style.display = "none";
        requestForm.reset();
      });
    }
  });
