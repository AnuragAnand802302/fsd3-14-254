// function must return single element.
function Hello(args) {
  
  return(
    <>
    <img src={args.imageurl} alt={args.name} style={{height:"100px", width: "75px", textAlign:"center"}}/>
    <h2>{args.name}</h2>
    <h3>${args.price}</h3>
    <h4>Name of Author: {args.author}</h4>
    <h4>Rating {args.Rating}</h4>
    </>
  );
}

export default function App() {
  const books = [
  {
    "name": "The Alchemist",
    "author": "Paulo Coelho",
    "price": 299,
    "rating": 4.5,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg"
  },
  {
    "name": "Atomic Habits",
    "author": "James Clear",
    "price": 450,
    "rating": 4.8,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
  },
  {
    "name": "The Psychology of Money",
    "author": "Morgan Housel",
    "price": 350,
    "rating": 4.7,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg"
  },
  {
    "name": "Rich Dad Poor Dad",
    "author": "Robert T. Kiyosaki",
    "price": 399,
    "rating": 4.6,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
  },
  {
    "name": "Ikigai",
    "author": "Hector Garcia and Francesc Miralles",
    "price": 250,
    "rating": 4.3,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg"
  },
  {
    "name": "Deep Work",
    "author": "Cal Newport",
    "price": 399,
    "rating": 4.5,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg"
  },
  {
    "name": "The 5 AM Club",
    "author": "Robin Sharma",
    "price": 320,
    "rating": 4.2,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9781443456623-L.jpg"
  },
  {
    "name": "Think and Grow Rich",
    "author": "Napoleon Hill",
    "price": 275,
    "rating": 4.4,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg"
  },
  {
    "name": "Harry Potter and the Philosopher's Stone",
    "author": "J.K. Rowling",
    "price": 499,
    "rating": 4.9,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg"
  },
  {
    "name": "The Lord of the Rings",
    "author": "J.R.R. Tolkien",
    "price": 599,
    "rating": 4.8,
    "imageurl": "https://covers.openlibrary.org/b/isbn/9780544003415-L.jpg"
  }
]
  return (
    <>
        <h1>Hello! World.</h1>
        <h1>Book Name</h1>
        <h1>Book Price</h1>
        <h1>Book Author</h1>
        <Hello name="My Book" price="Not for sale! my book!!!" author="Anonymous"/>
        <Hello name="Science For class 10th" price="$ 50" author="Known to everyone"/>
        <Hello {...books[0]}/>
        {
          books.map((item)=><Hello {...item}/>)
        }
    </>
  );
}

