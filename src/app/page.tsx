import Homepage from "@/components/home/Homepage";
import Aboutpage from "@/components/about/Aboutpage";
import Experiencepage from "@/components/experience/Experiencepage";
import Contactpage from "@/components/contact/Contactpage";
import Projectspage from "@/components/projects/Projectspage";
export default function Home() {
  return (
    <>
      <Homepage />
      <Aboutpage/>
      <Experiencepage/>
      <Projectspage/>
      <Contactpage/>
    </>
  );
}
