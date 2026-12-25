import React, { useEffect, useState } from "react";
import Header from "../components/header/Header.jsx";
import Greeting from "./greeting/Greeting.jsx";
import Skills from "./skills/Skills.jsx";
import StackProgress from "./skillProgress/skillProgress.jsx";
import WorkExperience from "./workExperience/WorkExperience.jsx";
import Projects from "./projects/Projects.jsx";
import StartupProject from "./StartupProjects/StartupProject.jsx";
import Achievement from "./achievement/Achievement.jsx";
import Blogs from "./blogs/Blogs.jsx";
import Footer from "../components/footer/Footer.jsx";
import Talks from "./talks/Talks.jsx";
import Podcast from "./podcast/Podcast.jsx";
import Education from "./education/Education.jsx";
import ScrollToTopButton from "./topbutton/Top.jsx";
import Twitter from "./twitter-embed/twitter.jsx";
import Profile from "./profile/Profile.jsx";
import SplashScreen from "./splashScreen/SplashScreen.jsx";
import { splashScreen } from "../portfolio";
import { StyleProvider } from "../contexts/StyleContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import "./Main.scss";

const Main = () => {
  const darkPref = window.matchMedia("(prefers-color-scheme: dark)");
  const [isDark, setIsDark] = useLocalStorage("isDark", darkPref.matches);
  const motionPref = window.matchMedia("(prefers-reduced-motion: reduce)");
  const [isMotionPaused, setIsMotionPaused] = useLocalStorage(
    "isMotionPaused",
    motionPref.matches,
  );
  const [isShowingSplashAnimation, setIsShowingSplashAnimation] =
    useState(true);

  useEffect(() => {
    if (splashScreen.enabled) {
      const splashTimer = setTimeout(
        () => setIsShowingSplashAnimation(false),
        splashScreen.duration,
      );
      return () => {
        clearTimeout(splashTimer);
      };
    }
  }, []);

  const changeTheme = () => {
    setIsDark(!isDark);
  };

  const toggleMotion = () => {
    setIsMotionPaused(!isMotionPaused);
  };

  return (
    <div className={isDark ? "dark-mode" : null}>
      <StyleProvider
        value={{ isDark, changeTheme, isMotionPaused, toggleMotion }}
      >
        {isShowingSplashAnimation && splashScreen.enabled && (
          <SplashScreen />
        )}
        <div style={isShowingSplashAnimation && splashScreen.enabled ? { visibility: "hidden", height: "0px", overflow: "hidden" } : {}}>
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
          <Header />
          <main id="main-content" tabIndex={-1}>
            <Greeting />
            <Skills />
            <StackProgress />
            <Education />
            <WorkExperience />
            <Projects />
            <StartupProject />
            <Achievement />
            <Blogs />
            <Talks />
            <Twitter />
            <Podcast />
            <Profile />
          </main>
          <Footer />
          <ScrollToTopButton />
        </div>
      </StyleProvider>
    </div>
  );
};

export default Main;
