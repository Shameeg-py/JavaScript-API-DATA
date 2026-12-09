// TODO: Store the API's base URL in a constant
const API_BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";
// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(API_BASE_URL)
  .then((res) => res.json())
  .then((data) => console.log(data));
// TODO: Rewrite the same request as an async function using async/await
async function fetchAPi() {
  let resData = await await fetch(
    "https://matthew-dean-brown.github.io/lifechoices_api/",
  );
  let apiData = await resData.json();
  console.log(apiData);
}
fetchAPi();

// TODO: Fetch a single book by its id and log its title and year using a template literal
async function fetchBookById(id) {
  const res = await fetch(API_BASE_URL);
  const data = await res.json();

  const book = data.books.find((book) => book.id === id);
  console.log(`${book.title} (${book.year})`);
}

fetchBookById(1);

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)

async function dataOk(id) {
  try {
    let response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    let testData = await response.json();

    let book = testData.books.find((b) => b.id === id);

    if (!book) {
      throw new Error("404 - Book not found");
    }

    console.log(`${book.title} (${book.year})`);
  } catch (error) {
    console.error(`Oops! Could not load that book. (${error.message})`);
  }
}

dataOk(5);
dataOk(999);

// TODO: Wrap your requests in try...catch and log a friendly error message
// /implemented both uestions in 1 to simplify the code

// TODO: Fetch the authors and the members at the same time using Promise.all()

async function fetchAuthorsAndMembers() {
  try {
    const [authorsRes, membersRes] = await Promise.all([
      fetch(API_BASE_URL),
      fetch(API_BASE_URL),
    ]);

    if (!authorsRes.ok || !membersRes.ok) {
      throw new Error("Failed to fetch authors or members");
    }

    const [authorsData, membersData] = await Promise.all([
      authorsRes.json(),
      membersRes.json(),
    ]);

    console.log("Authors:", authorsData.authors);
    console.log("Members:", membersData.members);
  } catch (error) {
    console.error("Something went wrong:", error.message);
  }
}

fetchAuthorsAndMembers();
