import Overlay from "./Overlay";
import IconButton from "./IconButton";
import PersonCard from "./PersonCard";

export default function PersonDetail({ person, onClose }) {
  return (
    <Overlay open={Boolean(person)} onClose={onClose}>
      {person && (
        <div className="relative w-full max-w-sm">
          <PersonCard person={person} detail onSelect={onClose} />
          <IconButton name="close" label="Close detail" onClick={onClose} className="absolute right-2 top-2" />
        </div>
      )}
    </Overlay>
  );
}