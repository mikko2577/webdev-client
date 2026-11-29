"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccountContext, type User } from "../AccountContext";
import * as client from "../client";

export default function Profile() {
  const [profile, setProfile] = useState<User | null>(null);
  const { currentUser, setCurrentUser } = useAccountContext();
  const router = useRouter();
  
  const signout = () => {
    setCurrentUser(null);
    router.push("/account/signin");
  };

  const updateProfile = async () =>{
    if (!profile) return;
    const user = await client.updateUser(profile);
    setCurrentUser(user);
  }

  useEffect(() => {
    if (!currentUser) {
      router.push("/account/signin");
      return;
    }
      setProfile(currentUser);
    }, [currentUser, router]);

  if (!profile) return null;
  return (
    <div id="wd-profile-screen" className="max-w-sm border border-gray-300 px-2">
      <h3 className="mb-3 text-2xl font-semibold">Profile</h3>
      <input
        id="wd-username"
        placeholder="username"
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        value={profile.username}
        onChange={(e) => setProfile({ ...profile, username: e.target.value })}
      />
      <input
        id="wd-password"
        placeholder="password"
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        type="password"
        value={profile.password || ""}
        onChange={(e) => setProfile({ ...profile, password: e.target.value })}
      />
      <input
        id="wd-firstname"
        placeholder="First Name"
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        value={profile.firstName || ""}
        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
      />
      <input
        id="wd-lastname"
        placeholder="Last Name"
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        value={profile.lastName}
        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
      />
      <input
        id="wd-email"
        placeholder="email"
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        type="email"
        value={profile.email}
        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
      />
      <select
        id="wd-role"
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        value={profile.role}
        onChange={(e) => setProfile({ ...profile, role: e.target.value })}
      >
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
        <option value="FACULTY">Faculty</option>
        <option value="STUDENT">Student</option>
      </select>
      <button
        type="button"
        onClick={signout}
        id="wd-signout-btn"
        className="mb-2 block w-full rounded bg-red-600 px-3 py-2 text-center text-white"
      >
        Sign out
      </button>
    </div>
  );
}

// import Link from "next/link";

// export default function Profile() {
//   return (
//     <div id="wd-profile-screen" 
//       className="max-w-sm border border-gray-300 px-2" >
//       <h3 className="mb-3 text-2xl font-semibold">Profile</h3>
//       <input
//         defaultValue="alice"
//         placeholder="username"
//         className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"
          
//       />
//       <br />
//       <input
//         defaultValue="123"
//         placeholder="password"
//         type="password"
//         className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"
//       />
//       <br />
//       <input defaultValue="Alice" placeholder="First Name" id="wd-firstname" 
//       className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"
//       />
//       <br />
//       <input
//         defaultValue="Wonderland"
//         placeholder="Last Name"
//         id="wd-lastname"
//         className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"
//       />
//       <br />
//       <input defaultValue="2000-01-01" type="date" id="wd-dob" 
//       className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"
//       />
//       <br />
//       <input defaultValue="alice@wonderland" type="email" id="wd-email" 
//       className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"
//       />
//       <br />
//       <select defaultValue="FACULTY" id="wd-role"
//       className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"
//       >
//         <option value="USER">User</option>
//         <option value="ADMIN">Admin</option>
//         <option value="FACULTY">Faculty</option>
//         <option value="STUDENT">Student</option>
//       </select>
//       <br />
//       <Link href="/account/signin"
//       className="mb-2 block w-full rounded bg-red-600 px-3 py-2 text-center text-white no-underline"
//       >Sign out</Link>
//     </div>
//   );
// }