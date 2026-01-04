import React, { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import {
  Heart,
  MessageCircle,
  MoreHorizontal,
  Reply,
  Flag,
  Edit,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useSelector } from "react-redux";

const CommentCard = ({ comment }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [showReply, setShowReply] = useState(false);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const formatDate = (dateString) => {
    const now = new Date();
    const commentDate = new Date(dateString);
    const diffInHours = Math.floor((now - commentDate) / (1000 * 60 * 60));

    if (diffInHours < 1) return "just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;

    return commentDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year:
        commentDate.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleReply = () => {
    setShowReply(!showReply);
  };

  if (!comment) return null;

  return (
    <Card className="">
      <CardContent className="pt-4">
        <div className="flex gap-3">
          {/* Avatar */}
          <Avatar className="h-10 w-10 mt-1">
            <AvatarFallback>
              {comment.user?.username?.charAt(0)?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>

          {/* Comment Content */}
          <div className="flex-1 space-y-2">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">
                  {comment.user?.username || "Anonymous"}
                </span>
                <Separator orientation="vertical" className="h-3" />
                <span className="text-xs text-muted-foreground">
                  {formatDate(comment.createdAt)}
                </span>
                {comment.createdAt !== comment.updatedAt && (
                  <span className="text-xs text-muted-foreground italic">
                    (edited)
                  </span>
                )}
              </div>

              {/* Actions Menu */}
              {isAuthenticated && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {/* <DropdownMenuItem>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Reply className="h-4 w-4 mr-2" />
                    Reply
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Flag className="h-4 w-4 mr-2" />
                    Report
                  </DropdownMenuItem> */}
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>

            {/* Comment Text */}
            <div className="text-sm leading-relaxed">
              <p>{comment.content}</p>
            </div>

            {/* Action Buttons */}
            {/* <div className="flex items-center gap-4 pt-2">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-muted-foreground hover:text-foreground"
                onClick={handleLike}
              >
                <Heart
                  className={`h-4 w-4 mr-1 ${
                    isLiked ? "fill-red-500 text-red-500" : ""
                  }`}
                />
                <span className="text-xs">Like</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-muted-foreground hover:text-foreground"
                onClick={handleReply}
              >
                <MessageCircle className="h-4 w-4 mr-1" />
                <span className="text-xs">Reply</span>
              </Button>
            </div> */}

            {/* Reply Form (if showing) */}
            {showReply && (
              <div className="mt-3 pl-3 border-l-2 border-muted">
                <div className="flex gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">YU</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <textarea
                      className="w-full p-2 text-sm border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                      rows={2}
                      placeholder={`Reply to ${comment.user?.username}...`}
                    />
                    <div className="flex justify-end gap-2 mt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowReply(false)}
                      >
                        Cancel
                      </Button>
                      <Button size="sm">Reply</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CommentCard;
