import { DragDropProvider } from "@dnd-kit/react";
import { RestrictToVerticalAxis } from "@dnd-kit/abstract/modifiers"
import { useSortable } from "@dnd-kit/react/sortable";
import { GripVertical, Minus, Pencil } from "lucide-react";
import { useState } from "react";
import { Panel } from "~/components/app/screen";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { DrawerPage } from "~/components/ui/drawer-page";
import { Separator } from "~/components/ui/separator";

export default function BalanceIncomeSettingSide({
  prevName,
  open,
  onChangeOpen,
}:{
  prevName: string;
  open: boolean;
  onChangeOpen: (open: boolean) => void;
}) {  
  const [items, setItems] = useState([1,2,3,4]);


  return (
    <DrawerPage
      prevName={prevName}
      title="가계부 설정"
      open={open}
      onOpenChange={onChangeOpen}
    >
      <DragDropProvider
        onDragEnd={(event) => {
          if(event.canceled) return;

          const {target} = event.operation;
          console.log(target);
        }}
      >
        <div data-base-ui-swipe-ignore className="flex flex-col gap-2">
          {items.map((id, index) => <Sortable key={id} id={id} index={index} />
          )}
        </div>
      </DragDropProvider>
    </DrawerPage>
  );
}
function Sortable({id, index}: {id: number; index: number}) {
  const {ref, handleRef} = useSortable({id, index, modifiers: [RestrictToVerticalAxis]});
  const [isDelete, setIsDelete] = useState(false);

  return (
    <Card ref={ref}>
      <CardContent className="flex justify-between items-center py-0 px-3">
        <div className="flex items-center gap-2">
          <Button size={"icon-xs"} className={"bg-destructive rounded-full size-5"} onClick={()=>{setIsDelete(true)}}><Minus strokeWidth={4}/></Button>
          급여
        </div>
        <div className="flex gap-3 items-center">
          <div>
            <Button size={"icon-xs"} variant={"secondary"}><Pencil /></Button>
          </div>
          <div ref={handleRef}><GripVertical className="text-muted-foreground size-5" strokeWidth={1} /></div>
        </div>
      </CardContent>
    </Card>
  );
}