import { existsSync } from "fs";
import Home from "@/components/Home";
import { LangProvider } from "@/components/Lang";
export default function Page() {
  return (<LangProvider><Home hasCv={existsSync("public/cv.pdf")} hasPhoto={existsSync("public/profile.jpg")} /></LangProvider>);
}
