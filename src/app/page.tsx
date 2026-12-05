import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";

// TODO: 보여주기용 더미 값입니다. 나중에 실제 내용으로 교체하세요.
const profile = {
  name: "후아방",
  bio: "아파트 투자자 | 요즘은 분당에 관심이 많아요",
  imageSrc: "/profile.jpg",
};

const links = [
  { title: "GitHub", url: "https://github.com" },
  { title: "LinkedIn", url: "https://www.linkedin.com" },
  { title: "Blog", url: "https://example.com" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[26rem] flex-1 flex-col px-7 pt-16 pb-20 sm:px-8 sm:pt-24">
      <ProfileHeader {...profile} />

      <nav className="mt-12 flex flex-col gap-4 sm:gap-[1.125rem]">
        {links.map((link) => (
          <LinkCard key={link.title} title={link.title} url={link.url} />
        ))}
      </nav>
    </main>
  );
}
