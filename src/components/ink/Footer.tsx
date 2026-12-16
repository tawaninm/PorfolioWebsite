import { profile } from "@/data/profile";
import InkArt from "./InkArt";

export default function Footer() {
  return (
    <footer id="foot">
      <div className="eyes">
        <InkArt art="eyes" />
      </div>
      <div className="foot-in">
        <h2>Looking for a summer 2027 intern?</h2>
        <p className="foot-links">
          <a className="btn" href={`mailto:${profile.email}`}>
            Send an e-mail
          </a>
          <a className="txt" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="txt" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
