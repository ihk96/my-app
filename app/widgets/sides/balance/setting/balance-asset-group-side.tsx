import { DragDropProvider, PointerSensor } from "@dnd-kit/react";
import { PointerActivationConstraints } from "@dnd-kit/dom";
import { useState } from "react";
import { DrawerPage } from "~/components/ui/drawer-page";
import SortableCardItem from "~/widgets/balance/balance-sortable-card-item";
import BalanceAssetGroupItem from "~/widgets/balance/balance-asset-group-item";
import BalanceAssetGroupEditSide from "./balance-asset-group-edit-side";
import { Button } from "~/components/ui/button";
import { Plus } from "lucide-react";

export default function BalanceAssetGroupSide({
  prevName,
  open,
  onChangeOpen,
}:{
  prevName: string;
  open: boolean;
  onChangeOpen: (open: boolean) => void;
}) {  
  
  const [editOpen, setEditOpen] = useState(false);

  return (
    <DrawerPage
      prevName={prevName}
      title="자산그룹"
      open={open}
      onOpenChange={onChangeOpen}
      action={<Button variant="secondary" size="icon-sm" onClick={()=>{setEditOpen(true)}}><Plus /></Button>}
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
          <SortableCardItem id={1} index={0} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
          <SortableCardItem id={2} index={1} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
          <SortableCardItem id={3} index={2} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
          <SortableCardItem id={4} index={3} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
        </div>
      </DragDropProvider>

      <BalanceAssetGroupEditSide
        prevName={"자산그룹"}
        open={editOpen}
        onOpenChange={setEditOpen}
      />

    </DrawerPage>
  );
}

