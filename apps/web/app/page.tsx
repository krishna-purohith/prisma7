import { prisma } from "@repo/db";

export default async function Home() {
  const users = await prisma.user.findMany();
  if (!users) {
    return <div>Users not found</div>;
  }
  return (
    <div>
      {users.map((u) => (
        <div key={u.id}>
          <div>{u.username}</div>
          <div>{u.name}</div>
          <div>{u.id}</div>
        </div>
      ))}
    </div>
  );
}
