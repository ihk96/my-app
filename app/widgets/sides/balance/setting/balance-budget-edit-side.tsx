import { useState } from "react";
import { DrawerPage } from "~/components/ui/drawer-page";
import { Panel, SectionTitle } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import { Field, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { Pencil, Plus } from "lucide-react";

export default function BalanceBudgetEditSide({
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
      title="개인소비"
      open={open}
      onOpenChange={onOpenChange}
    >
      <div className="flex flex-col gap-4">

        <Panel>
          <CardContent className="flex flex-col gap-4">
            <Field>
              <FieldLabel htmlFor="income-name">예산명</FieldLabel>
              <Input defaultValue={"개인소비"} id="income-name" />
            </Field>
            <Field>
              <FieldLabel htmlFor="income-amount">금액</FieldLabel>
              <Input defaultValue={"1,000,000"} id="income-amount" />
            </Field>
          </CardContent>
        </Panel>

        {hasSubItems && (
          <div className="flex flex-col gap-2">
            <SectionTitle aside={<Button size={"icon-xs"} variant={"secondary"}><Plus /></Button>}>
              하위 예산
            </SectionTitle>
            <Panel>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-4">
                  
                  <div className="flex justify-between gap-2 items-center">
                    <div>
                      <span>식비</span>
                    </div>
                    <div className="flex gap-3 items-center">
                      <Button variant={"secondary"} size={"icon-xs"}><Pencil /></Button>
                      <span>1,000,000</span>
                    </div>
                  </div>

                  <div className="flex justify-between gap-2 items-center">
                    <div>
                      <span>생활용품</span>
                    </div>
                    <div className="flex gap-3 items-center">
                      <Button variant={"secondary"} size={"icon-xs"}><Pencil /></Button>
                      <span>1,000,000</span>
                    </div>
                  </div>

                </div>
              </CardContent>
            </Panel>
          </div>
        )}


        <div className="w-full">
          <Button className="w-full">저장</Button>
        </div>
      </div>
    </DrawerPage>
  )
}