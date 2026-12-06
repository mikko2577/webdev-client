//table of content
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/labs", id: "wd-home-link", label: "Home", match: (p: string) => p === "/labs" },
  { href: "/labs/lab1", id: "wd-lab1-link", label: "Lab 1", match: (p: string) => p.endsWith("/lab1") || p.includes("/lab1/") },
  { href: "/labs/lab2", id: "wd-lab2-link", label: "Lab 2", match: (p: string) => p.includes("/lab2") },
  { href: "/labs/lab3", id: "wd-lab3-link", label: "Lab 3", match: (p: string) => p.includes("/lab3") },
  { href: "/labs/lab4", id: "wd-lab4-link", label: "Lab 4", match: (p: string) => p.includes("/lab4") },
  { href: "/labs/lab5", id: "wd-lab5-link", label: "Lab 5", match: (p: string) => p.includes("/lab5") },
  { href: "/labs/lab6", id: "wd-lab6-link", label: "Lab 6", match: (p: string) => p.includes("/lab6") },
  { href: "/", id: "wd-kambaz-link", label: "Kambaz", match: () => false },
  { href: "https://kambaz.dev/book/ch3", id: "wd-book-ch3-link", label: "Book Ch3", match: () => false },
  { href: "https://github.com/mikko2577/webdev-client/tree/a6",id:"wd-github",label:"Github", match: () => false},
  { href: "https://github.com/mikko2577/kambazserver/tree/a6", id: "wd-server-github", label: "Node Server GitHub", match: () => false },
  { href: process.env.NEXT_PUBLIC_HTTP_SERVER ?? "", id: "wd-server-render", label: "Node Server", match: () => false }
] as const;
      
const activeStyle = {
  backgroundColor: "blue",
  color: "white",
  borderRadius: "4px",
  padding: "2px 8px",
  textDecoration: "none",
};

export default function TOC() {
  // return (
  //   <ul>
  //     <li>
  //       <Link href="/labs" id="wd-home-link">
  //         Home
  //       </Link>
  //     </li>
  //     {/* ... lab links ... */}
  //     <li>
  //       <Link href="/labs/lab1" id="wd-toc-book-link">
  //         Chapter 1
  //       </Link>
  //     </li>
  //     <li>
  //       <Link href="/labs/lab2" id="wd-toc-lab2-link">
  //         Chapter 2
  //       </Link>
  //     </li>
  //     <li>
  //       <Link href="/" id="wd-kambaz-link">
  //         Kambaz
  //       </Link>
  //     </li>
  //     <li>
  //       <Link href="https://github.com/mikko2577/webdev-client/tree/a2" id="wd-your-link">
  //         Github
  //       </Link>
  //     </li>
  //   </ul>
  // );

  const pathname = usePathname() ?? "";
  return (
    <ul>
      {LINKS.map((link) => {
        const active = link.match(pathname);
        return (
          <li key={link.id}>
            <Link
              href={link.href}
              id={link.id}
              style={active ? activeStyle : undefined}
              aria-current={active ? "page" : undefined}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

}
