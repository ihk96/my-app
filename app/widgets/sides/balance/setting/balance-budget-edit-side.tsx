import { useState } from "react";
import { DrawerPage } from "~/components/ui/drawer-page";
import { Panel, SectionTitle } from "~/components/app/screen";
import { CardContent, CardHeader } from "~/components/ui/card";
import { Field, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { ChevronLeft, ChevronRight, Pencil, Plus } from "lucide-react";
import MonthPicker from "~/components/app/month-picker";
import { Badge } from "~/components/ui/badge";
import YearPicker from "~/components/app/year-picker";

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

  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth() + 1);

  function handleSave() {
    onOpenChange(false);
  }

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
              <FieldLabel htmlFor="income-amount">기본 금액</FieldLabel>
              <Input defaultValue={"1,000,000"} id="income-amount" />
            </Field>
          </CardContent>
        </Panel>

        <div className="flex flex-col gap-2">
          <Panel>
            <CardHeader className="border-b">

              <div className="flex gap-3 justify-center">
                <Button variant={"ghost"} size={"icon"} onClick={() => {
                  setSelectedYear(selectedYear - 1);
                }}>
                  <ChevronLeft className="size-5" />
                </Button>
                <YearPicker
                  trigger={
                  <Button variant={"ghost"}
                  >
                      {selectedYear}년
                  </Button>}
                  year= {selectedYear}
                  onChange={(y) => { setSelectedYear(y)}}
                />

                <Button variant={"ghost"} size={"icon"} onClick={() => {
                  setSelectedYear(selectedYear + 1);
                }}>
                  <ChevronRight className="size-5"/>
                </Button>
              </div>

            </CardHeader>
            <CardContent className="flex flex-col gap-4">

              <div className="flex justify-between items-center">
                <Badge variant={"outline"} className="rounded-sm text-sm">1월</Badge>
                <div className="flex justify-end gap-4">
                  <Button variant={"secondary"} size={"icon-xs"}><Pencil /></Button>
                  <span>1,000,000</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <Badge variant={"outline"} className="rounded-sm text-sm">2월</Badge>
                <div className="flex justify-end gap-4">
                  <Button variant={"secondary"} size={"icon-xs"}><Pencil /></Button>
                  <span>1,000,000</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <Badge variant={"outline"} className="rounded-sm text-sm">3월</Badge>
                <div className="flex justify-end gap-4">
                  <Button variant={"secondary"} size={"icon-xs"}><Pencil /></Button>
                  <span>1,000,000</span>
                </div>
              </div>

            </CardContent>
          </Panel>
        </div>



        {hasSubItems && (
          <>
            <div className="flex flex-col gap-2">
              <SectionTitle aside={<Button size={"icon-xs"} variant={"secondary"} onClick={()=>{setEditOpen(true)}}><Plus /></Button>}>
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
                        <Button variant={"secondary"} size={"icon-xs"} onClick={()=>{setEditOpen(true)}}><Pencil /></Button>
                        <span>1,000,000</span>
                      </div>
                    </div>

                    <div className="flex justify-between gap-2 items-center">
                      <div>
                        <span>생활용품</span>
                      </div>
                      <div className="flex gap-3 items-center">
                        <Button variant={"secondary"} size={"icon-xs"} onClick={()=>{setEditOpen(true)}}><Pencil /></Button>
                        <span>1,000,000</span>
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Panel>
            </div>

            <BalanceBudgetEditSide
              open={editOpen}
              onOpenChange={setEditOpen}
              prevName={"개인소비"}
              hasSubItems={false}
            />
          </>
        )}

        <div className="w-full">
          <Button className="w-full" onClick={()=>{handleSave()}}>저장</Button>
        </div>
      </div>
    </DrawerPage>
  )
}
