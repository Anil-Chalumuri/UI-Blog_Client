import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Upload, Save, FileText, ArrowLeft } from "lucide-react";
import React, { Fragment, useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createNewArticle } from "@/src/features/blog/blogSlice";
import { Spinner } from "@/components/ui/spinner";

const CreateBlog = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [blogTitle, setBlogTitle] = useState("");
  const [blogDescription, setBlogDescription] = useState("");
  const [blogTags, setBlogTags] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogImage, setBlogImage] = useState(null);

  const { isLoadingWhileAdding } = useSelector((state) => state.article);

  const localImageUrl = blogImage ? URL.createObjectURL(blogImage) : null;

  const handleSaveDraft = () => {
    dispatch(
      createNewArticle({
        title: blogTitle,
        description: blogDescription,
        tags: blogTags.split(",").map((tag) => tag.trim()),
        content: blogContent,
        image: blogImage,
      })
    );

    // TODO: Once blog is saved in draft mode, reset all fields
  };

  return (
    <div className="mx-auto p-5">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/dashboard/blogs")}
            className="h-9 px-3"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <FileText className="h-6 w-6" />
              Create New Blog
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Share your thoughts and ideas with the world
            </p>
          </div>
        </div>
        <Badge variant="secondary" className="h-fit">
          Draft
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-medium">
                  Blog Title
                </Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Enter an engaging title for your blog post..."
                  className="text-base"
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium">
                  Short Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="Write a compelling short description that summarizes your blog post..."
                  rows={4}
                  className="resize-none"
                  value={blogDescription}
                  onChange={(e) => setBlogDescription(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags" className="text-sm font-medium">
                  Tags
                </Label>
                <Input
                  id="tags"
                  type="text"
                  placeholder="technology, programming, web-development (comma separated)"
                  className="text-base"
                  value={blogTags}
                  onChange={(e) => setBlogTags(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Add relevant tags to help readers discover your content
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Content Editor Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Content</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Blog Content</Label>
                <div className="border rounded-lg overflow-hidden">
                  <ReactQuill
                    theme="snow"
                    value={blogContent}
                    onChange={setBlogContent}
                    placeholder="Start writing your blog content here..."
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Use the toolbar above to format your content with headings,
                  links, images, and more
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Featured Image Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Featured Image</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {blogImage ? (
                  <div>
                    <img src={localImageUrl} alt="Featured" className="w-1/2" />
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-muted-foreground/50 transition-colors">
                    <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <Label
                      htmlFor="featured-image"
                      className="text-sm font-medium cursor-pointer"
                    >
                      Upload Featured Image
                    </Label>
                    <Input
                      id="featured-image"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => setBlogImage(e.target.files[0])}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      PNG, JPG up to 5MB
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Publishing Options */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Publishing Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Button
                  onClick={handleSaveDraft}
                  variant="outline"
                  className="w-full justify-start"
                  disabled={isLoadingWhileAdding}
                >
                  {isLoadingWhileAdding ? (
                    <Spinner />
                  ) : (
                    <Fragment>
                      <Save className="h-4 w-4 mr-2" />
                      Save as Draft
                    </Fragment>
                  )}
                </Button>

                <Separator />

                {/* 
                
                // TODO: Hide Publish If you are creating a draft only feature
                // TODO: Only Enable Publish Button when blog is saved as draft and you are getting draft status from backend
                
                */}
                <Button className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  Publish Blog
                </Button>
              </div>

              <div className="pt-2">
                <p className="text-xs text-muted-foreground">
                  Once published, your blog will be visible to all readers.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Tips Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Writing Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Use clear, descriptive headings</p>
                <p>• Add images to break up text</p>
                <p>• Keep paragraphs short and readable</p>
                <p>• Use bullet points for lists</p>
                <p>• Proofread before publishing</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreateBlog;
