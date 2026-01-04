import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export function AppPagination({ totalPages, currentPage, onPageChange }) {
  const previousButtonClick = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const nextButtonClick = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageChange = (page) => {
    if (page !== currentPage && page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <Pagination>
      <PaginationContent>
        {/* Previous Button */}
        <PaginationItem
          onClick={previousButtonClick}
          className={
            currentPage === 1
              ? "pointer-events-none opacity-50 cursor-not-allowed"
              : ""
          }
        >
          <PaginationPrevious href="#" />
        </PaginationItem>

        {totalPages > 1 &&
          Array.from({ length: totalPages }).map((_, index) => {
            return (
              <PaginationItem
                key={index}
                onClick={() => handlePageChange(index + 1)}
              >
                <PaginationLink isActive={currentPage === index + 1}>
                  {index + 1}
                </PaginationLink>
              </PaginationItem>
            );
          })}

        {/* Next Button */}
        <PaginationItem
          onClick={nextButtonClick}
          className={
            currentPage === totalPages
              ? "pointer-events-none opacity-50 cursor-not-allowed"
              : ""
          }
        >
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
