import { useState } from "react";
import { DrawerPage } from "~/components/ui/drawer-page";
import { Panel, SectionTitle } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import { Field, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { Switch } from "~/components/ui/switch";
import { Minus, Pencil, Section } from "lucide-react";

export default function BalanceAssetEditSide({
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
      title="현금"
      open={open}
      onOpenChange={onOpenChange}
    >
      <div className="flex flex-col gap-4">

        <Panel>
          <CardContent className="flex flex-col gap-4">
            <Field>
              <FieldLabel htmlFor="income-name">자산그룹</FieldLabel>
              <Select>
                <SelectTrigger className="w-full max-w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="현금">현금</SelectItem>
                    <SelectItem value="카드">카드</SelectItem>
                    <SelectItem value="예금">예금</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="income-name">자산명</FieldLabel>
              <Input defaultValue={"현금"} id="income-name" />
            </Field>
            <Field>
              <FieldLabel htmlFor="income-name">금액</FieldLabel>
              <Input defaultValue={"현금"} id="income-name" />
            </Field>
            {hasSubItems && (
              <Field orientation={"horizontal"}>
                <FieldLabel htmlFor="airplane-mode">명목자산 설정</FieldLabel>
                <Switch id="airplane-mode" />
              </Field>
            )}
          </CardContent>
        </Panel>

        {
          hasSubItems && (
            <div className="flex flex-col gap-2">
              <SectionTitle aside={<Button size={"icon-xs"} variant={"secondary"}><Pencil /></Button>}>
                명목자산
              </SectionTitle>
              <Panel>
                <CardContent className="flex flex-col gap-4">
                  <Field orientation={"horizontal"}>
                    <FieldLabel htmlFor="consistency">원본자산 유지</FieldLabel>
                    <Switch id="consistency" />
                  </Field>
                  <div className="flex flex-col gap-4">
                    
                    <div className="flex justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Button size={"icon-xs"} className={"bg-destructive rounded-full size-5"}><Minus strokeWidth={4}/></Button>
                        자산1
                      </div>
                      <div className="flex gap-3 items-center">
                        <div>
                          <Button size={"icon-xs"} variant={"secondary"} ><Pencil /></Button>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Button size={"icon-xs"} className={"bg-destructive rounded-full size-5"}><Minus strokeWidth={4}/></Button>
                        자산2
                      </div>
                      <div className="flex gap-3 items-center">
                        <div>
                          <Button size={"icon-xs"} variant={"secondary"} ><Pencil /></Button>
                        </div>
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Panel>
            </div>
          )
        }

        <div className="w-full">
          <Button className="w-full">저장</Button>
        </div>

      </div>
    </DrawerPage>
  )
}