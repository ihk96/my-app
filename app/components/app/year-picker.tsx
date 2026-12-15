import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "~/lib/utils";

export type YearPickerProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactElement | undefined
  year?: number
  onChange?: (year: number) => void
  min?: number
  max?: number
}

export default function YearPicker({
  open,
  onOpenChange,
  trigger,
  year = new Date().getFullYear(),
  onChange,
  min,
  max,
}: YearPickerProps) {

  const [innerOpen, setInnerOpen] = useState(open)
  const [selectedYear, setSelectedYear] = useState(year)
  const wrapper = useRef<HTMLDivElement>(null);

  const minYear = min ?? 1900
  const maxYear = useMemo(() => max ?? new Date().getFullYear() + 100, [max])
  const yearRange = useMemo(() => Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i), [minYear, maxYear])

  useEffect(() => {
    if (innerOpen !== open) setInnerOpen(open)
  }, [open])

  useEffect(() => {
    if (innerOpen) {
      setSelectedYear(year)
    }
  }, [innerOpen, year]);

  useEffect(() => {
    if (innerOpen) {
      setTimeout(() => {
        if (wrapper.current) {
          const activeElement = wrapper.current.querySelector<HTMLElement>('[data-active="true"]');
          if (activeElement && wrapper.current) {
            const wrapperRect = wrapper.current.getBoundingClientRect();
            const activeRect = activeElement.getBoundingClientRect();
            // wrapper 스크롤 영역 기준(콘텐츠 좌표)의 top 위치
            const top = activeRect.top - (wrapperRect.top/2);
            wrapper.current.scrollTo({ top, behavior: 'instant' });
          }
        }
      }, 0)
    }
  }, [innerOpen, wrapper])


  function changeValue(year: number) {
    setSelectedYear(year);
    onChange?.(year);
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
            <Button variant={"outline"} size={"sm"} onClick={() => { changeValue(new Date().getFullYear())}}>올해</Button>
            <Button variant={"ghost"} size={"icon"} onClick={() => { setInnerOpen(false); onOpenChange?.(false) }}><X/></Button>
          </div>

          <div>
            <div ref={wrapper} className="flex flex-col max-h-40 overflow-auto">
              {yearRange.map((y) => (
                <Button key={y} variant={"ghost"} className={cn("w-full data-active:bg-secondary h-10")} data-active={selectedYear === y}
                  onClick={() => { changeValue(y); }}
                >
                  {y}년
                </Button>
              ))}
            </div>

          </div>

        </div>
      </PopoverContent>
    </Popover>
  )
}


export function YearPickerGroup({
  open,
  onOpenChange,
  trigger,
  year = new Date().getFullYear(),
  onChange,
  min,
  max,
}: YearPickerProps) {

  const [selectedYear, setSelectedYear] = useState<number>(year);

  useEffect(() => {
    if (selectedYear != year) {
      onChange?.(selectedYear);
    }
  }, [selectedYear, onChange, year])

  return (
    <div className="flex gap-3 justify-center">
      <Button variant={"ghost"} size={"icon"} onClick={() => {
        setSelectedYear(selectedYear - 1);
      }}>
        <ChevronLeft className="size-5" />
      </Button>
      <YearPicker
        open={open}
        onOpenChange={onOpenChange}
        trigger={
        <Button variant={"ghost"}
        >
            {selectedYear}년
        </Button>}
        year={selectedYear}
        min={min}
        max={max}
        onChange={(y) => { setSelectedYear(y)}}
      />

      <Button variant={"ghost"} size={"icon"} onClick={() => {
        setSelectedYear(selectedYear + 1);
      }}>
        <ChevronRight className="size-5"/>
      </Button>
    </div>
  )
}
