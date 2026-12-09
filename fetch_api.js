
// TODO: Store the API's base URL in a constant
const API_BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api";
// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(`${API_BASE_URL}`)
  .then(response => response.json())
  .then(data => console.log(data.books));

// TODO: Rewrite the same request as an async function using async/await
async function fetchAllBooks() {
  try {
    const response = await fetch(`${API_BASE_URL}`);
    const data = await response.json();
    console.log(data.books);
  } catch (error) {
    console.error("Error fetching all books:", error);
  } 
}
fetchAllBooks();

// TODO: Fetch a single book by its id and log its title and year using a template literal
async function fetchSingleBook(bookId){
  try {
    const response = await fetch(`${API_BASE_URL}`);
    const data = await response.json();
    const book = data.books.find(books => books.id === bookId);
    if(!book){
      console.error(`Book not found with id ${bookId}`);
      return;
    }
      console.log(`Title: ${book.title}, Year: ${book.year}`);
    } catch (error) {
    console.error("Error fetching single book:", error);
    }
}
fetchSingleBook(3);

//TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
async function fetchBookWithID(bookId) {
  try {
    const response = await fetch(`${API_BASE_URL}`);
    if (!response.ok){
      throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  const book = data.books.find(books => books.id === bookId);
if(!book){
  throw new Error(`Book with id ${bookId} not found`);
}
console.log(`Title: ${book.title}, Year: ${book.year}`);
} catch (error) {
  console.error(`Error fetching book: ${error.message}`);
}
}

console.log(fetchBookWithID(999));
// TODO: Wrap your requests in try...catch and log a friendly error message
// TODO: Fetch the authors and the members at the same time using Promise.all()
async function fetchAuthorsAndMembers() {
  try{
    const [authorsResponse, membersResponse] = await Promise.all([
    fetch(`${API_BASE_URL}`),
    fetch(`${API_BASE_URL}`),
    ]);
    if(!authorsResponse.ok || !membersResponse.ok){
      throw new Error(`HTTP error! Status: ${authorsResponse.status}, ${membersResponse.status}`);
    }
    const[authorsData, membersData] = await Promise.all([
      authorsResponse.json(),
      membersResponse.json()
    ]);
    const authors = authorsData.authors;
    const members = membersData.members;
    console.log(`Authors: ${authors.length}, Members: ${members.length}`);
    authors.forEach(author => console.log(`Author: ${author.name}, from ${author.country}`));
    members.forEach(member => console.log(`Member: ${member.firstname}, from ${member.lastName}`));
  }catch (error){   
  console.error(`Error fetching authors and members: ${error.message}`);
  }
}
fetchAuthorsAndMembers()



