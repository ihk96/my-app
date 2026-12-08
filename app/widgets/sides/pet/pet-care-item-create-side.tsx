import { Panel } from "react-resizable-panels";
import { Button } from "~/components/ui/button";
import { CardContent } from "~/components/ui/card";
import { DrawerPage } from "~/components/ui/drawer-page";
import CareItemForm, { type CareItemFormValue } from "../../pets/care-item-form";
import { DrawerClose } from "~/components/ui/drawer";
import { useMemo, useState } from "react";
import pets, { CreatePetCareItemRequestData } from "~/lib/api/pets";
import type { z } from "zod/v4";
import { weekdayNumberToString } from "~/lib/date-utils";
import { toast } from "~/components/ui/toast";

export default function PetCareItemCreateSidePage({
  pet_id,
  open,
  onOpenChange,
  prevName,
}: {
  pet_id: string,
  open?: boolean,
  onOpenChange?: (open: boolean) => void,
  prevName?: React.ReactNode
}) {
  const [values, setValues] = useState<CareItemFormValue>();
  const [isPending, setIsPending] = useState(false);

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
          pets.createPetCareItem(pet_id, body).then(resolve).catch(reject)
        }),
        {
          loading: "돌봄 항목 추가 중...",
          success: () => {
            onOpenChange?.(false);
            return "돌봄 항목 추가 완료.";
          },
          error: "돌봄 항목 추가 실패.",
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
      prevName={prevName}
      onOpenChange={onOpenChange}
      trigger={<Button size={"xs"} variant={"ghost"}>추가</Button>}
      title="돌봄 항목 추가"
      description="새로운 돌봄 항목을 추가합니다."
    >
      <Panel>
				<CardContent className="flex flex-col gap-3">
          <CareItemForm onChange={setValues} />
          <DrawerClose className="hidden" />
          <Button disabled={!isValid} onClick={addNewPetCareItem}>추가</Button>
				</CardContent>
      </Panel>
    </DrawerPage>
  );
}