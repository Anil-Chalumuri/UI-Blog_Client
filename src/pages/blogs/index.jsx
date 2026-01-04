import BlogContainer from "@/components/blog/BlogContainer";
import { fetchAllPublicArticles } from "@/src/features/blog/blogSlice";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

const RootBlogLayout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAllPublicArticles({ page: 1, limit: 10 }));
  }, [dispatch]);

  return (
    <div>
      <BlogContainer showCreateButton={true} showPagination={true} />
    </div>
  );
};

export default RootBlogLayout;
