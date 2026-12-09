import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Minus, Pencil } from "lucide-react";

export default function BalanceAssetGroupItem({
  onEditClick
}: {
  onEditClick?: () => void;
}) {
  const [isDelete, setIsDelete] = useState(false);
  
  return (
    <div className="flex justify-between gap-2">
      <div className="flex items-center gap-2">
        <Button size={"icon-xs"} className={"bg-destructive rounded-full size-5"} onClick={()=>{setIsDelete(true)}}><Minus strokeWidth={4}/></Button>
        자산그룹1
      </div>
      <div className="flex gap-3 items-center">
        <div>
          <Button size={"icon-xs"} variant={"secondary"} onClick={()=>{onEditClick?.()}}><Pencil /></Button>
        </div>
      </div>
    </div>
  );
}