import React, { Suspense, useContext, useEffect, useRef } from "react";
import Lottie from "lottie-react";
import "./DisplayLottie.scss";
import Loading from "../../containers/loading/Loading.jsx";
import StyleContext from "../../contexts/StyleContext";

/**
 * A looping decorative animation, with the pause control WCAG 2.2.2 requires of
 * motion lasting more than five seconds. The paused state is shared, so one
 * button stops every animation on the page, and it starts out paused for anyone
 * whose system asks for reduced motion.
 */
export default function DisplayLottie({ animationData, showControl = true }) {
  const { isMotionPaused, toggleMotion } = useContext(StyleContext);
  const lottieRef = useRef(null);

  useEffect(() => {
    if (isMotionPaused) {
      lottieRef.current?.pause();
    } else {
      lottieRef.current?.play();
    }
  }, [isMotionPaused]);

  // Frame 0 is often an empty stage, so when starting paused rest on the middle
  // of the animation instead.
  const handleLoaded = () => {
    if (isMotionPaused) {
      const frames = lottieRef.current?.getDuration(true) || 0;
      lottieRef.current?.goToAndStop(Math.floor(frames / 2), true);
    }
  };

  const label = isMotionPaused ? "Play animations" : "Pause animations";

  return (
    <Suspense fallback={<Loading />}>
      <div className="lottie-wrapper">
        <Lottie
          lottieRef={lottieRef}
          animationData={animationData}
          loop
          autoplay={!isMotionPaused}
          onDOMLoaded={handleLoaded}
          aria-hidden="true"
        />
        {showControl && (
          <button
            type="button"
            className="lottie-control"
            onClick={toggleMotion}
            aria-label={label}
            title={label}
          >
            <i
              className={isMotionPaused ? "fas fa-play" : "fas fa-pause"}
              aria-hidden="true"
            ></i>
          </button>
        )}
      </div>
    </Suspense>
  );
}
