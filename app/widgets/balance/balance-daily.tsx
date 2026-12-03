import { ChevronLeft, ChevronRight } from "lucide-react";
import { Panel, Row, RowGroup, SectionTitle } from "~/components/app/screen";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { CardContent } from "~/components/ui/card";
import { BalanceRow, BalanceRowGroup } from "./balance-row";
import { cn } from "~/lib/utils";
import { useMemo, useState, type ReactNode } from "react";
import { format } from "date-fns";
import MonthPicker from "~/components/app/month-picker";

const LIST1: ListItem[] = [
	{ type: "spend",    belong: "family", memo: "", from_asset: "가족카드", amount: 42_900,  date: "2026-11-03T12:00:00",     to_asset: "",  category: "가족소비/외식", method: "", budget: "가족 생활비",  settle_budget: "", settle_category: ""},
	{ type: "spend",    belong: "personal", memo: "", from_asset: "현대카드", amount: 5_800,   date: "2026-11-03T13:00:00",     to_asset: "",  category: "개인소비/카페", method: "", budget: "개인소비",  settle_budget: "", settle_category: ""},
  {
    type: "spend", belong: "family", memo: "", from_asset: "가족계좌", amount: 32_320, date: "2026-11-03T15:00:00", to_asset: "", category: "가족소비/반려동물좀 길어지면 많이 길어지면", method: "체크카드", budget: "가족 생활비지만 길어지면 어떻게 될까나요",
    settle_budget: "", settle_category: ""
  },
	{ type: "income",   belong: "family", memo: "", from_asset: "",        amount: 32_320,  date: "2026-11-03T20:00:00",     to_asset: "가족계좌",  category: "이자", method: "", budget: "",  settle_budget: "", settle_category: ""},
	{ type: "transfer", belong: "both", memo: "", from_asset: "하나은행", amount: 100_000_000_000,  date: "2026-11-03T21:00:00",     to_asset: "가족계좌",  category: "이체", method: "", budget: "",  settle_budget: "", settle_category: ""},
];

const LIST2: ListItem[] = [
	{ type: "settle",    belong: "both", memo: "정산", from_asset: "하나은행", amount: 42_900,  date: "2026-11-05T12:00:00",     to_asset: "가족계좌",  category: "가족소비/외식", method: "", budget: "가족 생활비",  settle_budget: "개인 소비", settle_category: "개인소비/식사"},
];


type ListGroupByDate = {
  [date: string]: {
    dateItem: ListDateItem
    rowItems: ListRowItem[]
  }
}

type ListRowItem = {
  leading: string,
  title: string,
  description: string,
  amount_type: "spend" | "income" | "etc",
  amount: number,
  date: string,
  belong: "both" | "personal" | "family",
}

type ListDateItem = {
  date: Date,
  sum_spend: number,
  sum_income: number,
}

type ListItem = {
  type: "settle" | "spend" | "income" | "transfer",
  belong: "both" | "personal" | "family",
  memo: string,
  from_asset: string,
  amount: number,
  date: string,
  to_asset: string,
  category: string,
  method: string,
  budget: string,
  settle_budget: string,
  settle_category: string,
}

function convertListToRow(item: ListItem): ListRowItem {
  let leading = item.category;
  let title = "";
  let description = "";


  if(item.type == "settle") {
    leading = "정산";
    title = item.from_asset + " > " + item.to_asset;
    description = item.category + " > " + item.settle_category;
  } else if(item.type == "income") {
    leading = item.category;
    title = item.memo ? item.memo : item.category;
    description = item.to_asset;
  } else if(item.type == "transfer") {
    leading = "이체";
    title = item.memo ? item.memo : item.from_asset + " > " + item.to_asset;
    description = item.from_asset + " > " + item.to_asset;
  } else if (item.type == "spend") {
    leading = item.category;
    title = item.memo ? item.memo : item.category;
    description = item.from_asset + (item.budget ? " · " + item.budget : "");
  }

  // if(item.belong == "personal") {
  //   title = <span className="text-blue-500">{title}</span>
  // }
  // if(item.belong == "family") {
  //   title = <span className="text-red-500">{title}</span>
  // }

  return ({
    leading,
    title,
    description,
    amount_type: item.type == "income" ? "income" : item.type == "spend" ? "spend" : "etc",
    amount: item.amount,
    date: item.date,
    belong: item.belong,
  });

}

export default function BalanceDaily() {

  const day_map = useMemo(() => {
    const origin_list = LIST1.concat(LIST2);
    const day_map: ListGroupByDate = {};
    origin_list.forEach((item) => {
      const date = item.date.split("T")[0];
      if (!day_map[date]) {
        day_map[date] = {
          dateItem: {
            date: new Date(date),
            sum_income: 0,
            sum_spend: 0,
          },
          rowItems: [],
        };
      }
      day_map[date].rowItems.push(convertListToRow(item));
      if(item.type === "income") {
        day_map[date].dateItem.sum_income += item.amount;
      } else if(item.type === "spend") {
        day_map[date].dateItem.sum_spend += item.amount;
      }

    });
    return day_map;
  }, []);

  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth()+1);

  return (
    <>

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

          {
            Object.keys(day_map).map(key => {
              const { dateItem, rowItems } = day_map[key];

              return (
                <div className="flex flex-col gap-2">
                  <SectionTitle aside={
                    <div className="flex gap-3">
                      <span className="text-primary w-20 text-right">{Intl.NumberFormat().format(dateItem.sum_income)}</span>
                      <span className="text-destructive w-20 text-right">{Intl.NumberFormat().format(dateItem.sum_spend)}</span>
                    </div>
                  }>
                    <span className="text-xs mr-1">{ format(dateItem.date, "dd") }일</span> <Badge variant={"secondary"} className="rounded-sm px-1 py-0 text-xs">{ format(dateItem.date, "EEEEEE") }</Badge>
                  </SectionTitle>
          				<Panel>
           					<CardContent>
          						<BalanceRowGroup>
           							{rowItems.map((item, index) => (
          								<BalanceRow
           									key={`${format(dateItem.date, "dd")}-${index}`}
                              leading={
                                <div className="flex flex-col text-xs text-muted-foreground ">
                                  {item.leading.split("/").map(s => <span className="truncate">{s}</span>)}
                                </div>
                              }
                              title={item.title}
                              description={
                                <>
                                  <Badge variant={"secondary"} className="px-0.5 rounded-sm mr-1">{item.belong == "personal" ? "개인" : "가족" }</Badge>
                                  {item.description}
                                </>
                              }
                              trailing={
                                <div className="flex flex-col items-end gap-0.5">
                                  <span className={cn("text-sm font-medium tabular-nums", item.amount_type == "income" ? "text-primary" : item.amount_type == "spend" ? "text-destructive" : "text-muted-foreground")}>
               											{Intl.NumberFormat().format(item.amount)}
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
              )
            })
          }

   			</div>
        <div className="h-12" />
      </div>


    </>

  )
}
