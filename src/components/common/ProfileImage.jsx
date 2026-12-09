export default function ProfileImage({ className, onOpen, alt, children, src }) {
  return (
    <button
      type="button"
      className={className}
      onClick={onOpen}
      aria-label={`Preview ${alt}`}
    >
      {children}
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
      />
    </button>
  );
}
