"use client";

import { useActionState } from "react";
import { deleteMember } from "@/app/members/actions";

export default function DeleteMemberForm({ id }: { id: number }) {
  const [state, formAction, pending] = useActionState(deleteMember, "");

  return (
    <form action={formAction}>
      {/* 삭제 회원 번호 서버로 전달 */}
      <input type="hidden" name="id" value={id} />
      <button type="submit" disabled={pending}>
        {pending ? "삭제 중 ..." : "삭제"}
      </button>
      <p>{state}</p>
    </form>
  );
}
