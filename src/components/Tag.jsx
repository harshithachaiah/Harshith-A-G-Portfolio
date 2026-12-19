export default function Tag({ children, variant }) {
  return <li className={`tag ${variant ? `tag--${variant}` : ""}`.trim()}>{children}</li>;
}
