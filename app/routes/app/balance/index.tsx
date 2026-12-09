import { Plus, Settings } from "lucide-react";
import { useState } from "react";

import {
	Screen,
	ScreenHeader,
} from "~/components/app/screen";
import { Button } from "~/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import BalanceBudget from "~/widgets/balance/balance-budget";
import BalanceDaily from "~/widgets/balance/balance-daily";
import BalanceSettingSide from "~/widgets/sides/balance/setting/balance-setting-side";

export default function BalanceHome() {
  const [balanceSettingOpen, setBalanceSettingOpen] = useState(false);
  
	return (
		<Screen className="h-full pb-0">
			<ScreenHeader
        title={
          <Tabs defaultValue="total">
            <TabsList className={"gap-3 w-50"}>
              <TabsTrigger value="total">전체</TabsTrigger>
              <TabsTrigger value="account">가족</TabsTrigger>
              <TabsTrigger value="password">개인</TabsTrigger>
            </TabsList>
          </Tabs>
				}
				// subtitle="2026년 9월"
				action={
          <>
            <Button size="icon-sm" variant="secondary" aria-label="내역 추가" onClick={() => setBalanceSettingOpen(true)}>
              <Settings />
            </Button>
            <BalanceSettingSide 
              prevName={"가계부"}
              open={balanceSettingOpen}
              onChangeOpen={setBalanceSettingOpen}
            />
          </>
				}
			/>

			<Tabs defaultValue="daily" className={"flex-1 min-h-0"}>
        <TabsList className={"gap-3 w-full **:data-active:after:bg-primary **:data-active:text-primary"} variant={"line"}>
          <TabsTrigger value="daily">일일</TabsTrigger>
          <TabsTrigger value="budget">예산</TabsTrigger>
          <TabsTrigger value="calandar">달력</TabsTrigger>
        </TabsList>
        <TabsContent value="daily" className={"flex flex-col flex-1 min-h-0 gap-1 pt-1"}>
          <BalanceDaily />
        </TabsContent>
        <TabsContent value="budget" className={"flex flex-col flex-1 min-h-0 gap-1 pt-1"}>
          <BalanceBudget />
        </TabsContent>
      </Tabs>


      <div className="fixed right-6 bottom-[calc(env(safe-area-inset-bottom)+6rem)] w-fit h-fit">
        <Button size={"icon-lg"} className={"rounded-full"}>
          <Plus/>
        </Button>
      </div>

		</Screen>
	);
}
