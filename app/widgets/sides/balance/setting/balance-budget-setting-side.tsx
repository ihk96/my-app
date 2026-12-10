import { Panel } from "~/components/app/screen";
import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { DrawerPage } from "~/components/ui/drawer-page";
import { ChartBarBig,  ChevronLeft,  ChevronRight,  Database, Pencil, Plus, Trash } from "lucide-react";
import { Separator } from "~/components/ui/separator";
import { useState } from "react";
import BalanceAssetGroupSide from "./balance-asset-group-side";
import BalanceAssetSide from "./balance-asset-side";
import MonthPicker from "~/components/app/month-picker";

type Menu = "group" | "asset" | "deleted";

export default function BalanceBudgetSettingSide(
  { 
    open,
    onChangeOpen,
    prevName,
  } : { 
    open?: boolean
    onChangeOpen?: (open: boolean) => void
    prevName?: React.ReactNode
  }
) {
  const [menu, setMenu] = useState<Menu | undefined>();

  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth() + 1);

  return (
    <DrawerPage
      prevName={prevName}
      title="예산설정"
      open={open}
      onOpenChange={onChangeOpen}
      action={
        <Button variant={"secondary"} size={"icon-sm"}><Plus/></Button>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex gap-3 justify-center">
          <Button variant={"ghost"} size={"icon"} onClick={() => {
            if(selectedMonth === 1) {
              setSelectedYear(selectedYear - 1);
              setSelectedMonth(12);
            } else {
              setSelectedMonth(selectedMonth - 1);
            }
          }}>
            <ChevronLeft className="size-5" />
          </Button>
          <MonthPicker
            trigger={
            <Button variant={"ghost"}
            >
                {selectedYear}년 { selectedMonth.toString().padStart(2,"0") }월
            </Button>}
            year= {selectedYear}
            month={selectedMonth}
            onChange={(y, m) => { setSelectedYear(y);  setSelectedMonth(m)}}
          />

          <Button variant={"ghost"} size={"icon"} onClick={() => {
            if(selectedMonth === 12) {
              setSelectedYear(selectedYear + 1);
              setSelectedMonth(1);
            } else {
              setSelectedMonth(selectedMonth + 1);
            }
          }}>
            <ChevronRight className="size-5"/>
          </Button>
        </div>

        <div className="flex flex-col gap-2">

          <Card>
            <CardContent className="py-0">
              <div className="flex justify-between gap-2 items-center">
                <div>
                  <span>가족소비</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Button variant={"secondary"} size={"icon-xs"}><Pencil /></Button>
                  <span>1,000,000</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-0">
              <div className="flex justify-between gap-2 items-center">
                <div>
                  <span>개인소비</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Button variant={"secondary"} size={"icon-xs"}><Pencil /></Button>
                  <span>1,000,000</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-0">
              <div className="flex justify-between gap-2 items-center">
                <div>
                  <span>가족 고정지출</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Button variant={"secondary"} size={"icon-xs"}><Pencil /></Button>
                  <span>1,000,000</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-0">
              <div className="flex justify-between gap-2 items-center">
                <div>
                  <span>개인 고정지출</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Button variant={"secondary"} size={"icon-xs"}><Pencil /></Button>
                  <span>1,000,000</span>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>


      </div>
    </DrawerPage>
    
  );
}

