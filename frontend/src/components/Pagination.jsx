export default function Pagination({ meta, onPageChange }) {
    if (!meta) return null;
    const { page, totalPage, hasPrevPage, hasNextPage } = meta;

    const goPrev = () => {
        if (hasPrevPage) onPageChange(page - 1);
    }

    const goNext = () => {
        if (hasNextPage) onPageChange(page + 1);
    }

    return (
        <div className="d-flex justify-content-center align-items-center mt-4 pt-3">
            <nav aria-label="Task pagination">
                <ul className="pagination mb-0">
                    <li className={`page-item ${!hasPrevPage ? 'disabled' : ''}`}>
                        <button 
                            className="page-link" 
                            onClick={goPrev} 
                            disabled={!hasPrevPage}
                            aria-label="Previous"
                        >
                            <i className="bi bi-chevron-left"></i>
                        </button>
                    </li>
                    <li className="page-item active">
                        <span className="page-link">
                            Page {page} of {totalPage}
                        </span>
                    </li>
                    <li className={`page-item ${!hasNextPage ? 'disabled' : ''}`}>
                        <button 
                            className="page-link" 
                            onClick={goNext} 
                            disabled={!hasNextPage}
                            aria-label="Next"
                        >
                            <i className="bi bi-chevron-right"></i>
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    );
}