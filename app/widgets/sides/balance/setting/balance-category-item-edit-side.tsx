import { useState } from "react";
import { DrawerPage } from "~/components/ui/drawer-page";
import { Panel, SectionTitle } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import { Field, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { DragDropProvider, PointerSensor } from "@dnd-kit/react";
import { PointerActivationConstraints } from "@dnd-kit/dom";
import SortableCardItem from "~/widgets/balance/balance-sortable-card-item";
import BalanceCategoryItem from "~/widgets/balance/balance-category-item";
import { Plus } from "lucide-react";

export default function BalanceCategoryItemEditSide({
  open,
  onOpenChange,
  prevName,
  hasSubItems = true,
}:{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prevName: React.ReactNode;
  hasSubItems?: boolean;
}){
  const [editOpen, setEditOpen] = useState(false);

  return (
    <DrawerPage
      prevName={prevName}
      title="급여" // id가 있으면 해당 항목의 이름, 없으면 신규니까 그냥 "분류 추가"
      open={open}
      onOpenChange={onOpenChange}
    >
      <div className="flex flex-col gap-4">

        <Panel>
          <CardContent className="flex flex-col gap-4">
            <Field>
              <FieldLabel htmlFor="income-name">분류명</FieldLabel>
              <Input defaultValue={"급여"} id="income-name" />
            </Field>
            <div className="flex justify-end">
              <Button>저장</Button>
            </div>
          </CardContent>
        </Panel>

        {hasSubItems && (
          <div className="flex flex-col gap-2">
            <SectionTitle
              aside={
                <Button variant="secondary" size="icon-sm" onClick={()=>{setEditOpen(true)}}><Plus /></Button>
              }
            >
              하위 항목
            </SectionTitle>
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
                <SortableCardItem id={1} index={0}><BalanceCategoryItem onEditClick={()=>setEditOpen(true)}/></SortableCardItem>
                <SortableCardItem id={2} index={1}><BalanceCategoryItem onEditClick={()=>setEditOpen(true)}/></SortableCardItem>
                <SortableCardItem id={3} index={2}><BalanceCategoryItem onEditClick={()=>setEditOpen(true)}/></SortableCardItem>
                <SortableCardItem id={4} index={3}><BalanceCategoryItem onEditClick={()=>setEditOpen(true)}/></SortableCardItem>
              </div>
            </DragDropProvider>

            <BalanceCategoryItemEditSide
              prevName={"급여"}
              open={editOpen}
              onOpenChange={setEditOpen}
              hasSubItems={false}
            />
          </div>
        )}

      </div>
    </DrawerPage>
  )
}