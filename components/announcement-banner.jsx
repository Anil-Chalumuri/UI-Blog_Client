import React from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import {
  Bell,
  Star,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

const AnnouncementBanner = () => {
  return (
    <Card className="p-5 relative overflow-hidden border-0">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-small-black/[0.02] bg-[size:20px_20px]" />

      <CardContent className="relative p-6 md:p-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left space-y-4">
            {/* Badge */}
            <div className="flex justify-center lg:justify-start">
              <Badge variant="secondary" className="gap-1 px-3 py-1">
                <Sparkles className="h-3 w-3" />
                New Feature
              </Badge>
            </div>

            {/* Main Content */}
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Join Our Growing Community
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl">
                Connect with like-minded writers, share your stories, and
                discover amazing content. Start your blogging journey today with
                our powerful platform.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-2">
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">10K+</span>
                <span className="text-muted-foreground">Writers</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-2 text-sm">
                <Star className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">50K+</span>
                <span className="text-muted-foreground">Stories</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Growing</span>
                <span className="text-muted-foreground">Daily</span>
              </div>
            </div>
          </div>

          {/* Right Content - CTA */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:flex-col">
            <Button size="lg" className="group px-6 py-3">
              <Bell className="h-4 w-4 mr-2" />
              Get Started Free
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="px-6 py-3">
              Learn More
            </Button>
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-8 pt-6 border-t border-border/50">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4" />
              <span>Limited time: Free premium features for new users</span>
            </div>
            <Button variant="link" className="h-auto p-0 text-sm">
              View Details →
            </Button>
          </div>
        </div>
      </CardContent>

      {/* Decorative Elements */}
      <div className="absolute top-4 right-4 opacity-10">
        <div className="w-32 h-32 rounded-full bg-primary/20" />
      </div>
      <div className="absolute bottom-4 left-4 opacity-10">
        <div className="w-20 h-20 rounded-full bg-primary/30" />
      </div>
    </Card>
  );
};

export default AnnouncementBanner;
