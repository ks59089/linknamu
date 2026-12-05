import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100/70 p-1 shadow-[0_12px_32px_-10px_rgba(180,100,50,0.45),0_2px_6px_rgba(120,70,30,0.08)] dark:from-white/15 dark:to-white/5 dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.7)]">
        <Image
          src={imageSrc}
          alt={`${name} 프로필 사진`}
          width={240}
          height={240}
          priority
          className="h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
        />
      </div>
      <h1 className="mt-6 text-[1.375rem] font-bold tracking-tight text-stone-900 dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </header>
  );
}
