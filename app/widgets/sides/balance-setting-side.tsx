import { Panel, SectionTitle } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { DrawerPage } from "~/components/ui/drawer-page";
import { CreditCardCheck, Database, DatabaseMinus, DatabasePlus } from "lucide-react";
import { Separator } from "~/components/ui/separator";

export default function BalanceSettingSide(
  { 
    onSave,
    open,
    onChangeOpen,
    prevName,
  } : { 
    onSave?: () => void
    open?: boolean
    onChangeOpen?: (open: boolean) => void
    prevName?: React.ReactNode
  }
) {

  return (
    <DrawerPage
      prevName={prevName}
      title="가계부 설정"
      open={open}
      onOpenChange={onChangeOpen}
    >
      <div className="flex flex-col gap-4">

        <div className="flex flex-col gap-2">
          <SectionTitle>분류/자산</SectionTitle>
          <Panel>
            <CardContent className="flex flex-col gap-2">
              {/* 가계부 설정 내용 */}
                
              <Button variant="ghost" className="justify-start items-center gap-2">
                <DatabasePlus className="size-4" />
                수입분류
              </Button>
              <Separator  />
              <Button variant="ghost" className="justify-start items-center gap-2">
                <DatabaseMinus className="size-4" />
                지출분류
              </Button>
              <Separator  />
              <Button variant="ghost" className="justify-start items-center gap-2">
                <Database className="size-4" />
                자산설정
              </Button>
              <Separator  />
              <Button variant="ghost" className="justify-start items-center gap-2">
                <CreditCardCheck className="size-4" />
                예산설정
              </Button>
            </CardContent>
          </Panel>
        </div>


      </div>
    </DrawerPage>
    
  );
}

