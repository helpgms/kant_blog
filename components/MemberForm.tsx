"use client";

import { useActionState } from "react";
import type { Member } from "@/lib/types";

type MemberFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
  member?: Member;
};

export default function MemberForm({ action, member }: MemberFormProps) {
  // 서버 응답 메시지, 제출 함수
  const [state, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction} className="Member-form">
      {/* 숨겨진 태그 ID */}
      {member && <input type="hidden" name="id" value={member.id} />}
      <label>
        email <input name="email" required defaultValue={member?.email} />
      </label>
      <label>
        이름{" "}
        <textarea name="name" required defaultValue={member?.name}></textarea>
      </label>
      {/* 중복 제출 방지 위해 버튼 비활성화 */}
      <button type="submit" disabled={pending}>
        {pending ? "저장 중... " : "저장"}
      </button>

      <p>{state}</p>
    </form>
  );
}
