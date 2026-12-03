import { useEffect, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { set } from "date-fns";

export type MonthPickerProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactElement | undefined
  year?: number
  month?: number
  onChange?: (year: number, month: number) => void
}

export default function MonthPicker({
  open,
  onOpenChange,
  trigger,
  year = new Date().getFullYear(),
  month = new Date().getMonth() + 1,
  onChange
}: MonthPickerProps) {

  const [innerOpen, setInnerOpen] = useState(open)
  const [selectedYear, setSelectedYear] = useState(year)
  const [selectedMonth, setSelectedMonth] = useState(month)

  useEffect(() => {
    if (innerOpen !== open) setInnerOpen(open)
  }, [open])

  useEffect(() => {
    if (innerOpen) {
      setSelectedMonth(month)
      setSelectedYear(year)
    }
  }, [innerOpen])

  function changeValue(year: number, month: number) {
    setSelectedYear(year);
    setSelectedMonth(month);
    onChange?.(year, month);
    setInnerOpen(false);
    onOpenChange?.(false);
  }

  return (
    <Popover
      open={innerOpen}
      onOpenChange={(open) => {
        setInnerOpen(open)
        onOpenChange?.(open)
      }}
    >
      { trigger && <PopoverTrigger render={trigger} /> }

      <PopoverContent align="center" className="w-[calc(100vw-2rem)]">
        <div className="w-full flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Button variant={"outline"} size={"sm"} onClick={() => { changeValue(new Date().getFullYear(), new Date().getMonth() + 1) }}>이번달</Button>
            <Button variant={"ghost"} size={"icon"} onClick={() => { setInnerOpen(false); onOpenChange?.(false) }}><X/></Button>
          </div>

          <div className="flex items-center justify-between">
            <Button variant={"ghost"} size={"icon"} onClick={() => setSelectedYear(prev => prev - 1)}>
              <ChevronLeft className="size-5" />
            </Button>
            <span >
              { selectedYear }년
            </span>
            <Button variant={"ghost"} size={"icon"} onClick={() => setSelectedYear(prev => prev + 1)}>
              <ChevronRight className="size-5"/>
            </Button>
          </div>

          <div>
            <div className="grid grid-cols-4 gap-3">
              {Array.from({length: 12}).map((_, i) => (
                <Button key={i} variant={"ghost"} className="w-full data-active:bg-secondary h-10" data-active={selectedMonth === i + 1}
                  onClick={() => { changeValue(selectedYear, i + 1); }}
                >
                  {i + 1}월
                </Button>
              ))}
            </div>
          </div>

        </div>
      </PopoverContent>
    </Popover>
  )
}
