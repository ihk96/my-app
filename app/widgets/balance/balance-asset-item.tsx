import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Eye, EyeClosed, EyeDashed, EyeOff, Minus, Pencil } from "lucide-react";

export default function BalanceAssetItem({
  onEditClick
}: {
  onEditClick?: () => void;
}) {
  const [isDelete, setIsDelete] = useState(false);
  
  return (
    <div className="flex justify-between gap-2 opacity-50">
      <div className="flex items-center gap-2">
        <Button size={"icon-xs"} className={"bg-destructive rounded-full size-5"} onClick={()=>{setIsDelete(true)}}><Minus strokeWidth={4}/></Button>
        자산1<span className="text-xs text-muted-foreground">원본자산</span>
      </div>
      <div className="flex gap-3 items-center">
        <div className="flex gap-3">
          <Button size={"icon-xs"} className={"text-secondary-foreground"} variant={"ghost"}><Eye /></Button>
          <Button size={"icon-xs"} className={"text-secondary-foreground"} variant={"ghost"}><EyeOff /></Button>
          <Button size={"icon-xs"} variant={"secondary"} onClick={()=>{onEditClick?.()}}><Pencil /></Button>
        </div>
      </div>
    </div>
  );
}