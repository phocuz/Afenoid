
export default function Button({ children, onClick, variant = "primary", className = "" }) {
  //const baseStyles = "transition duration-300";

  const variants = {
    primary: "px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-green-900",
    secondary: "bg-green-900 text-white px-8 py-3 hover:bg-green-800 hidden md:inline-block",
    transparent: "px-6 py-3 border-2 border-white rounded bg-green-900 hover:bg-white hover:text-green-900 transition opacity-80"
  };

  return (
    <button
      onClick={onClick}
      className={`${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
