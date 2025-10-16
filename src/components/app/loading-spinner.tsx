export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center">
        <div
        className="w-12 h-12 rounded-full animate-spin border-4 border-solid border-primary border-t-transparent"
        ></div>
        <p className="text-muted-foreground">Crafting your personal soundscape...</p>
    </div>
  );
}
