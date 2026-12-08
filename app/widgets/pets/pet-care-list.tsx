import { Panel, Row, RowGroup } from "~/components/app/screen";
import { CardContent } from "~/components/ui/card";
import { careRowDescription } from "~/lib/pet-utils";
import { Badge } from "~/components/ui/badge";

type PetCareItem = {
  emoji: string;
  name: string;
  id: string;
  cycle_type: string;
  interval?: number;
  interval_type?: string;
};

export function PetCareItemList({
  pet_care_list,
  onRowClick,
}: {
  pet_care_list: PetCareItem[];
  onRowClick?: (item: PetCareItem) => void;
}){

  return (
    <Panel>
      <CardContent className="flex flex-col gap-3">
        <RowGroup>
          {pet_care_list.map((item) => (
            
            <CareItemRow key={item.id}
                         onClick={() => {
                           onRowClick?.(item);
                         }}
                         item={{
                          media: item.emoji,
                          title: item.name,
                          description: careRowDescription({
                            cycle_type: item.cycle_type,
                            // last_care_at: item.last_care_at,
                            interval: item.interval,
                            interval_type: item.interval_type
                          }),
                          badge: {
                            className: "bg-warning-muted text-warning",
                            label: "대기"
                          },
                        }} 
            />
          ))}
        </RowGroup>

      </CardContent>
    </Panel>
  )
}


function CareItemRow({ item, onClick }: { item: {
  media: string;
  title: string;
  description: string;
  badge: {
    className: string;
    label: string;
  };
}, onClick?: () => void }) {

	return (
			<Row
				onClick={onClick}
				media={item.media}
				title={item.title}
				description={item.description}
				trailing={
					<Badge className={item.badge.className}>{item.badge.label}</Badge>
				}
			/>
	);
}
