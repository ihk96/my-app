import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { CareItemFormValue } from "../../pets/care-item-form";
import { toast } from "~/components/ui/toast";
import pets, { CreatePetCareItemRequestData } from "~/lib/api/pets";
import { weekdayNumberToString, weekdayStringToNumber } from "~/lib/date-utils";
import type { z } from "zod/v4";
import { Panel } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import CareItemForm from "../../pets/care-item-form";
import { DrawerClose } from "~/components/ui/drawer";
import { Button } from "~/components/ui/button";
import { DrawerPage } from "~/components/ui/drawer-page";
export function PetCareItemUpdateSide({
  pet_care_id,
  prevName,
  open,
  onOpenChange, 
}: {
  pet_care_id: string
  prevName: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [values, setValues] = useState<CareItemFormValue>();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    if(pet_care_id) {
      pets.getPetCareItem(pet_care_id).then(res => {
        let data = res.data;
        setValues({
          name: data.name,
          emoji: data.emoji,
          type: data.cycle_type === "Anytime" ? "asNeeded" : "recurring",
          recurrence: {
            weekdays: data.cycle?.weekdays?.map(weekdayStringToNumber) ?? [],
            monthDays: data.cycle?.monthdays ?? [],
            startDate: data.cycle?.start_date ?? "",
            unit: data.cycle?.interval_type === "AfterDays" ? "day" : data.cycle?.interval_type === "Weeks" ? "week" : "month",
            interval: data.cycle?.interval ?? 0,
          }
        });
      });
    }
  }, [pet_care_id]);

  function addNewPetCareItem() {
    if(values){
      const body: z.infer<typeof CreatePetCareItemRequestData> = {
        name: values.name,
        emoji: values.emoji,
        cycle_type: values.type === "asNeeded" ? "Anytime" : "Regular",
        weekdays: values.recurrence.weekdays.map(weekdayNumberToString),
        monthdays: values.recurrence.monthDays,
        start_date: values.recurrence.startDate,
        interval_type: values.recurrence.unit === "day" ? "AfterDays" : values.recurrence.unit === "week" ? "Weeks" : "Months",
        interval: values.recurrence.interval,
      }
      setIsPending(true);
      toast.promise(
        new Promise((resolve, reject) => {
          pets.updatePetCareItem(pet_care_id, body).then(resolve).catch(reject)
        }),
        {
          loading: "돌봄 항목 저장 중...",
          success: () => {
            closeRef.current?.click();
            return "돌봄 항목 저장 완료";
          },
          error: "돌봄 항목 저장 실패",
        }
      ).finally(() => setIsPending(false));
    }
  }

  const isValid = useMemo(() => {
    return values?.name && values?.emoji && !isPending
  }, [values, isPending]);
  return (
    <DrawerPage
      open={open}
      onOpenChange={(open) => {
        if(onOpenChange) onOpenChange(open);
      }}
      prevName={prevName}
      title="돌봄 항목 수정"
      description={`돌봄 항목을 수정합니다.`}
    >
      <Panel>
          <CardContent className="flex flex-col gap-3">
            <CareItemForm value={values} onChange={setValues} />
            <DrawerClose ref={closeRef} className="hidden" />
            <Button disabled={!isValid} onClick={addNewPetCareItem}>저장</Button>
          </CardContent>
      </Panel>
    </DrawerPage>
  )
}

