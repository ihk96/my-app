import { ChevronLeft, ChevronRight, Plus, Settings } from "lucide-react";

import {
	Meter,
	Row,
	RowGroup,
	Screen,
	ScreenHeader,
	Panel,
	SectionTitle,
} from "~/components/app/screen";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { CardContent } from "~/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { cn } from "~/lib/utils";
import BalanceBudget from "~/widgets/balance/balance-budget";
import BalanceDaily from "~/widgets/balance/balance-daily";

const WEEKLY = [
	{ label: "1주", ratio: 44 },
	{ label: "2주", ratio: 71 },
	{ label: "3주", ratio: 58 },
	{ label: "4주", ratio: 92 },
	{ label: "이번", ratio: 36, current: true },
];

const FILTERS = ["전체", "식비", "공과금", "반려동물", "생활용품"];

const CATEGORIES = [
	{ name: "식비", amount: 412_000, percent: 32 },
	{ name: "공과금", amount: 241_600, percent: 19 },
	{ name: "반려동물", amount: 138_500, percent: 11 },
	{ name: "생활용품", amount: 96_200, percent: 7 },
];

const won = (n: number) => `₩${n.toLocaleString("ko-KR")}`;

export default function BalanceHome() {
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
					<Button size="icon-sm" variant="secondary" aria-label="내역 추가">
						<Settings />
					</Button>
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
