import { Loader2 } from 'lucide-react';

export function LoadingSpinner() {
    return (
        <div className="flex items-center justify-center min-h-[50vh]">
            <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-10 h-10 animate-spin text-emerald-500" />
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Loading...</p>
            </div>
        </div>
    );
}
