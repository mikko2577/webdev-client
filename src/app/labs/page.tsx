import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">Lab 4: Client State</Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5: Back End</Link>
        </li>
        <li>
          <Link href="/labs/lab6">Lab 6: MongoDB</Link>
        </li>
      </ul>
      <h2>Kambaz</h2>
      <ul>
        <li><Link href="/">Kambaz Home</Link></li>
        <li><Link href="/dashboard">Dashboard</Link></li>
        <li><Link href="/account/signin">Sign in</Link></li>
        <li><Link href="/account/signup">Sign up</Link></li>
        <li><Link href="/account/profile">Profile</Link></li>
      </ul>
    </div>
  );
}