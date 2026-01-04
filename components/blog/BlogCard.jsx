import React, { Fragment } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share2, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
import { formatDate } from "@/src/utils/dateHelper";
import { getStatusBadgeVariant } from "@/src/utils/blogHelper";
import { useDispatch, useSelector } from "react-redux";
import { deleteArticle } from "@/src/features/blog/blogSlice";

const BlogCard = ({ blog }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { isLoadingWhileDeleting } = useSelector((state) => state.article);

  if (!blog) return null;

  const handleEditBlogNavigation = (blogId) => {
    navigate(`/dashboard/blogs/update/${blogId}`);
  };

  const handleViewBlogNavigation = (slug) => {
    navigate(`/dashboard/blogs/${slug}`);
  };

  const handleLikeBlog = () => {
    if (!isAuthenticated) {
      alert("Please log in to like the blog.");
      return;
    }
  };

  const handleDeleteBlog = (blogId) => {
    dispatch(deleteArticle(blogId));
  };

  return (
    <Card className="group hover:shadow-md transition-shadow duration-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge
                className={"capitalize"}
                variant={getStatusBadgeVariant(blog.status)}
              >
                {blog.status}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {formatDate(blog.createdAt)}
              </span>
            </div>
            <CardTitle className="text-lg line-clamp-2 leading-tight mb-2">
              {blog.title}
            </CardTitle>
            <CardDescription className="line-clamp-3">
              {blog.shortDescription}
            </CardDescription>
          </div>

          <CardAction>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => handleViewBlogNavigation(blog.slug)}
                >
                  View
                </DropdownMenuItem>
                {isAuthenticated && (
                  <Fragment>
                    <DropdownMenuItem
                      onClick={() => handleEditBlogNavigation(blog._id)}
                    >
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDeleteBlog(blog._id)}
                      className="text-destructive"
                      disabled={isLoadingWhileDeleting}
                    >
                      {isLoadingWhileDeleting ? "Deleting..." : "Delete"}
                    </DropdownMenuItem>
                  </Fragment>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </CardAction>
        </div>
      </CardHeader>

      {blog.image && (
        <CardContent>
          <div className="aspect-video w-full overflow-hidden rounded-lg">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>
        </CardContent>
      )}

      <CardFooter className="flex items-center justify-between pt-4">
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarFallback className="text-xs">
              {blog.user?.username?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">
            {blog.user?.username || "Anonymous"}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-2"
            onClick={handleLikeBlog}
          >
            <Heart className="h-4 w-4 mr-1" />
            <span className="text-xs">{blog.likes?.length || 0}</span>
          </Button>
          {isAuthenticated && (
            <Fragment>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <MessageCircle className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Share2 className="h-4 w-4" />
              </Button>
            </Fragment>
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

export default BlogCard;
