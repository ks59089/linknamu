import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";

// TODO: 보여주기용 더미 값입니다. 나중에 실제 내용으로 교체하세요.
const profile = {
  name: "후아방",
  bio: "아파트 전문 투자자",
  imageSrc: "/profile-placeholder.svg",
};

const links = [
  { title: "GitHub", url: "https://github.com" },
  { title: "LinkedIn", url: "https://www.linkedin.com" },
  { title: "Blog", url: "https://example.com" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-12 sm:py-16">
      <ProfileHeader {...profile} />

      <nav className="mt-10 flex flex-col gap-4">
        {links.map((link) => (
          <LinkCard key={link.title} title={link.title} url={link.url} />
        ))}
      </nav>
    </main>
  );
}
