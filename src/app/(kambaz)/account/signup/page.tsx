"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../AccountContext";
import * as client from "../client";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();

  // const signup = () => {
  //   if (!username || !password) return;
  //   setCurrentUser({
  //     _id: crypto.randomUUID(),
  //     username,
  //     password,
  //     firstName: "",
  //     lastName: "",
  //     email: "",
  //     role: "STUDENT",
  //     loginId: "",
  //     section: "",
  //     lastActivity: "",
  //     totalActivity: "",
  //   });
  //   router.push("/account/profile");
  // };
  const signup = async() => {
    if(!username || !password){
      return;
    }
    const current = await client.signup({username, password});
    setCurrentUser(current);
    router.push("/account/profile");
  };


  // const updateProfile = async () =>{
  //   const user = await client.updateUser(profile);
  //   setCurrentUser(user);
  // }
  return (
    <div id="wd-signup-screen" className="max-w-sm">
      <h3 className="mb-3 text-2xl font-semibold">Sign up</h3>
      <input
        id="wd-username"
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        id="wd-password"
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        placeholder="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        type="button"
        onClick={signup}
        id="wd-signup-btn"
        className="mb-2 block w-full rounded bg-blue-600 px-3 py-2 text-center text-white"
      >
        Sign up
      </button>
      <Link href="/account/signin" id="wd-signin-link">
        Sign in
      </Link>
    </div>
  );
}

// import Link from "next/link";
//
// export default function Signup() {
//   return (
//     <div id="wd-signup-screen"
//       className="max-w-sm"
//     >
//       <h3
//       className="mb-3 text-2xl font-semibold"
//       >Sign up</h3>
//       <input
//           placeholder="username"
//           defaultValue="ada"
//           className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"
//         />
//         <input
//           placeholder="password"
//           type="password"
//           defaultValue="123"
//           className="wd-password mb-2 w-full rounded border border-neutral-300 px-3 py-2"
//         />
//         <input
//           placeholder="password"
//           type="password"
//           defaultValue="123"
//           className="wd-password mb-2 w-full rounded border border-neutral-300 px-3 py-2"
//         />
//       <Link
//           id="wd-signin-btn"
//           href="/dashboard"
//           className="mb-2 block w-full rounded bg-blue-600 px-3 py-2 text-center text-white no-underline"
//         >
//           Sign in
//         </Link>
//         <Link id="wd-signup-link" href="/account/signup">
//           Sign up
//         </Link>
//     </div>
//   );
// }
