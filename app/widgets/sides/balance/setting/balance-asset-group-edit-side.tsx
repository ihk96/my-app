import { useState } from "react";
import { DrawerPage } from "~/components/ui/drawer-page";
import { Panel } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import { Field, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";

export default function BalanceAssetGroupEditSide({
  open,
  onOpenChange,
  prevName,
}:{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prevName: React.ReactNode;
}){
  const [editOpen, setEditOpen] = useState(false);

  return (
    <DrawerPage
      prevName={prevName}
      title="현금"
      open={open}
      onOpenChange={onOpenChange}
    >
      <div className="flex flex-col gap-4">

        <Panel>
          <CardContent className="flex flex-col gap-4">
            <Field>
              <FieldLabel htmlFor="income-name">그룹명</FieldLabel>
              <Input defaultValue={"현금"} id="income-name" />
            </Field>
            <div className="flex justify-end">
              <Button>저장</Button>
            </div>
          </CardContent>
        </Panel>

      </div>
    </DrawerPage>
  )
}