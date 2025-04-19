import React, { use } from 'react';
import { Link } from 'react-router';

const Book = ({singleBook}) => {
  // const data = use(bookPromise);
  // console.log(singleBook);
  const {bookName,author,bookId,image,rating,category,tags,yearOfPublishing,publisher} = singleBook;
  
  return (
    <Link to={`/bookdetails/${bookId}`}>
    <div>
      <div className="card bg-base-100 w-96 shadow-sm border">
  <figure>
    <img className='h-[166px]'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
      <div className='flex justify-around'>
      {
        tags.map((tag) => <button >{tag} </button>)
      }
      </div>
    <h2 className="card-title">
      {bookName}
      <div className="badge badge-secondary">{yearOfPublishing}</div>
    </h2>
    <p>{author}</p>
    <h1>Book by : {publisher}</h1>
    <div className="border-t-1 border-dashed"></div>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{category}</div>
      <div className="badge badge-outline">{rating}</div>
    </div>
  </div>
</div>
    </div>
    </Link>
  );
};

export default Book;