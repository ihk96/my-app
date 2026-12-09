import { RestrictToVerticalAxis } from "@dnd-kit/abstract/modifiers";
import { useSortable } from "@dnd-kit/react/sortable";
import { GripVertical } from "lucide-react";
import { Card, CardContent } from "~/components/ui/card";

export default function SortableCardItem({id, index, children}: {id: number; index: number, children: React.ReactNode}) {
  const {ref, handleRef, isDragging} = useSortable({id, index, modifiers: [RestrictToVerticalAxis]});

  return (
    <Card ref={ref} className={isDragging ? "opacity-50" : ""}>
      <CardContent className="flex justify-between items-center py-0 px-3 gap-2">
        <div className="flex-1">
          {children}
        </div>
        <div ref={handleRef}><GripVertical className="text-muted-foreground size-5" strokeWidth={1} /></div>
      </CardContent>
    </Card>
  );
}