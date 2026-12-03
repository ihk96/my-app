import { useEffect, useState } from "react";
import PetsItemForm, { type PetsItemFormValue } from "../pets/pets-item-form";
import pets, { CreatePetRequestData, PetResponseData, UpdatePetRequestData } from "~/lib/api/pets";
import type { z } from "zod/v4";
import { format } from "date-fns";
import { Panel, SectionTitle } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { dataUrlToFile, fileToDataUrl } from "~/lib/file-utils";
import { toast } from "~/components/ui/toast";
import { DrawerPage } from "~/components/ui/drawer-page";
import { Section } from "lucide-react";
import { Separator } from "~/components/ui/separator";

export default function BalanceSettingSide(
  { 
    onSave,
    open,
    onChangeOpen,
  } : { 
    onSave?: () => void
    open?: boolean
    onChangeOpen?: (open: boolean) => void
  }
) {

  return (
    <DrawerPage
      title="가계부 설정"
      open={open}
      onOpenChange={onChangeOpen}
    >
      <div className="flex flex-col gap-4">

        <div className="flex flex-col gap-2">
          <SectionTitle>분류/자산</SectionTitle>
          <Panel>
            <CardContent className="flex flex-col gap-3">
              {/* 가계부 설정 내용 */}
              <Button variant="ghost" className="justify-start">수입분류</Button>
              <Separator  />
              <Button variant="ghost" className="justify-start">지출분류</Button>
              <Button variant="ghost" className="justify-start">자산설정</Button>
              <Button variant="ghost" className="justify-start">예산설정</Button>
            </CardContent>
          </Panel>
        </div>


      </div>
    </DrawerPage>
    
  );
}

