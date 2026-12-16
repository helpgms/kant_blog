import { getMembers } from "@/lib/members";
import Link from "next/link";

export default async function MemberPage() {
  const members = await getMembers();
  return (
    <div>
      <header>
        <h1>멤버 목록</h1>
      </header>
      {members.length === 0 && <p>멤버가 없습니다.</p>}
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            <Link href={`/members/${member.id}`}>
              {member.name} ({member.email})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
