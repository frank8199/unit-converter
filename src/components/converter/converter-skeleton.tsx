import { Skeleton } from "@/components/ui/skeleton";

export default function ConverterSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex-1 space-y-1.5">
          <Skeleton className="h-4 w-20" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-12 flex-1" />
            <Skeleton className="h-5 w-8" />
          </div>
        </div>
        <Skeleton className="h-10 w-10 rounded-full self-end shrink-0" />
        <div className="flex-1 space-y-1.5">
          <Skeleton className="h-4 w-20" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-12 flex-1" />
            <Skeleton className="h-5 w-8" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="h-8 w-[120px]" />
        <Skeleton className="h-8 w-[80px]" />
        <Skeleton className="h-4 w-48" />
      </div>
      <div className="flex gap-1.5">
        <Skeleton className="h-7 w-12" />
        {[1, 5, 10, 25, 50, 100].map((v) => (
          <Skeleton key={v} className="h-7 w-12" />
        ))}
      </div>
    </div>
  );
}
