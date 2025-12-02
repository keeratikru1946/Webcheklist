import { useState } from "react";
import { checkUrlAPI } from "../api/checkApi";
import { useToast } from "../hooks/use-toast";

export default function CheckCard() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleCheck = async () => {
    if (!url.trim()) {
      showToast({ type: "error", title: "กรุณากรอก URL" });
      return;
    }
    try {
      setLoading(true);
      const res = await checkUrlAPI(url);
      if (res.isScam) {
        showToast({
          type: "error",
          title: "ลิงก์อันตราย!",
          message: "พบความเสี่ยงเกี่ยวกับเว็บพนัน / หลอกลวง",
        });
      } else {
        showToast({ type: "success", title: "ปลอดภัย", message: "ไม่พบความเสี่ยงชัดเจน" });
      }
    } catch {
      showToast({ type: "error", title: "ตรวจสอบไม่สำเร็จ" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#1a2ab8] text-white rounded-2xl p-6 shadow-xl">
      <h2 className="text-xl font-bold">ตรวจสอบเว็บพนัน</h2>
      <p className="text-sm mb-4 opacity-90">ตรวจสอบเว็บไซต์ต้องสงสัย</p>

      <div className="flex gap-3">
        <input
          className="flex-1 p-3 rounded-lg text-black"
          placeholder="กรอก URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          onClick={handleCheck}
          className="px-6 py-3 bg-[#2ee66e] rounded-lg font-bold text-black"
        >
          {loading ? "กำลังตรวจ..." : "เช็คเลย!"}
        </button>
      </div>
    </div>
  );
}