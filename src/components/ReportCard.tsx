import { useState } from "react";
import { reportUrlAPI } from "../api/reportApi";
import { useToast } from "../hooks/use-toast";

export default function ReportCard() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleReport = async () => {
    if (!url.trim()) {
      showToast({ type: "error", title: "กรุณากรอก URL" });
      return;
    }
    try {
      setLoading(true);
      const res = await reportUrlAPI(url);
      showToast({
        type: "success",
        title: "ส่งแจ้งเบาะแสสำเร็จ",
        message: `หมายเลขอ้างอิง: ${res.reportId}`,
      });
      setUrl("");
    } catch {
      showToast({ type: "error", title: "เกิดข้อผิดพลาด" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#1a2ab8] text-white rounded-2xl p-6 shadow-xl">
      <h2 className="text-xl font-bold">แจ้งเบาะแสออนไลน์</h2>
      <p className="text-sm mb-4 opacity-90">เว็บไซต์พนัน / ลิงก์ต้องสงสัย</p>

      <div className="flex gap-3">
        <input
          className="flex-1 p-3 rounded-lg text-black"
          placeholder="กรอก URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          onClick={handleReport}
          className="px-6 py-3 bg-[#2ee66e] rounded-lg font-bold text-black"
        >
          {loading ? "กำลังส่ง..." : "แจ้งเลย!"}
        </button>
      </div>
    </div>
  );
}