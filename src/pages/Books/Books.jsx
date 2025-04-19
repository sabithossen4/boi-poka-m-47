import React, { Suspense } from 'react';
import Book from '../Book/Book';

const Books = ({data}) => {
  // const [allBooks,setAllBooks] = useState([]);
   
  // useEffect(()=>{
  //   fetch("booksData.json")
  //   .then(res=>res.json())
  //   .then(data=>console.log(data));
  // },[])
  // const bookPromise = fetch("booksData.json").then(res=>res.json());


  return (
    <div>
      <h1 className='text-center text-3xl p-6'>Hello ami Books</h1>
      <div className='grid grid-cols-3 gap-5'>
      <Suspense fallback={<span>Loading....</span>}>
          
          {
            data.map((singleBook) =><Book key={singleBook.bookId} singleBook={singleBook}></Book>)
          }
      </Suspense>
      </div>
    </div>
  );
};

export default Books;