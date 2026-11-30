import { cn } from "~/lib/utils";

export function BalanceRowGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("divide-y divide-border", className)} {...props} />;
}

type RowProps = Omit<
  React.ComponentPropsWithoutRef<"div">,
  "title"
> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
};

/** 리스트 한 줄. media는 이모지(품목·반려동물)나 lucide 아이콘 모두 받는다. */
export function BalanceRow({
  leading,
  title,
  description,
  trailing,
  ...props
}: RowProps) {
  return (
    <div className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0" {...props}>
      {leading && <div className="shrink-0 w-11">{leading}</div>}

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm">{title}</p>
        {description && (
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {trailing && <div className="shrink-0">{trailing}</div>}
    </div>
  );
}
