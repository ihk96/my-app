import { Panel, SectionTitle } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { DrawerPage } from "~/components/ui/drawer-page";
import { CreditCardCheck, Database, DatabaseMinus, DatabasePlus } from "lucide-react";
import { Separator } from "~/components/ui/separator";
import { useState } from "react";
import BalanceExpenseSettingSide from "./balance-expense-setting-side";
import BalanceIncomeSettingSide from "./balance-income-setting-side";
import BalanceAssetSettingSide from "./balance-asset-setting-side";
import BalanceBudgetSettingSide from "./balance-budget-setting-side";

type Menu = "income" | "expense" | "asset" | "budget"

export default function BalanceSettingSide(
  { 
    onSave,
    open,
    onChangeOpen,
    prevName,
  } : { 
    onSave?: () => void
    open?: boolean
    onChangeOpen?: (open: boolean) => void
    prevName?: React.ReactNode
  }
) {
  const [menu, setMenu] = useState<Menu | undefined>();

  return (
    <DrawerPage
      prevName={prevName}
      title="가계부 설정"
      open={open}
      onOpenChange={onChangeOpen}
    >
      <div className="flex flex-col gap-4">

        <div className="flex flex-col gap-2">
          <SectionTitle>분류/자산</SectionTitle>
          <Panel>
            <CardContent className="flex flex-col gap-2">
              {/* 가계부 설정 내용 */}
                
              <Button variant="ghost" className="justify-start items-center gap-2" onClick={()=>{setMenu("income")}}>
                <DatabasePlus className="size-4" />
                수입분류
              </Button>
              <BalanceIncomeSettingSide
                prevName={"가계부 설정"}
                open={menu === "income"}
                onChangeOpen={(open) => setMenu(open ? "income" : undefined)}
              />

              <Separator  />
              <Button variant="ghost" className="justify-start items-center gap-2" onClick={()=>{setMenu("expense")}}>
                <DatabaseMinus className="size-4" />
                지출분류
              </Button>
              <BalanceExpenseSettingSide
                prevName={"가계부 설정"}
                open={menu === "expense"}
                onChangeOpen={(open) => setMenu(open ? "expense" : undefined)}
              />

              <Separator  />
              <Button variant="ghost" className="justify-start items-center gap-2" onClick={()=>{setMenu("asset")}}>
                <Database className="size-4" />
                자산설정
              </Button>
              <BalanceAssetSettingSide
                prevName={"가계부 설정"}
                open={menu === "asset"}
                onChangeOpen={(open) => setMenu(open ? "asset" : undefined)}
              />

              <Separator  />
              <Button variant="ghost" className="justify-start items-center gap-2" onClick={()=>{setMenu("budget")}}>
                <CreditCardCheck className="size-4" />
                예산설정
              </Button>
              <BalanceBudgetSettingSide
                prevName={"가계부 설정"}
                open={menu === "budget"}
                onChangeOpen={(open) => setMenu(open ? "budget" : undefined)}
              />
            </CardContent>
          </Panel>
        </div>


      </div>
    </DrawerPage>
    
  );
}

