import React, { Fragment, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Share2,
  Calendar,
  User,
  Edit,
  PuzzleIcon,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { getStatusBadgeVariant } from "@/src/utils/blogHelper";
import { formatDate } from "@/src/utils/dateHelper";
import CommentContainer from "@/components/comment/CommentContainer";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchArticleByUrlSlug,
  publishArticle,
} from "@/src/features/blog/blogSlice";

const ViewBlog = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { currentArticle, isLoading } = useSelector((state) => state.article);

  const handleEditBlogNavigation = (blogId) => {
    navigate(`/dashboard/blogs/update/${blogId}`);
  };

  const handlePublishBlog = (blogId) => {
    dispatch(publishArticle({ articleId: blogId, slug }));
  };

  const handleShareBlog = (blogId) => {
    const shareData = {
      title: currentArticle.title,
      text: "Check out this currentArticle post!",
      url: "", // You can add the currentArticle URL here
    };

    navigator
      .share(shareData)
      .then(() => console.log("currentArticle shared successfully"))
      .catch((error) => console.log("Error sharing currentArticle:", error));
  };

  function createMarkup() {
    return { __html: currentArticle?.content };
  }

  useEffect(() => {
    if (!slug) return;
    dispatch(fetchArticleByUrlSlug(slug));
  }, [dispatch, slug]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className=" mx-auto p-5">
      {/* Header Navigation */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/dashboard/blogs")}
          className="h-9 px-3"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Blogs
        </Button>

        <div className="flex items-center gap-2 capitalize">
          <Badge variant={getStatusBadgeVariant(currentArticle?.status)}>
            {currentArticle?.status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* currentArticle Header */}
          <div className="space-y-4">
            <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
              {currentArticle?.title}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {currentArticle?.shortDescription}
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    {currentArticle?.user?.username?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium">
                  {currentArticle?.user?.username}
                </span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(currentArticle?.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          {currentArticle?.image && (
            <div className="w-full">
              <img
                src={currentArticle?.image}
                alt={currentArticle?.title}
                className="w-full h-64 lg:h-96 object-cover rounded-lg shadow-sm"
              />
            </div>
          )}

          {/* currentArticle Content */}
          <Card>
            <CardContent className="pt-6">
              <div className="prose prose-gray max-w-none">
                <div className=" text-base overflow-scroll h-[35vh] whitespace-pre">
                  <pre dangerouslySetInnerHTML={createMarkup()}></pre>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          {currentArticle?.tags && currentArticle?.tags.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {currentArticle?.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Comments Section */}
          <CommentContainer />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Author Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">About the Author</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {currentArticle?.user?.username?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">
                      {currentArticle?.user?.username}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Article Author
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Passionate writer and technology enthusiast sharing insights
                  and experiences.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <User className="h-4 w-4 mr-2" />
                  View Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* currentArticle Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                currentArticle Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge
                    variant={getStatusBadgeVariant(currentArticle?.status)}
                    className="text-xs capitalize"
                  >
                    {currentArticle?.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created</span>
                  <span>{formatDate(currentArticle?.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Updated</span>
                  <span>{formatDate(currentArticle?.updatedAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Likes</span>
                  <span>{currentArticle?.likes?.length || 0}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {isAuthenticated && (
                  <Fragment>
                    <Button
                      onClick={() =>
                        handleEditBlogNavigation(currentArticle._id)
                      }
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Article
                    </Button>

                    {currentArticle?.status !== "published" ? (
                      <Button
                        onClick={() => handlePublishBlog(currentArticle._id)}
                        variant="outline"
                        className="w-full justify-start"
                      >
                        <PuzzleIcon className="h-4 w-4 mr-2" />
                        Publish Article
                      </Button>
                    ) : (
                      <Button
                        onClick={() => handlePublishBlog(currentArticle._id)}
                        variant="outline"
                        className="w-full justify-start"
                      >
                        <PuzzleIcon className="h-4 w-4 mr-2" />
                        UnPublish Article
                      </Button>
                    )}
                  </Fragment>
                )}
                <Button
                  onClick={() => handleShareBlog(currentArticle._id)}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Article
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ViewBlog;
