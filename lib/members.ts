import { connection } from "next/server";
import { pool } from "@/lib/db";
import { Member } from "@/lib/types";

// 회원 아이디 확인
export function isValidMemberId(id: number): boolean {
  return Number.isInteger(id) && id > 0;
}

// 전체 회원 반환
export async function getMembers(): Promise<Member[]> {
  // 일단 접속
  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members ORDER BY id DESC",
  );
  return result.rows;
}

// 특정 회원 반환
export async function getMember(id: number): Promise<Member | undefined> {
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members WHERE id = $1",
    [id],
  );
  return result.rows[0];
}
