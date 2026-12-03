import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import MonthPicker from "~/components/app/month-picker";
import { Meter, Panel, SectionTitle } from "~/components/app/screen";
import { Button } from "~/components/ui/button";
import { CardContent } from "~/components/ui/card";


const won = (n: number) => `₩${n.toLocaleString("ko-KR")}`;
export default function BalanceBudget() {

  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth() + 1);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-3 justify-center">
        <Button variant={"ghost"} size={"icon"} onClick={() => {
          if (selectedMonth === 1) {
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
              {selectedYear}년 {selectedMonth.toString().padStart(2, "0")}월
            </Button>}
          year={selectedYear}
          month={selectedMonth}
          onChange={(y, m) => { setSelectedYear(y); setSelectedMonth(m) }}
        />

        <Button variant={"ghost"} size={"icon"} onClick={() => {
          if (selectedMonth === 12) {
            setSelectedYear(selectedYear + 1);
            setSelectedMonth(1);
          } else {
            setSelectedMonth(selectedMonth + 1);
          }
        }}>
          <ChevronRight className="size-5" />
        </Button>
      </div>

      <div className="flex flex-col gap-5">

        <SectionTitle>가족</SectionTitle>
        <div className="flex flex-col gap-2">
          <Panel>
            <CardContent className="flex flex-col gap-3.5">

              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">소비</span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {won(412_000)} · {32}%
                  </span>
                </div>
                <div>
                  <Meter value={32} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">고정지출</span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {won(412_000)} · {32}%
                  </span>
                </div>
                <div>
                  <Meter value={32} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">기타</span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {won(412_000)} · {32}%
                  </span>
                </div>
                <div>
                  <Meter value={32} />
                </div>
              </div>

            </CardContent>

          </Panel>
        </div>

        <div className="flex flex-col gap-2">
          <SectionTitle>개인</SectionTitle>
          <Panel>
            <CardContent className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">소비</span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {won(412_000)} · {32}%
                  </span>
                </div>
                <div>
                  <Meter value={32} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">고정지출</span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {won(412_000)} · {32}%
                  </span>
                </div>
                <div>
                  <Meter value={32} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">기타</span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {won(412_000)} · {32}%
                  </span>
                </div>
                <div>
                  <Meter value={32} />
                </div>
              </div>


            </CardContent>

          </Panel>
        </div>
        
      </div>
    </div>
  )
}
