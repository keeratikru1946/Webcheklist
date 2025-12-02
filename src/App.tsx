import React, { useState } from "react";
import {
  checkWebsite,
  reportSuspiciousWebsite,
  SuspiciousType,
  CheckWebsiteResponse,
  ReportResponse,
} from "../src/api/mockApi";

type Tab = "home" | "report";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  const [reportUrl, setReportUrl] = useState("");
  const [reportType, setReportType] = useState<SuspiciousType>("gambling");
  const [reportLoading, setReportLoading] = useState(false);
  const [reportResult, setReportResult] = useState<ReportResponse | null>(null);
  const [reportError, setReportError] = useState<string | null>(null);

  const [checkUrl, setCheckUrl] = useState("");
  const [checkLoading, setCheckLoading] = useState(false);
  const [checkResult, setCheckResult] =
    useState<CheckWebsiteResponse | null>(null);
  const [checkError, setCheckError] = useState<string | null>(null);

  const handleReport = async () => {
    setReportError(null);
    setReportResult(null);

    if (!reportUrl.trim()) {
      setReportError("กรุณากรอก URL ที่ต้องสงสัย");
      return;
    }

    try {
      setReportLoading(true);
      const res = await reportSuspiciousWebsite(reportUrl.trim(), reportType);
      setReportResult(res);
      setReportUrl("");
    } catch {
      setReportError("ไม่สามารถส่งข้อมูลได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setReportLoading(false);
    }
  };

  const handleCheck = async () => {
    setCheckError(null);
    setCheckResult(null);

    if (!checkUrl.trim()) {
      setCheckError("กรุณากรอก URL ที่ต้องการตรวจสอบ");
      return;
    }

    try {
      setCheckLoading(true);
      const res = await checkWebsite(checkUrl.trim());
      setCheckResult(res);
    } catch {
      setCheckError("ไม่สามารถตรวจสอบได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setCheckLoading(false);
    }
  };

  return (
    <div className="app-root">

      {}
      <header className="nav-bar">
        <div className="nav-inner">
          <button
            className={`nav-link ${activeTab === "home" ? "active" : ""}`}
            onClick={() => setActiveTab("home")}
          >
            หน้าหลัก
          </button>

          <button
            className={`nav-link ${activeTab === "report" ? "active" : ""}`}
            onClick={() => setActiveTab("report")}
          >
            แจ้งเบาะแส
          </button>
        </div>
      </header>

      {}
      <main className="main-section">
        <div className="hero-overlay">

          <div className="hero-text">
            <h1>เว็บไซต์บริการตรวจสอบข้อมูล</h1>
            <h1>และ แจ้งเบาะแสที่ต้องสงสัย</h1>
            <p>
              ตรวจสอบเว็บไซต์ต้องสงสัย แจ้งเบาะแสเว็บพนัน ลิงก์ปลอม และเว็บไซต์หลอกลวง
              เพื่อช่วยกันสร้างสังคมออนไลน์ที่ปลอดภัยขึ้น
            </p>
          </div>

          <div className="cards-wrapper">

            {}
            <section className="card">
              <h2>แจ้งเบาะแสออนไลน์</h2>
              <p className="card-subtitle">เว็บไซต์พนัน / ลิงก์ปลอม</p>

              <div className="radio-group">
                <label className="radio-item">
                  <input
                    type="radio"
                    checked={reportType === "gambling"}
                    onChange={() => setReportType("gambling")}
                  />
                  เว็บไซต์พนัน
                </label>

                <label className="radio-item">
                  <input
                    type="radio"
                    checked={reportType === "phishing"}
                    onChange={() => setReportType("phishing")}
                  />
                  ลิงก์ปลอม / หลอกลวง
                </label>
              </div>

              <div className="input-row">
                <input
                  className="url-input"
                  placeholder="กรอก URL ที่ต้องสงสัย"
                  value={reportUrl}
                  onChange={(e) => setReportUrl(e.target.value)}
                />

                <button
                  className="primary-btn"
                  disabled={reportLoading}
                  onClick={handleReport}
                >
                  {reportLoading ? "กำลังส่ง..." : "แจ้งเลย!"}
                </button>
              </div>

              {reportError && <p className="error-text">{reportError}</p>}

              {reportResult && (
                <div className="result-box success">
                  <p>{reportResult.message}</p>
                  <p>เลขอ้างอิง: {reportResult.referenceId}</p>
                </div>
              )}
            </section>

            <div className="divider"></div>

            {}
            <section className="card">
              <h2>ตรวจสอบเว็บพนัน</h2>
              <p className="card-subtitle">
                ตรวจสอบเว็บไซต์หลอกลวงที่เข้าข่ายการพนัน
              </p>

              <div className="input-row">
                <input
                  className="url-input"
                  placeholder="กรอก URL ที่ต้องสงสัย"
                  value={checkUrl}
                  onChange={(e) => setCheckUrl(e.target.value)}
                />

                <button
                  className="primary-btn"
                  disabled={checkLoading}
                  onClick={handleCheck}
                >
                  {checkLoading ? "กำลังเช็ค..." : "เช็คเลย!"}
                </button>
              </div>

              {checkError && <p className="error-text">{checkError}</p>}

              {checkResult && (
                <div
                  className={`result-box ${
                    checkResult.isBlacklisted ? "danger" : "warning"
                  }`}
                >
                  <p>{checkResult.url}</p>
                  <p>{checkResult.message}</p>
                </div>
              )}
            </section>

          </div>
        </div>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} — Prototype
      </footer>
    </div>
  );
};

export default App;
