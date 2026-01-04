import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLoginNavigation = () => {
    navigate("/auth/login");
  };

  const handleBlogsNavigation = () => {
    navigate("/blogs");
  };

  return (
    <nav className="w-full border-b bg-background">
      <div className="mx-auto flex h-14 items-center justify-between px-4">
        {/* Brand */}
        <div className="text-lg font-semibold">
          <Link to={"/"}>Bloggly</Link>
        </div>

        {/* Right Action */}
        <div className="flex items-center gap-5">
          <Button variant="default" onClick={handleBlogsNavigation}>
            Blogs
          </Button>
          <Button variant="default" onClick={handleLoginNavigation}>
            Login
          </Button>
        </div>
      </div>
    </nav>
  );
}
