import React from "react";
import CommentCard from "./CommentCard";
import AddComment from "./AddComment";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { MessageCircle, Users } from "lucide-react";
import { useSelector } from "react-redux";

const COMMENT_DATA = [
  {
    _id: "6945875b13ca91a7d8248a08",
    blog: "6945815a6a2a07eff424e38c",
    user: {
      _id: "694671c0bf529abd42a45835",
      username: "Ajay Sharma",
    },
    content:
      "This is a really insightful blog post! I particularly enjoyed the historical context you provided about Lorem Ipsum. It's fascinating to learn about its origins in classical literature.",
    createdAt: "2025-12-20T09:56:04.525Z",
    updatedAt: "2025-12-20T09:56:04.525Z",
  },
  {
    _id: "6945875b13ca91a7d8248a09",
    blog: "6945815a6a2a07eff424e38c",
    user: {
      _id: "694671c0bf529abd42a45836",
      username: "Sarah Johnson",
    },
    content:
      "Great explanation! I never knew Lorem Ipsum had such a rich history. Thanks for sharing this knowledge.",
    createdAt: "2025-12-20T10:15:04.525Z",
    updatedAt: "2025-12-20T10:16:04.525Z",
  },
  {
    _id: "6945875b13ca91a7d8248a10",
    blog: "6945815a6a2a07eff424e38c",
    user: {
      _id: "694671c0bf529abd42a45837",
      username: "Mike Chen",
    },
    content:
      "As a designer, I use Lorem Ipsum daily but never thought to research its background. This was educational!",
    createdAt: "2025-12-20T11:30:04.525Z",
    updatedAt: "2025-12-20T11:30:04.525Z",
  },
  {
    _id: "6945875b13ca91a7d8248a11",
    blog: "6945815a6a2a07eff424e38c",
    user: {
      _id: "694671c0bf529abd42a45838",
      username: "Emma Wilson",
    },
    content:
      "The connection to Cicero's work is amazing. It shows how ancient literature continues to influence modern design and typography.",
    createdAt: "2025-12-20T12:45:04.525Z",
    updatedAt: "2025-12-20T12:45:04.525Z",
  },
  {
    _id: "6945875b13ca91a7d8248a12",
    blog: "6945815a6a2a07eff424e38c",
    user: {
      _id: "694671c0bf529abd42a45839",
      username: "David Kumar",
    },
    content:
      "Excellent research! This kind of historical context makes technical topics much more engaging. Looking forward to more posts like this.",
    createdAt: "2025-12-20T14:20:04.525Z",
    updatedAt: "2025-12-20T14:20:04.525Z",
  },
];

const CommentContainer = () => {
  const commentCount = COMMENT_DATA.length;
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className="space-y-6">
      {/* Comments Header */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-6 w-6" />
              Comments
            </div>
            <div className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
              <Users className="h-4 w-4" />
              {commentCount} {commentCount === 1 ? "comment" : "comments"}
            </div>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Add Comment Section */}
      {isAuthenticated && <AddComment />}

      {/* Comments List */}
      {commentCount > 0 ? (
        <div className="space-y-4">
          {/* Comments Header with separator */}
          <div className="flex items-center gap-4">
            <Separator className="flex-1" />
            <span className="text-sm text-muted-foreground px-3">
              {commentCount} {commentCount === 1 ? "Comment" : "Comments"}
            </span>
            <Separator className="flex-1" />
          </div>

          {/* Comments */}
          <div className="space-y-4 group">
            {COMMENT_DATA.map((comment, index) => (
              <div key={comment._id}>
                <CommentCard comment={comment} />
                {index < COMMENT_DATA.length - 1 && (
                  <Separator className="my-4 opacity-50" />
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <MessageCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No comments yet</h3>
              <p className="text-muted-foreground">
                Be the first to share your thoughts on this blog post!
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CommentContainer;
