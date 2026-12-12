import HomeChrome from "./components/HomeChrome";
import Hero from "./components/Hero";
import { Work, Experience, About, Toolkit, Notes } from "./components/HomeSections";
import SystemExplorer from "./components/SystemExplorer";
import EngineeringLab from "./components/EngineeringLab";

export default function Home() {
  return <HomeChrome><Hero/><Work/><Experience/><SystemExplorer/><EngineeringLab/><About/><Toolkit/><Notes/></HomeChrome>;
}
