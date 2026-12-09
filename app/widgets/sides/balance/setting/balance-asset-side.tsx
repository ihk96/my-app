import { DragDropProvider, PointerSensor, useDroppable } from "@dnd-kit/react";
import { PointerActivationConstraints } from "@dnd-kit/dom";
import { useState } from "react";
import { DrawerPage } from "~/components/ui/drawer-page";
import SortableCardItem from "~/widgets/balance/balance-sortable-card-item";
import { Button } from "~/components/ui/button";
import { Plus } from "lucide-react";
import BalanceAssetGroupItem from "~/widgets/balance/balance-asset-group-item";
import BalanceAssetGroupEditSide from "./balance-asset-group-edit-side";
import { useSortable } from "@dnd-kit/react/sortable";
import { CollisionPriority } from "@dnd-kit/abstract";

export default function BalanceAssetSide({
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
        <div className="flex flex-col gap-4">
          <span>자산 그룹1</span>
          <Droppable id={"1-1"}>
            <SortableCardItem id={1} index={0} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
            <SortableCardItem id={2} index={1} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
            <SortableCardItem id={3} index={2} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
            <SortableCardItem id={4} index={3} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
          </Droppable>
          
          <span>자산 그룹2</span>
          <Droppable id={"2-1"}>
            <SortableCardItem id={5} index={4} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
            <SortableCardItem id={6} index={5} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
            <SortableCardItem id={7} index={6} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
            <SortableCardItem id={8} index={7} ><BalanceAssetGroupItem onEditClick={()=>{setEditOpen(true)}}/></SortableCardItem>
          </Droppable>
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

function Droppable({children, id}:{children: React.ReactNode, id: string}){
  const {isDropTarget, ref} = useDroppable({
    id: id,
    type: 'row',
    collisionPriority: CollisionPriority.Low,
  });

  return (
    <div ref={ref} data-base-ui-swipe-ignore className="flex flex-col gap-2">
      {children}
    </div>
  );
}

