import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {
  const data = useLoaderData();
  const {id} = useParams();
  const bookId= parseInt(id);
  // console.log(data)
  const singleBook = data.find((book) => book.bookId=== bookId);
  // console.log(singleBook)
  const {image,bookName} = singleBook;
  return (
    <div>
      <img className='w-48' src={image} alt="" />
      <h4>{bookName}</h4>
      <button className="btn btn-soft btn-accent">Mar as Read</button>
        <button className="btn btn-soft btn-info">Add To WishList</button>
    </div>
  );
};

export default BookDetails;