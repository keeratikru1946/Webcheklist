import { useToast } from "../hooks/use-toast";

export default function Toast() {
  const { open, type, title, message, closeToast } = useToast();

  if (!open) return null;

  const color =
    type === "success"
      ? "bg-green-500"
      : type === "error"
      ? "bg-red-500"
      : "bg-blue-500";

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-fadeInDown">
      <div className={`min-w-[260px] max-w-md text-white shadow-xl rounded-xl px-5 py-3 flex gap-3 ${color}`}>
        <div>
          {type === "success" && "✅"}
          {type === "error" && "⚠️"}
          {type === "info" && "ℹ️"}
        </div>
        <div className="flex-1">
          <p className="font-semibold">{title}</p>
          {message && <p className="text-sm opacity-90">{message}</p>}
        </div>
        <button onClick={closeToast}>✕</button>
      </div>
    </div>
  );
}