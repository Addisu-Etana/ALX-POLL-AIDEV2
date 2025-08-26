import { redirect } from "next/navigation";
import PollForm from "@/components/PollForm";

export default function Home() {
  redirect("/polls");
  return null;
}
