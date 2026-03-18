"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronRight, FiHome } from "react-icons/fi";

const Breadcrumbs = () => {
  const pathname = usePathname();

  // 1. If we are on the Home page ("/"), don't show breadcrumbs
  if (pathname === "/") return null;

  // 2. Break the URL into segments (e.g., "/profile" -> ["profile"])
  const pathSegments = pathname.split("/").filter((segment) => segment !== "");

  return (
    <nav aria-label="Breadcrumb" className="flex mb-6 mt-2">
      <ol className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
        
        {/* Always show Home as the first item */}
        <li className="flex items-center">
          <Link 
            href="/" 
            className="hover:text-indigo-600 transition-colors flex items-center gap-1.5"
          >
            <FiHome size={16} />
            <span>Home</span>
          </Link>
        </li>

        {pathSegments.map((segment, index) => {
          // Generate the URL for this specific breadcrumb
          const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
          const isLast = index === pathSegments.length - 1;
          
          // Format text (e.g., "user-profile" -> "User profile")
          const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");

          return (
            <li key={href} className="flex items-center space-x-2">
              <FiChevronRight className="text-gray-400" size={14} />
              
              {isLast ? (
                // Current page is highlighted and not clickable
                <span className="text-indigo-600 font-semibold" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link 
                  href={href} 
                  className="hover:text-indigo-600 transition-colors"
                >
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;