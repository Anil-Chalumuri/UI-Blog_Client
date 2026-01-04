import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-background">
      <Separator />

      <div className="mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
        {/* Left */}
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Bloggly. All rights reserved.
        </p>

        {/* Right */}
        <div className="flex items-center gap-2">
          <Button variant="link" size="sm">
            Privacy
          </Button>
          <Button variant="link" size="sm">
            Terms
          </Button>
          <Button variant="link" size="sm">
            Contact
          </Button>
        </div>
      </div>
    </footer>
  );
}
