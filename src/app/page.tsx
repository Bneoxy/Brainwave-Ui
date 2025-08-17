import Image from "next/image";
import ButtonGradient from "../../public/assets/svg/ButtonGradient";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import {GradientLight} from "@/components/design/design/Benefits";
import Collaboration from "@/components/Collaboration";
import Services from "@/components/Services";
import Footer from "@/components/Footer";



export default function Home() {
  return (
    <>
      <main className={"dark:text-n-1"}>
          <div className={"pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden"} >
              <Hero/>
              <Benefits />
              <Collaboration />
              <Services />
          </div>
          <ButtonGradient />
      </main>
    </>
  );
}
