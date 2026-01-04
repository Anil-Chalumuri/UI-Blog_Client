import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

import React from "react";
import { Button } from "./button";
import { Plus } from "lucide-react";
import { useSelector } from "react-redux";

const AppEmpty = ({
  title = "No data",
  description = "No data found",
  buttonText = "Add data",
  icon: Icon = Plus,
  onAddClick,
  showButton = false,
}) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const finalDescription = description
    ? isAuthenticated
      ? description
      : "Please log in to view this content."
    : "";
  return (
    <Empty>
      <EmptyHeader>
        {isAuthenticated && (
          <EmptyMedia variant="icon">
            <Icon className="h-12 w-12" />
          </EmptyMedia>
        )}
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{finalDescription}</EmptyDescription>
      </EmptyHeader>
      {showButton && onAddClick && isAuthenticated && (
        <EmptyContent>
          <Button onClick={onAddClick}>
            <Plus className="h-4 w-4 mr-2" />
            {buttonText}
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
};

export default AppEmpty;
