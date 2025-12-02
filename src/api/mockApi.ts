// src/api/mockApi.ts
export const API_BASE_URL = "https://api.example.com"; // TODO: เปลี่ยนเป็นของจริงทีหลัง

export type SuspiciousType = "gambling" | "phishing";

export interface CheckWebsiteResponse {
  url: string;
  isBlacklisted: boolean;
  category: "gambling" | "safe" | "unknown";
  message: string;
}

export interface ReportResponse {
  success: boolean;
  referenceId: string;
  message: string;
}

export async function checkWebsite(url: string): Promise<CheckWebsiteResponse> {
  // TODO: แก้เป็น fetch(`${API_BASE_URL}/check`, { ... })
  return new Promise((resolve) => {
    setTimeout(() => {
      const isGambling = url.includes("bet") || url.includes("casino");
      resolve({
        url,
        isBlacklisted: isGambling,
        category: isGambling ? "gambling" : "unknown",
        message: isGambling
          ? "URL นี้มีแนวโน้มเป็นเว็บไซต์พนันออนไลน์"
          : "ยังไม่พบข้อมูลในฐานข้อมูลระบบ โปรดใช้ความระมัดระวัง",
      });
    }, 800);
  });
}

export async function reportSuspiciousWebsite(
  url: string,
  type: SuspiciousType
): Promise<ReportResponse> {

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        referenceId: `REF-${Math.floor(Math.random() * 1_000_000)}`,
        message: `ระบบได้รับเบาะแสของคุณแล้ว ขอบคุณที่ช่วยแจ้ง (${type})`,
      });
    }, 800);
  });
}
