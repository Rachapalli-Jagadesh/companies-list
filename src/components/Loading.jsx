export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center py-10">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

            <p className="mt-4 text-gray-700 text-lg font-medium">
                Loading companies...
            </p>
        </div>
    );
}
