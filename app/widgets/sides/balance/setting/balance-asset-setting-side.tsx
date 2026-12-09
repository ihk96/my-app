import { Panel } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { DrawerPage } from "~/components/ui/drawer-page";
import { ChartBarBig,  Database, Trash } from "lucide-react";
import { Separator } from "~/components/ui/separator";
import { useState } from "react";
import BalanceAssetGroupSide from "./balance-asset-group-side";
import BalanceAssetSide from "./balance-asset-side";

type Menu = "group" | "asset" | "deleted";

export default function BalanceAssetSettingSide(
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

  return (
    <DrawerPage
      prevName={prevName}
      title="자산설정"
      open={open}
      onOpenChange={onChangeOpen}
    >
      <div className="flex flex-col gap-4">

        <div className="flex flex-col gap-2">
          <Panel>
            <CardContent className="flex flex-col gap-2">
              {/* 가계부 설정 내용 */}
                
              <Button variant="ghost" className="justify-start items-center gap-2" onClick={()=>{setMenu("group")}}>
                <ChartBarBig className="size-4" />
                자산그룹
              </Button>
              <BalanceAssetGroupSide
                prevName={"자산설정"}
                open={menu === "group"}
                onChangeOpen={(open) => setMenu(open ? "group" : undefined)}
              />

              <Separator  />
              <Button variant="ghost" className="justify-start items-center gap-2" onClick={()=>{setMenu("asset")}}>
                <Database className="size-4" />
                자산관리
              </Button>
              <BalanceAssetSide
                prevName={"자산설정"}
                open={menu === "asset"}
                onChangeOpen={(open) => setMenu(open ? "asset" : undefined)}
              />

              <Separator  />
              <Button variant="ghost" className="justify-start items-center gap-2" onClick={()=>{setMenu("deleted")}}>
                <Trash className="size-4" />
                삭제한 자산
              </Button>
              {/* <BalanceAssetDeletedSide
                prevName={"자산설정"}
                open={menu === "deleted"}
                onChangeOpen={(open) => setMenu(open ? "deleted" : undefined)}
              /> */}
            </CardContent>
          </Panel>
        </div>


      </div>
    </DrawerPage>
    
  );
}

