import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <p>블로그 소개</p>
      {/* eager : 바로 로딩
          lazy  : 스코롤 다운했을때 이미지 근처를 랜더링할 떄 로딩 */}
      <Image
        src="/images/profile.png"
        alt="블로그 사진"
        width={200}
        height={160}
        loading="eager"
      ></Image>
    </>
  );
}
