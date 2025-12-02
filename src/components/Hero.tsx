export default function Hero() {
  return (
    <div
      className="w-full h-[350px] bg-cover bg-center flex items-center justify-center text-white text-center px-4"
      style={{ backgroundImage: "url('/hero-bg.jpg')" }}
    >
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          เว็บไซต์บริการตรวจสอบข้อมูล
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold">
          และแจ้งเบาะแสที่ต้องสงสัย
        </h2>
      </div>
    </div>
  );
}