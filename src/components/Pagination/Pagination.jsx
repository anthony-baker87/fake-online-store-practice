const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div className="pagination__container">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Prev
      </button>
      {[...Array(totalPages)].map((_, i) => {
        const pageNum = i + 1;
        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={pageNum === currentPage ? "active" : ""}
          >
            {pageNum}
          </button>
        );
      })}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
      <style>{`
        .pagination__container {
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 25px 0 0 0;
        }
        .pagination__container button {
            margin-right: 8px;
        }
        .pagination__container button:last-child {
            margin-right: 0;
        }
        @media (max-width: 768px) {
            .pagination__container {
                margin: 20px 0 0 0;
            }
        }
      `}</style>
    </div>
  );
};

export default Pagination;
