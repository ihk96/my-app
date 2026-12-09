import { DragDropProvider, PointerSensor } from "@dnd-kit/react";
import BalanceCategoryItemEditSide from "./balance-category-item-edit-side";
import { PointerActivationConstraints } from "@dnd-kit/dom";
import { useState } from "react";
import { DrawerPage } from "~/components/ui/drawer-page";
import SortableCardItem from "~/widgets/balance/balance-sortable-card-item";
import BalanceCategoryItem from "~/widgets/balance/balance-category-item";
import { Button } from "~/components/ui/button";
import { Plus } from "lucide-react";
export default function BalanceExpenseSettingSide({
  prevName,
  open,
  onChangeOpen,
}:{
  prevName: string;
  open: boolean;
  onChangeOpen: (open: boolean) => void;
}) {  
  
  const [editOpen, setEditOpen] = useState(false);
  const [editMode, setEditMode] = useState<"add" | "edit">("edit");

  return (
    <DrawerPage
      prevName={prevName}
      title="지출분류"
      open={open}
      onOpenChange={onChangeOpen}
      action={<Button variant="secondary" size="icon-sm" onClick={()=>{setEditOpen(true); setEditMode("add")}}><Plus /></Button>}
    >
      <DragDropProvider
        sensors={[
          PointerSensor.configure({
            activationConstraints: [
              new PointerActivationConstraints.Delay({value: 100, tolerance: 5})
            ]
          })
        ]}
        onDragEnd={(event) => {
          if(event.canceled) return;

          const {target} = event.operation;
          console.log(target);
        }}
      >
        <div data-base-ui-swipe-ignore className="flex flex-col gap-2">
          <SortableCardItem id={1} index={0} ><BalanceCategoryItem onEditClick={()=>{setEditOpen(true); setEditMode("edit")}}/></SortableCardItem>
          <SortableCardItem id={2} index={1} ><BalanceCategoryItem onEditClick={()=>{setEditOpen(true); setEditMode("edit")}}/></SortableCardItem>
          <SortableCardItem id={3} index={2} ><BalanceCategoryItem onEditClick={()=>{setEditOpen(true); setEditMode("edit")}}/></SortableCardItem>
          <SortableCardItem id={4} index={3} ><BalanceCategoryItem onEditClick={()=>{setEditOpen(true); setEditMode("edit")}}/></SortableCardItem>
        </div>
      </DragDropProvider>
      <BalanceCategoryItemEditSide
        prevName={"지출분류"}
        open={editOpen}
        onOpenChange={setEditOpen}
        hasSubItems={editMode == "edit"}
      />
    </DrawerPage>
  );
}

