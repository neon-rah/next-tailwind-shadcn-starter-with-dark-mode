
import { cn } from "@/lib/utils";

export const Loader = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex justify-center items-center w-full p-4", className)}>
      <div className="relative w-8 h-8">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-primary/30 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-t-primary rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export const LoaderPage = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <Loader className="w-12 h-12" />
        <p className="text-sm font-medium text-muted-foreground animate-pulse">Chargement...</p>
      </div>
    </div>
  );
};
