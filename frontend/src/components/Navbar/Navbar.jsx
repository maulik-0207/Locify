import { Button } from "../ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../theme-provider";
import { UserContext } from "@/context/UserContext";
import { useContext } from "react";
import { Link } from "react-router";
import Search from "./Search";
import Location from "./Location";
import UserMenu from "./UserMenu";
import { baseURL } from "@/utils/api";

const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  const { user } = useContext(UserContext);

  return (
    <header className="border-b">
      {/* Mobile/Small Layout: Two Rows for screens below md */}
      <div className="md:hidden flex flex-col">
        {/* Upper Part: Logo and Location */}
        <div className="flex justify-between items-center px-4 py-3">
          <Link to="/" className="flex items-center">
            <img
              src={`${baseURL}/static/images/logo.png`}
              alt="Locify Logo"
              className="dark:hidden h-8"
            />
            <img
              src={`${baseURL}/static/images/logo.jpg`}
              alt="Locify Logo"
              className="hidden dark:block h-8"
            />
          </Link>
          <div className="w-1/2">
            <Location />
          </div>
        </div>
        {/* Lower Part: Search and User Menu */}
        <div className="flex justify-between items-center px-4 py-3 border-t">
          <div className="w-3/4">
            <Search />
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="cursor-pointer"
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
            <UserMenu />
          </div>
        </div>
      </div>

      {/* Desktop Layout: Single Row for screens md and above */}
      <div className="hidden md:flex justify-evenly items-center h-22 px-5 py-3">
        {/* Left Section: Logo & Location */}
        <div className="flex justify-between w-[40%] items-center">
          <div className="w-[55%]">
            <Link to="/">
              <img
                src={`${baseURL}/static/images/logo.png`}
                alt="Locify Logo"
                className="dark:hidden h-auto max-w-full"
              />
              <img
                src={`${baseURL}/static/images/logo.jpg`}
                alt="Locify Logo"
                className="hidden dark:block h-auto max-w-full"
              />
            </Link>
          </div>
          <div className="w-[40%]">
            <Location />
          </div>
        </div>
        {/* Center Section: Search Bar */}
        <div className="flex-1 mx-4">
          <Search />
        </div>
        {/* Right Section: Dark/Light Toggle & User Menu */}
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            className="cursor-pointer"
            size="icon"
            onClick={toggleTheme}
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
          <UserMenu />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
