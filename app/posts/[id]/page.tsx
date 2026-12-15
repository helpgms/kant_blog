/**
 * /posts/2 => params id = 2
 */
import LikeButton from "@/components/LikeButton";
export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값

  // 임시 오류 발생
  // if (id === "500") throw new Error("오류 테스트");

  // DB에서 세부 데이터 Fetch 로직 실행
  return (
    <div>
      <h1>게시글 번호: {id}</h1>
      <LikeButton></LikeButton>
    </div>
  );
}

// form 태그
/**
 * <form>
 * <input>
 * </form>
 *
 */
