import MemberForm from "@/components/MemberForm";
import { createMember } from "@/app/members/actions";

export default function NewMemberPage() {
  return (
    <>
      <h1>정보 작성</h1>
      <MemberForm action={createMember} />
    </>
  );
}
