export default function StatsRight({ items }: { items: any[] }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="font-bold text-lg mb-4">ข้อมูลสถิติการร้องเรียน</h3>

      <div className="space-y-3 max-h-[250px] overflow-y-auto pr-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center justify-between border rounded-lg p-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#1a2ab8] rounded-lg flex items-center justify-center text-white font-bold">
                {i + 1}
              </div>
              <p className="text-sm">{item.text}</p>
            </div>

            <div className="font-bold">{item.amount} บัญชี</div>
          </div>
        ))}
      </div>
    </div>
  );
}