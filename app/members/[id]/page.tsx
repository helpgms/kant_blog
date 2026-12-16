import DeleteMemberForm from "@/components/DeleteMemberForm";
import { getMember } from "@/lib/members";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값

  const member = await getMember(Number(id));
  if (!member) notFound();

  return (
    <div>
      <h1>게시글 번호: {member.id}</h1>
      <p>{member.email}</p>
      <p>{member.name}</p>
      {/* 수정 페이지로 이동*/}
      <p>
        <Link href={`/members/${member.id}/edit`}>수정</Link>
      </p>
      {/* 삭제 컴포넌트 추가 */}
      <DeleteMemberForm id={member.id} />
    </div>
  );
}
