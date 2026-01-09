export default function Loading() {
    return (
      <div className="h-screen flex items-center justify-center">
        
        <div className="w-12 h-12 border-4 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
        <p>Loading...</p>
      </div>
    );
  }
  