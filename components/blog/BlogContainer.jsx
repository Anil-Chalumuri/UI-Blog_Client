import React, { useCallback, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import BlogCard from "./BlogCard";
import { Button } from "../ui/button";
import { ChevronRight, Plus } from "lucide-react";
import { AppPagination } from "../ui/app-pagination";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import AppEmpty from "../ui/app-empty";
import {
  fetchAllPublicArticles,
  setFilters,
} from "@/src/features/blog/blogSlice";
import debounce from "lodash.debounce";

const BlogContainer = ({
  showViewAllButton = false,
  showPagination = false,
  showCreateButton = false,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Searching and Filtering States
  const [searchInput, setSearchInput] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedSortOrder, setSelectedSortOrder] = useState("desc");

  const { articles, isLoading, pagination, filters } = useSelector(
    (state) => state.article
  );

  const handleFilterChange = (newFilters) => {
    const updatedFilters = { ...filters, ...newFilters };
    dispatch(setFilters(updatedFilters));
    dispatch(
      fetchAllPublicArticles({
        ...updatedFilters,
        page: 1,
        limit: pagination.limit,
      })
    );
  };

  const debounceSearch = useCallback(() => {
    let timeout;
    return (searchTerm) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        handleFilterChange({ search: searchTerm });
      }, 500);
    };
  }, []);

  const handleNewBlogNavigation = () => {
    navigate("/dashboard/blogs/create");
  };

  const handleBlogPageNavigation = () => {
    navigate("/blogs");
  };

  const handlePageChange = (page) => {
    dispatch(fetchAllPublicArticles({ page, limit: pagination.limit }));
  };

  const handleSearchChange = (value) => {
    setSearchInput(value);
    debounceSearch()(value);
  };

  const handleStatusChange = (value) => {
    setSelectedStatus(value);
    handleFilterChange({ status: value });
  };

  const handleSortOrderChange = (value) => {
    setSelectedSortOrder(value);
    handleFilterChange({ sortOrder: value });
  };

  const showPaginationAction =
    showPagination && articles.length > 0 && pagination.totalPages > 1;

  return (
    <div className="p-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:justify-between mb-6">
        <div className="w-full sm:w-auto">
          <Input
            type="text"
            placeholder="Search Blogs..."
            className="w-full sm:w-80"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          {/* Status Filter */}
          <Select value={selectedStatus} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="all">All</SelectItem>
            </SelectContent>
          </Select>
          {/* Sorting Dropdown */}
          <Select
            value={selectedSortOrder}
            onValueChange={handleSortOrderChange}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort Blogs" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">Newest First</SelectItem>
              <SelectItem value="asc">Oldest First</SelectItem>
            </SelectContent>
          </Select>
          {showCreateButton && (
            <Button onClick={handleNewBlogNavigation}>
              <Plus className="mr-2 h-4 w-4" />
              Add New Blog
            </Button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-48">
          <Spinner />
        </div>
      ) : null}

      {/* Display Blog Cards */}
      {articles.length === 0 ? (
        <AppEmpty
          title="No Articles Present"
          description="No articles found. Create your first blog article now!"
          buttonText="Create New Blog"
          onAddClick={handleNewBlogNavigation}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {articles?.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}

      <div className="flex justify-center mt-8">
        {showViewAllButton && (
          <Button
            onClick={handleBlogPageNavigation}
            variant="outline"
            className="w-fit"
          >
            View All Blogs
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        )}
        {showPaginationAction && (
          <AppPagination
            totalPages={pagination.totalPages}
            currentPage={pagination.currentPage}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};

export default BlogContainer;
