"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaPencilAlt, FaTrash } from "react-icons/fa";
import * as client from "../../(kambaz)/account/client";
import type { User } from "../../(kambaz)/account/users/page";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const fetchUsers = async () => {
    setUsers((await client.findAllUsers()) as User[]);
  };
  useEffect(() => {
    void fetchUsers();
  }, []);

  const filterUsersByRole = async (next: string) => {
    setRole(next);
    setName("");
    if (next) setUsers((await client.findUsersByRole(next)) as User[]);
    else await fetchUsers();
  };

  const filterUsersByName = async (next: string) => {
    setName(next);
    setRole("");
    if (next) setUsers((await client.findUsersByPartialName(next)) as User[]);
    else await fetchUsers();
  };

  const createUser = async () => {
    const user = (await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      email: "new@example.com",
      role: "STUDENT",
    })) as User;
    setUsers([...users, user]);
  };

  const startEdit = (user: User) => {
    setEditingId(user._id);
    setEditName(`${user.firstName} ${user.lastName}`.trim());
  };

  const saveName = async (user: User) => {
    const [firstName, ...rest] = editName.trim().split(" ");
    if (!firstName) return;
    const updated = { ...user, firstName, lastName: rest.join(" ") };
    await client.updateUser(updated);
    setUsers(users.map((u) => (u._id === user._id ? updated : u)));
    setEditingId(null);
  };

  const deleteUser = async (userId: string) => {
    await client.deleteUser(userId);
    setUsers(users.filter((u) => u._id !== userId));
  };

  return (
    <div id="wd-lab6-users" className="p-4">
      <h2 className="mb-6 text-3xl font-semibold">Users</h2>
      <div className="mb-4 flex gap-3">
        <button
          type="button"
          onClick={() => void createUser()}
          className="wd-add-user rounded border-2 border-neutral-500 bg-red-600 px-4 py-3 text-lg text-white"
        >
          + Users
        </button>
        <input
          value={name}
          onChange={(e) => void filterUsersByName(e.target.value)}
          placeholder="Search people"
          className="wd-filter-by-name w-72 rounded border border-neutral-300 px-4 py-3 text-lg"
        />
        <select
          value={role}
          onChange={(e) => void filterUsersByRole(e.target.value)}
          className="wd-select-role w-56 rounded border border-neutral-300 px-4 py-3 text-lg"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>

      <table className="w-full text-left text-lg">
        <thead>
          <tr className="border-b border-neutral-400">
            <th className="p-4">Name</th>
            <th className="p-4">Role</th>
            <th className="p-4">Email</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="p-3">
                {editingId === user._id ? (
                  <input
                    value={editName}
                    autoFocus
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") void saveName(user);
                      if (e.key === "Escape") setEditingId(null);
                    }}
                    className="wd-edit-name rounded border border-neutral-500 px-2 py-1"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => startEdit(user)}
                    className="rounded border border-neutral-500 bg-neutral-100 px-2 py-1 text-blue-700 underline"
                  >
                    {user.firstName} {user.lastName}
                  </button>
                )}
              </td>
              <td className="p-4">{user.role}</td>
              <td className="p-4">{user.email}</td>
              <td className="p-4">
                <div className="flex gap-4 text-xl">
                  {editingId === user._id ? (
                    <FaCheck
                      title="Save"
                      onClick={() => void saveName(user)}
                      className="wd-save-user cursor-pointer text-green-600"
                    />
                  ) : (
                    <FaPencilAlt
                      title="Edit name"
                      onClick={() => startEdit(user)}
                      className="wd-edit-user cursor-pointer text-blue-600"
                    />
                  )}
                  <FaTrash
                    title="Delete user"
                    onClick={() => void deleteUser(user._id)}
                    className="wd-delete-user cursor-pointer text-red-600"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
