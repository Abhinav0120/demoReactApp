// import React, { useEffect, useState } from 'react';
// import ReactDOM from 'react-dom';
import ReactPaginate from 'react-paginate';
import TableComp from '../table/TableComp';


export default function PaginatedItems({ pageCount, currentItems, toggle, handleDelete, handlePageClick,isproduct }) {
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  

  return (
    <>
      {/* <Items currentItems={currentItems} /> */}

      <TableComp data={currentItems} isproduct={isproduct} toggle={toggle} handleDelete={handleDelete}/>
      <div className='d-flex w-100 justify-content-center nav'>
          <ReactPaginate
            breakLabel="..."
            nextLabel="next >"
            onPageChange={handlePageClick}
            pageRangeDisplayed={3}
            pageCount={pageCount}
            previousLabel="< previous"
            renderOnZeroPageCount={null}

            containerClassName={'pagination'} /* as this work same as bootstrap class */
            subContainerClassName={'pages pagination'} /* as this work same as bootstrap class */
            activeClassName={'active'}

            breakClassName={'page-item'}
            breakLinkClassName={'page-link'}
            pageClassName={'page-item'}
            pageLinkClassName={'page-link'}
            previousClassName={'page-item'}
            previousLinkClassName={'page-link d-block'}
            nextClassName={'page-item'}
            nextLinkClassName={'page-link d-block'}
          />
      </div>
      
    </>
  );
}
