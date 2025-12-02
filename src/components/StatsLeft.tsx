export default function StatsLeft({ total }: { total: number }) {
  return (
    <div className="bg-[#1a2ab8] text-white p-6 rounded-xl shadow-lg">
      <h3 className="font-bold text-lg mb-4">สถิติการแจ้งเบาะแสทั้งหมด</h3>
      <div className="bg-white text-black rounded-lg p-4 text-center shadow">
        <p className="font-bold">เว็บพนัน</p>
        <p className="text-2xl font-bold">{total} URLs</p>
      </div>
    </div>
  );
}