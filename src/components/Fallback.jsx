export function Fallback() {
  // Call resetErrorBoundary to reset the error state and try rendering again
  return (
    <div className="w-screen h-screen text-center">
      <h1 className="w-full text-4xl h-full flex justify-center items-center">
        Something went wrong
      </h1>
    </div>
  )
}
