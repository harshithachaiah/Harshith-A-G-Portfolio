/** Card with a pointer-following highlight. The effect is pure CSS variables. */
export default function GlowCard({ as: Tag = "div", className = "", children, ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag className={`card ${className}`.trim()} onPointerMove={onMove} {...rest}>
      {children}
    </Tag>
  );
}
