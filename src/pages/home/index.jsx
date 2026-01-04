import AnnouncementBanner from "@/components/announcement-banner";
import BlogContainer from "@/components/blog/BlogContainer";
import React from "react";

const HomePage = () => {
  return (
    <div>
      {/* Main Accouncement Banner */}
      <AnnouncementBanner />
      <BlogContainer showViewAllButton={true} />
    </div>
  );
};

export default HomePage;
