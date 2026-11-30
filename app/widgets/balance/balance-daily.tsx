import { ChevronLeft, ChevronRight } from "lucide-react";
import { Panel, Row, RowGroup, SectionTitle } from "~/components/app/screen";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { CardContent } from "~/components/ui/card";
import { BalanceRow, BalanceRowGroup } from "./balance-row";
import { cn } from "~/lib/utils";

const TODAY = [
	{ title: "이마트", description: "식비 · 카드", amount: "-42,900" },
	{ title: "스타벅스 강남", description: "식비 · 카드", amount: "-5,800" },
	{ title: "파충류샵 듀비아", description: "반려동물 · 계좌", amount: "-32,320" },
	{ title: "파충류샵 듀비아", description: "반려동물 · 계좌", amount: "-32,320" },
	{ title: "파충류샵 듀비아", description: "반려동물 · 계좌", amount: "-32,320" },
];

const LSIT1 = [
	{ type: "spend",    memo: "", from_asset: "가족카드", amount: "42,900",  date: "2026-11-03T12:00:00",     to_asset: "",  category: "가족소비/외식", method: "", budget: "가족 생활비"},
	{ type: "spend",    memo: "", from_asset: "현대카드", amount: "5,800",   date: "2026-11-03T13:00:00",     to_asset: "",  category: "개인소비/카페", method: "", budget: "개인소비"},
	{ type: "spend",    memo: "", from_asset: "가족계좌", amount: "32,320",  date: "2026-11-03T15:00:00",     to_asset: "",  category: "가족소비/반려동물좀 길어지면 많이 길어지면", method: "체크카드", budget: "가족 생활비지만 길어지면 어떻게 될까나요"},
	{ type: "income",   memo: "", from_asset: "",        amount: "32,320",  date: "2026-11-03T20:00:00",     to_asset: "가족계좌",  category: "이자", method: "", budget: ""},
	{ type: "transfer", memo: "", from_asset: "하나은행", amount: "100,000,000,000",  date: "2026-11-03T21:00:00",     to_asset: "카카오뱅크",  category: "이체", method: "", budget: ""},
];

const LSIT2 = [
	{ type: "spend",    memo: "정산", from_asset: "가족계좌", amount: "-42,900",  date: "2026-11-05T12:00:00",     to_asset: "",  category: "가족소비/외식", method: "", budget: "가족 생활비"},
];


export default function BalanceDaily() {

  return (
    <>

      <div className="flex gap-3 justify-center">
        <Button variant={"ghost"} size={"icon"}>
          <ChevronLeft className="size-5" />
        </Button>
        <Button variant={"ghost"}>
          2026-11
        </Button>
        <Button variant={"ghost"} size={"icon"}>
          <ChevronRight className="size-5"/>
        </Button>
      </div>

      <Panel className="py-1.5 overflow-visible mb-2">
        <CardContent className="flex gap-3 justify-between p-0">
          <div className="flex flex-col flex-1 items-center text-xs">
            <span className="text-muted-foreground">수입</span>
            <span className="text-primary">100,000</span>
          </div>
          <div className="flex flex-col flex-1 items-center text-xs">
            <span className="text-muted-foreground">지출</span>
            <span className="text-destructive">100,000</span>
          </div>
          <div className="flex flex-col flex-1 items-center text-xs">
            <span className="text-muted-foreground">합계</span>
            <span>0</span>
          </div>
        </CardContent>
      </Panel>

      <div className="overflow-auto">
        <div className="flex flex-col gap-4 pb-6 pt-4">
          <div className="flex flex-col gap-2">
            <SectionTitle aside={
              <div className="flex gap-3">
                <span className="text-primary w-20 text-right">0</span>
                <span className="text-destructive w-20 text-right">81,020</span>
              </div>
            }>
              <span className="text-xs mr-1">05일</span> <Badge variant={"secondary"} className="rounded-sm px-1 py-0 text-xs">목요일</Badge>
            </SectionTitle>
    				<Panel>
     					<CardContent>
    						<BalanceRowGroup>
     							{LSIT2.map((item, index) => (
    								<BalanceRow
     									key={`list2-${index}`}
                        leading={
                          <div className="flex flex-col text-xs text-muted-foreground ">
                            {item.category.split("/").map(s => <span className="truncate">{s}</span>)}
                          </div>
                        }
                        title={
                          item.type == "transfer" ? item.from_asset + " > " + item.to_asset : item.memo ? item.memo : item.category
                        }
                        description={
                          item.type == "transfer" ? item.from_asset + " > " + item.to_asset :
                            item.type == "spend" ? item.from_asset + (item.budget ? " · " + item.budget : "" )  : item.to_asset
                        }
                        trailing={
                          <div className="flex flex-col items-end gap-0.5">
                            <span className={cn("text-sm font-medium tabular-nums", item.type == "income" ? "text-primary" : item.type == "spend" ? "text-destructive" : "text-muted-foreground")}>
         											{item.amount}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {item.date.substring(11,16)}
                            </span>
                          </div>
     									}
    								/>
     							))}
                </BalanceRowGroup>
     					</CardContent>
            </Panel>
          </div>

          <div className="flex flex-col gap-2">
            <SectionTitle aside={
              <div className="flex gap-3">
                <span className="text-primary w-20 text-right">0</span>
                <span className="text-destructive w-20 text-right">81,020</span>
              </div>
            }>
              <span className="text-xs mr-1">03일</span> <Badge variant={"secondary"} className="rounded-sm px-1 py-0 text-xs">화요일</Badge>
            </SectionTitle>
    				<Panel>
     					<CardContent>
    						<BalanceRowGroup>
     							{LSIT1.map((item, index) => (
    								<BalanceRow
     									key={`list2-${index}`}
                        leading={
                          <div className="flex flex-col text-xs text-muted-foreground ">
                            {item.category.split("/").map(s => <span className="truncate">{s}</span>)}
                          </div>
                        }
                        title={
                          item.type == "transfer" ? item.from_asset + " > " + item.to_asset : item.memo ? item.memo : item.category
                        }
                        description={
                          item.type == "transfer" ? item.from_asset + " > " + item.to_asset :
                            item.type == "spend" ? item.from_asset + (item.budget ? " · " + item.budget : "" )  : item.to_asset
                        }
                        trailing={
                          <div className="flex flex-col items-end">
                            <span className={cn("text-sm font-medium tabular-nums", item.type == "income" ? "text-primary" : item.type == "spend" ? "text-destructive" : "text-muted-foreground")}>
         											{item.amount}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {item.date.substring(11,16)}
                            </span>
                          </div>
     									}
    								/>
     							))}
                </BalanceRowGroup>
     					</CardContent>
            </Panel>
          </div>

   			</div>
        <div className="h-12" />
      </div>


    </>

  )
}
