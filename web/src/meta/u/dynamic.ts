import type { Metadata } from "next";

export async function generateUserMetadata({ params }: { params: Promise<{ username: string }> }): Promise<Metadata> {
  const { username } = await params;
  
  return {
    title: `${username} | Developer Profile`,
    description: `Check out ${username}'s competitive programming profile, solved problems, and global ranking on 01.`,
    alternates: { canonical: `/u/${username}` },
    openGraph: {
      title: `${username} | 01 Profile`,
      description: `Check out ${username}'s competitive programming profile, solved problems, and global ranking on 01.`,
    },
  };
}
