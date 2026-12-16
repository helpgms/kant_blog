"use server";

import { pool } from "@/lib/db";
import { DatabaseError } from "pg";
import { isValidMemberId } from "@/lib/members";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createMember(
  prevState: string,
  formData: FormData,
): Promise<string> {
  const email = String(formData.get("email")).trim();
  const name = String(formData.get("name")).trim();

  if (!email || !name) {
    return "이메일과 이름을 작성하세요.";
  }

  // 디비 넣기
  try {
    await pool.query(
      "INSERT INTO public.members (email, name, password) VALUES ($1, $2, 'temp1234')",
      [email, name],
    );
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
    console.error(error);
    return "회원가입에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}

// 중복 확인
function isDuplicateEmail(error: unknown): boolean {
  return error instanceof DatabaseError && error.code === "23505";
}

export async function updateMember(
  id: number,
  prevState: string,
  formData: FormData,
): Promise<string> {
  const email = String(formData.get("email")).trim();
  const name = String(formData.get("name")).trim();

  // 회원번호 확인
  if (!isValidMemberId(id)) return "잘못된 회원 번호입니다.";

  try {
    const result = await pool.query(
      "UPDATE public.members SET email = $1, name = $2 WHERE id = $3",
      [email, name, id],
    );
    if (result.rowCount === 0) return "회원을 찾을 수 없습니다.";
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
    console.error(error);
    return "회원 정보 수정에 실패했습니다.";
  }

  revalidatePath("/members");
  revalidatePath(`/post/${id}`);
  redirect(`/members/${id}`);
}

export async function deleteMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  try {
    const result = await pool.query(
      "DELETE FROM public.members WHERE id = $1",
      [id],
    );
    if (result.rowCount === 0) return "삭제할 회원이 없습니다.";
  } catch (error) {
    console.error(error);
    return "회원 삭제에 실패했습니다.";
  }

  revalidatePath("/members");
  revalidatePath(`members/${id}`);
  redirect("/members");
}
