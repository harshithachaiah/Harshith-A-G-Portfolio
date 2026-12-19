import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import useScrollProgress from "../hooks/useScrollProgress";

/** Top progress bar and back-to-top button, sharing one scroll listener. */
export default function ScrollUI() {
  const progress = useScrollProgress();
  const showTop = progress > 0.08;

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <a
        href="#top"
        className={`back-to-top ${showTop ? "is-visible" : ""}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <FontAwesomeIcon icon={faArrowUp} />
      </a>
    </>
  );
}
