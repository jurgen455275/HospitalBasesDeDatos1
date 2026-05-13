export function StockProgressBar({ stock, maxStock = 100 }: { stock: number; maxStock?: number }) {
  const percentage = Math.min((stock / maxStock) * 100, 100);
  let color = "bg-green-500";
  if (stock === 0) color = "bg-red-500";
  else if (stock <= 10) color = "bg-yellow-500";
  
  return (
    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
      <div className={`h-full ${color} transition-all duration-300`} style={{ width: `${percentage}%` }} />
    </div>
  );
}
