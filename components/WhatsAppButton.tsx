const WhatsAppIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.53 0 .18 5.35.18 11.93c0 2.1.55 4.15 1.59 5.96L.1 24l6.26-1.64a11.86 11.86 0 0 0 5.7 1.45h.01c6.54 0 11.88-5.35 11.88-11.93 0-3.18-1.23-6.18-3.43-8.4ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.85 9.85 0 0 1-1.51-5.26C2.2 6.47 6.62 2.02 12.07 2.02c2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.88 6.99c0 5.46-4.43 9.89-9.87 9.89Zm5.41-7.4c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.71 2-1.4.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2349135537940"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      style={{
        position: "fixed",
        right: 24,
        bottom: 24,
        zIndex: 120,
        width: 56,
        height: 56,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#25D366",
        color: "#fff",
        boxShadow: "0 8px 24px rgba(37, 211, 102, 0.35)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <WhatsAppIcon />
    </a>
  );
}
