import { notFound } from "next/navigation";
import { updateMember } from "@/app/members/actions";
import MemberForm from "@/components/MemberForm";
import { getMember } from "@/lib/members";

export default async function EditMemberPage({
  params,
}: PageProps<"/members/[id]/edit">) {
  const { id } = await params;
  // 수정할 멤버 서버에서 조회
  const member = await getMember(Number(id));

  // 멤버가 없는 경우 Not-Found 호출
  if (!member) notFound();

  return (
    <>
      <h1>멤버 수정</h1>
      {/* 기존 멤버 전달하고 수정 모드 */}
      <MemberForm action={updateMember.bind(null, 3)} member={member} />
    </>
  );
}
