export default function Footer() {
  return (
    <footer className="bg-[#1a2ab8] text-white mt-10 py-10 px-4 text-center">
      <p className="max-w-3xl mx-auto leading-relaxed">
        เว็บไซต์สำหรับการตรวจสอบเว็บพนัน เพื่อเป็นแหล่งเรียนรู้
        และป้องกันการฉ้อโกงออนไลน์สำหรับประชาชน
      </p>

      <div className="flex justify-center gap-6 mt-4 text-lg font-semibold">
        <button className="hover:opacity-75">หน้าหลัก</button>
        <button className="hover:opacity-75">แจ้งเบาะแส</button>
      </div>
    </footer>
  );
}