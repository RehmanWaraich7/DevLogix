import Link from "next/link";
import { Code2, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Code2 className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold gradient-text">DevLogix</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              I share practical, no-fluff guides on React, Next.js, and
              full‑stack craft — focused on speed, accessibility, and shipping
              well.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-primary"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-muted-foreground hover:text-primary"
                >
                  Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground hover:text-primary"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/blog?category=react"
                  className="text-muted-foreground hover:text-primary"
                >
                  React
                </Link>
              </li>
              <li>
                <Link
                  href="/blog?category=nextjs"
                  className="text-muted-foreground hover:text-primary"
                >
                  Next.js
                </Link>
              </li>
              <li>
                <Link
                  href="/blog?category=typescript"
                  className="text-muted-foreground hover:text-primary"
                >
                  TypeScript
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <Link
                href="https://github.com/RehmanWaraich07"
                className="text-muted-foreground hover:text-primary"
                target="_blank"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="https://x.com/misbahwaraich"
                className="text-muted-foreground hover:text-primary"
                target="_blank"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/m-rehman-waraich-06484935b/"
                className="text-muted-foreground hover:text-primary"
                target="_blank"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} DevLogix. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
