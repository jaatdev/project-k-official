
import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";

export default async function ProfilePage() {
  const user = await currentUser();
  if (!user) {
    // Not logged in, redirect to sign-in page
    redirect("/sign-in");
  }
  // Use Clerk username if available, otherwise fallback to email prefix
  const username = user.username || user.emailAddresses[0].emailAddress.split("@")[0];
  redirect(`/profile/${username}`);
  return null;
}
