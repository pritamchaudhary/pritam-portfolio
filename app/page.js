import HomeChrome from "./components/HomeChrome";
import Hero from "./components/Hero";
import { Work, Experience, About, Toolkit, Notes } from "./components/HomeSections";
import SystemExplorer from "./components/SystemExplorer";
import EngineeringLab from "./components/EngineeringLab";
import AskWork from "./components/AskWork";

export default function Home() {
  return <HomeChrome><Hero/><Work/><AskWork/><Experience/><SystemExplorer/><EngineeringLab/><About/><Toolkit/><Notes/></HomeChrome>;
}
